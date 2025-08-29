# DJ Portfolio Social Media Backend

Egyszerű backend API a DJ Portfolio mobil alkalmazáshoz, amely automatikusan lekéri az Instagram és Threads posztokat, és valós időben értesítést küld új tartalmak esetén.

## 🚀 Funkciók

- **Social Media Integration**: Instagram és Threads posztok automatikus lekérése
- **Real-time Notifications**: Socket.IO segítségével azonnali értesítések új posztokról
- **Webhook Support**: Instagram és Threads webhook-ok feldolgozása
- **Simple API**: Egyszerű REST API endpointok a posztok lekéréséhez
- **No Database**: Memóriában tárolt adatok (egyszerűbb üzemeltetés)

## 📋 Előfeltételek

- Node.js 16+ 
- npm vagy yarn

## 🛠️ Telepítés

1. **Klónozd a repository-t:**
```bash
git clone <repository-url>
cd backend
```

2. **Telepítsd a függőségeket:**
```bash
npm install
```

3. **Készítsd el a környezeti változókat:**
```bash
cp env.example .env
# Szerkeszd a .env fájlt a saját értékeiddel
```

4. **Indítsd el a szervert:**
```bash
# Development mód
npm run dev

# Production mód
npm start
```

## 🔧 Konfiguráció

A `.env` fájlban állítsd be a következő értékeket:

```env
PORT=3000
NODE_ENV=development
WEBHOOK_VERIFY_TOKEN=dj-portfolio-verify-token
```

## 📚 API Dokumentáció

### Social Media Posts

#### Összes poszt lekérése
```http
GET /api/social
```

#### Poszt platform szerint
```http
GET /api/social/platform/instagram
GET /api/social/platform/threads
```

#### Legfrissebb posztok (utolsó 5)
```http
GET /api/social/latest
```

#### Konkrét poszt ID szerint
```http
GET /api/social/1
```

#### Új poszt létrehozása (teszteléshez)
```http
POST /api/social
Content-Type: application/json

{
  "platform": "instagram",
  "content": "Új track kiadás! 🎵",
  "image_url": "https://example.com/image.jpg",
  "external_link": "https://instagram.com/p/example"
}
```

### Webhooks

#### Instagram webhook
```http
POST /api/webhooks/instagram
```

#### Threads webhook
```http
POST /api/webhooks/threads
```

#### Általános social media webhook
```http
POST /api/webhooks/social
Content-Type: application/json

{
  "platform": "instagram",
  "content": "Post content",
  "image_url": "https://example.com/image.jpg",
  "external_link": "https://instagram.com/p/example"
}
```

#### Webhook verifikáció
```http
GET /api/webhooks/verify?hub.mode=subscribe&hub.verify_token=YOUR_TOKEN&hub.challenge=CHALLENGE_CODE
```

## 🔔 Real-time Notifications

A backend Socket.IO-t használ valós időben történő értesítések küldésére:

### Socket Events

- **`new-social-post`**: Új poszt érkezett
- **`social-posts-update`**: Összes poszt frissült
- **`connect`**: Kliens csatlakozott
- **`disconnect`**: Kliens lecsatlakozott

### Példa Socket.IO használat

```javascript
import io from 'socket.io-client';

const socket = io('http://localhost:3000');

socket.on('connect', () => {
  console.log('Connected to backend');
});

socket.on('new-social-post', (post) => {
  console.log('New post received:', post);
  // Itt frissítheted a UI-t
});

socket.on('social-posts-update', (posts) => {
  console.log('All posts updated:', posts);
  // Itt frissítheted a teljes listát
});
```

## 📱 Frontend Integráció

A `frontend-integration.js` fájlban megtalálod a teljes példát, hogyan csatlakozz a backendhez React Native-ből.

### Alapvető használat

```javascript
import { SocialMediaAPI, SocialMediaSocket } from './frontend-integration';

const api = new SocialMediaAPI();
const socket = new SocialMediaSocket();

// Posztok lekérése
const posts = await api.getSocialPosts();
const instagramPosts = await api.getPostsByPlatform('instagram');

// Socket kapcsolat
socket.connect();
socket.on('new-post', (post) => {
  // Új poszt kezelése
});
```

## 🌐 Webhook Beállítás

### Instagram Webhook

1. Menj az [Instagram Developer Console](https://developers.facebook.com/apps/)-ba
2. Hozz létre egy alkalmazást
3. Állítsd be a webhook URL-t: `https://yourdomain.com/api/webhooks/instagram`
4. Állítsd be a verify token-t: `dj-portfolio-verify-token`

### Threads Webhook

1. Menj a [Meta Developer Console](https://developers.facebook.com/apps/)-ba
2. Hozz létre egy alkalmazást
3. Állítsd be a webhook URL-t: `https://yourdomain.com/api/webhooks/threads`
4. Állítsd be a verify token-t: `dj-portfolio-verify-token`

## 🧪 Tesztelés

### Új poszt tesztelése

```bash
curl -X POST http://localhost:3000/api/social \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "instagram",
    "content": "Teszt poszt! 🎵",
    "image_url": "https://example.com/test.jpg"
  }'
```

### Webhook tesztelése

```bash
curl -X POST http://localhost:3000/api/webhooks/social \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "threads",
    "content": "Teszt Threads poszt! 🔥",
    "external_link": "https://threads.net/@djnexus/test"
  }'
```

## 📁 Projekt Struktúra

```
backend/
├── routes/
│   ├── social.js          # Social media posts API
│   └── webhooks.js        # Webhook endpoints
├── .env                   # Környezeti változók
├── package.json           # Függőségek
├── README.md             # Dokumentáció
├── server.js             # Fő szerver fájl
└── frontend-integration.js # Frontend integrációs példa
```

## 🚀 Deployment

### Heroku
```bash
heroku create your-app-name
git push heroku main
```

### Vercel
```bash
vercel --prod
```

### Railway
```bash
railway up
```

## 🔒 Biztonság

- **Webhook Verification**: Instagram és Threads webhook-ok verifikálása
- **Input Validation**: Bejövő adatok validálása
- **CORS**: Cross-origin kérések kezelése
- **Helmet**: HTTP fejlécek biztonsági beállításai

## 📞 Kapcsolat

Ha kérdésed van vagy segítségre van szükséged, nyiss egy issue-t vagy írj emailt!

---

**Fejlesztette a DJ Portfolio alkalmazáshoz** 🎵🎧
