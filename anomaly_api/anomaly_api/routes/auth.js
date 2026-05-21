// routes/auth.routes.js
const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

/**
 * POST /api/auth/login
 * body: { code: string, password: string }
 * return: { token, user }
 */
router.post('/login', async (req, res) => {
  try {
    const { code, password } = req.body || {};
    if (!code || !password) {
      return res.status(400).json({ message: `code d'accès et mot de passe sont requis.` });
    }

    // chercher l'utilisateur par code
    const user = await User.findOne({ code }).lean(); // lean => objet simple

    // vérification mot de passe (en clair pour cette étape)
    if (!user || user.password !== password) {
      // message générique pour éviter l’énumération
      return res.status(401).json({ message: 'Code ou mot de passe incorrect.' });
    }

    // construire le payload du token
    const payload = { id: user._id.toString(), code: user.code, type: user.type };

    // signer le JWT
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });

    // retourner user (sans password) + token
    const { password: _omit, ...safeUser } = user; // retirer password
    return res.json({ token, user: { id: safeUser._id.toString(), code: safeUser.code, type: safeUser.type } });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
});

module.exports = router;
