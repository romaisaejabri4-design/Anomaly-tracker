const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

require('dotenv').config();


const app = express();

// Middleware pour analyser les données JSON et les données URL-encoded
app.use(cors());
app.use(express.json());  
app.use(express.urlencoded({ extended: true }));

// Si votre application est derrière un proxy, vous devez dire à Express de faire confiance à ce proxy
app.set('trust proxy', 1);


const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connexion à MongoDB
mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log('MongoDB connecté');
}).catch(err => {
  console.log('Erreur de connexion à MongoDB ', err);
});

// Routes
app.get('/', (req, res) => {
  res.send('Bienvenue sur le backend IPTV');
});



const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);


const anomalyRoutes = require('./routes/anomaly');
app.use('/api/', anomalyRoutes);


// Démarrage du serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});


