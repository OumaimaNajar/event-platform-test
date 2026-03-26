# 🎟️ Event Platform 

Application de gestion d'évènements composée d'un backend REST, d'une interface web et d'une application mobile.

---

## 📁 Structure du projet
```
event-platform-test/
├── backend/     → API REST Node.js/Express
├── web/         → Interface web Next.js
└── mobile/      → Application mobile React Native
```

---

## ⚙️ Prérequis

- Node.js v20+
- npm v9+
- Un compte [Neon](https://neon.tech) pour la base de données PostgreSQL
- Un appareil Android pour le mobile

---

## 🗄️ Base de données (Neon)

1. Créez un compte sur [neon.tech](https://neon.tech)
2. Créez un nouveau projet
3. Allez dans **SQL Editor** et exécutez ce script :
```sql
CREATE TABLE IF NOT EXISTS clients (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS events (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  date TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS registrations (
  id SERIAL PRIMARY KEY,
  client_id INTEGER REFERENCES clients(id) ON DELETE CASCADE,
  event_id INTEGER REFERENCES events(id) ON DELETE CASCADE,
  registered_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(client_id, event_id)
);
```

4. Copiez la **Connection string** depuis Dashboard → Connection string

---

## 🚀 Partie 1 — Backend

### Installation
```bash
cd backend
npm install
```

### Configuration

Créez le fichier `backend/.env` :
```env
DATABASE_URL=postgresql://neondb_owner:npg_2RGhDye6wrBN@ep-shy-star-an9hrxi1-pooler.c-6.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
JWT_SECRET=votre_secret_jwt
PORT=5000
```

### Lancer le serveur
```bash
node server.js
```

→ Serveur disponible sur `http://localhost:5000`

### 📌 Endpoints API

| Méthode | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/events` | ❌ | Liste des évènements |
| GET | `/events/:id` | ❌ | Détail d'un évènement |
| POST | `/events` | ❌ | Créer un évènement |
| DELETE | `/events/:id` | ❌ | Supprimer un évènement |
| GET | `/events/:id/clients` | ❌ | Clients inscrits |
| POST | `/events/:id/register` | 🔒 JWT | S'inscrire à un évènement |
| POST | `/auth/signup` | ❌ | Créer un compte client |
| POST | `/auth/signin` | ❌ | Se connecter |

### Architecture MVC
```
backend/
├── config/
│   └── db.js              → Connexion PostgreSQL
├── models/
│   ├── eventModel.js      → Requêtes SQL events
│   ├── clientModel.js     → Requêtes SQL clients
│   └── registrationModel.js → Requêtes SQL inscriptions
├── controllers/
│   ├── eventController.js → Logique métier events
│   └── authController.js  → Logique métier auth
├── routes/
│   ├── eventRoutes.js     → Routes events
│   └── authRoutes.js      → Routes auth
├── middleware/
│   └── authMiddleware.js  → Vérification JWT
├── .env
└── server.js
```

---

## 🌐 Partie 2 — Interface Web (Next.js)

### Installation
```bash
cd web
npm install
```

### Configuration

Créez le fichier `web/.env.local` :
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Lancer l'application
```bash
npm run dev
```

→ Application disponible sur `http://localhost:3000`

### Fonctionnalités

- ✅ Afficher la liste des évènements
- ✅ Ajouter un nouvel évènement
- ✅ Supprimer un évènement
- ✅ Consulter les clients inscrits à un évènement
- ✅ Signup / Signin client
- ✅ Déconnexion

### Architecture
```
web/
├── app/
│   ├── auth/
│   │   ├── signin/page.js   → Page connexion
│   │   └── signup/page.js   → Page inscription
│   ├── layout.js            → Layout principal
│   └── page.js              → Page principale
├── components/
│   ├── EventCard.js         → Carte évènement
│   ├── AddEventForm.js      → Formulaire ajout
│   └── ClientsModal.js      → Modal clients inscrits
├── context/
│   └── AuthContext.js       → Gestion état auth
├── services/
│   └── api.js               → Appels API
├── next.config.mjs
└── .env.local
```

---

## 📱 Partie 3 — Application Mobile (React Native)

### Prérequis

- Android Studio installé
- Un appareil physique Android

### Installation
```bash
cd mobile
npm install
```

### Configuration

Créez le fichier `mobile/.env` 


### Lancer l'application
```bash
# Lancer le Metro bundler
npm start

# Sur Android 
npm run android
```

### Fonctionnalités

- ✅ Afficher la liste des évènements
- ✅ Consulter le détail d'un évènement
- ✅ Signup / Signin client
- ✅ S'inscrire à un évènement

### Architecture
```
mobile/
├── src/
│   ├── screens/
│   │   ├── EventsScreen.js       → Liste évènements
│   │   ├── EventDetailScreen.js  → Détail évènement
│   │   ├── SigninScreen.js       → Connexion
│   │   └── SignupScreen.js       → Inscription
│   ├── context/
│   │   └── AuthContext.js        → Gestion état auth
│   ├── services/
│   │   └── api.js                → Appels API
│   └── navigation/
│       └── AppNavigator.js       → Navigation
├── App.js
└── .env
```

---

## 🛠️ Technologies utilisées

| Partie | Technologies |
|--------|-------------|
| Backend | Node.js, Express, PostgreSQL (Neon), JWT, bcryptjs |
| Web | Next.js 16, Tailwind CSS, Axios |
| Mobile | React Native, React Navigation, Axios, AsyncStorage |

---
