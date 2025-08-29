const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { authenticateToken } = require('../middleware/auth');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let uploadPath = 'uploads/';
    
    // Create different folders based on file type
    if (file.fieldname === 'audio') {
      uploadPath += 'audio/';
    } else if (file.fieldname === 'image') {
      uploadPath += 'images/';
    } else {
      uploadPath += 'misc/';
    }
    
    // Create directory if it doesn't exist
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    // Generate unique filename with timestamp
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const extension = path.extname(file.originalname);
    const filename = file.fieldname + '-' + uniqueSuffix + extension;
    cb(null, filename);
  }
});

// File filter for allowed file types
const fileFilter = (req, file, cb) => {
  const allowedAudioTypes = ['.mp3', '.wav', '.flac', '.aac', '.ogg'];
  const allowedImageTypes = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
  
  if (file.fieldname === 'audio') {
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedAudioTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid audio file type. Allowed: mp3, wav, flac, aac, ogg'), false);
    }
  } else if (file.fieldname === 'image') {
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedImageTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid image file type. Allowed: jpg, jpeg, png, gif, webp'), false);
    }
  } else {
    cb(new Error('Invalid field name'), false);
  }
};

// Configure multer with file size limits
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB for audio files
    files: 5 // Maximum 5 files per request
  }
});

// POST upload audio file
router.post('/audio', authenticateToken, upload.single('audio'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No audio file provided' });
    }

    const fileUrl = `/uploads/audio/${req.file.filename}`;
    
    res.json({
      message: 'Audio file uploaded successfully',
      file: {
        originalname: req.file.originalname,
        filename: req.file.filename,
        size: req.file.size,
        mimetype: req.file.mimetype,
        url: fileUrl
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Upload failed', details: error.message });
  }
});

// POST upload image file
router.post('/image', authenticateToken, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }

    const fileUrl = `/uploads/images/${req.file.filename}`;
    
    res.json({
      message: 'Image uploaded successfully',
      file: {
        originalname: req.file.originalname,
        filename: req.file.filename,
        size: req.file.size,
        mimetype: req.file.mimetype,
        url: fileUrl
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Upload failed', details: error.message });
  }
});

// POST upload multiple files
router.post('/multiple', authenticateToken, upload.fields([
  { name: 'audio', maxCount: 3 },
  { name: 'image', maxCount: 5 }
]), async (req, res) => {
  try {
    const uploadedFiles = [];
    
    if (req.files.audio) {
      req.files.audio.forEach(file => {
        uploadedFiles.push({
          type: 'audio',
          originalname: file.originalname,
          filename: file.filename,
          size: file.size,
          mimetype: file.mimetype,
          url: `/uploads/audio/${file.filename}`
        });
      });
    }
    
    if (req.files.image) {
      req.files.image.forEach(file => {
        uploadedFiles.push({
          type: 'image',
          originalname: file.originalname,
          filename: file.filename,
          size: file.size,
          mimetype: file.mimetype,
          url: `/uploads/images/${file.filename}`
        });
      });
    }
    
    res.json({
      message: 'Files uploaded successfully',
      files: uploadedFiles,
      total: uploadedFiles.length
    });
  } catch (error) {
    res.status(500).json({ error: 'Upload failed', details: error.message });
  }
});

// DELETE uploaded file
router.delete('/:filename', authenticateToken, async (req, res) => {
  try {
    const { filename } = req.params;
    const { type } = req.query; // 'audio', 'image', or 'misc'
    
    let filePath = 'uploads/';
    if (type === 'audio') {
      filePath += 'audio/';
    } else if (type === 'image') {
      filePath += 'images/';
    } else {
      filePath += 'misc/';
    }
    
    filePath += filename;
    
    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'File not found' });
    }
    
    // Delete file
    fs.unlinkSync(filePath);
    
    res.json({ message: 'File deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Delete failed', details: error.message });
  }
});

// GET list of uploaded files
router.get('/list', authenticateToken, async (req, res) => {
  try {
    const { type } = req.query; // 'audio', 'image', or 'all'
    
    let uploadPath = 'uploads/';
    if (type === 'audio') {
      uploadPath += 'audio/';
    } else if (type === 'image') {
      uploadPath += 'images/';
    }
    
    if (!fs.existsSync(uploadPath)) {
      return res.json({ files: [] });
    }
    
    const files = fs.readdirSync(uploadPath);
    const fileList = files.map(filename => {
      const filePath = path.join(uploadPath, filename);
      const stats = fs.statSync(filePath);
      
      return {
        filename,
        size: stats.size,
        created: stats.birthtime,
        url: `/uploads/${type || 'misc'}/${filename}`
      };
    });
    
    res.json({ files: fileList });
  } catch (error) {
    res.status(500).json({ error: 'Failed to list files', details: error.message });
  }
});

// Error handling middleware for multer
router.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large. Maximum size is 50MB.' });
    }
    if (error.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({ error: 'Too many files. Maximum is 5 files.' });
    }
  }
  
  if (error.message) {
    return res.status(400).json({ error: error.message });
  }
  
  res.status(500).json({ error: 'Upload failed' });
});

module.exports = router;
