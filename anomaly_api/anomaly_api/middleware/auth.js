
const jwt = require('jsonwebtoken');

function auth(req, res, next) {
  const token = req.header('Authorization');

  // Vérification si le token est présent
  if (!token) {
    return res.status(401).json({ message: 'Accès refusé. Token manquant.' });
  }

  try {
    // Retirer le préfixe "Bearer " du token
    const verified = jwt.verify(token.split(' ')[1], process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token invalide.' });
  }
}

module.exports = auth;