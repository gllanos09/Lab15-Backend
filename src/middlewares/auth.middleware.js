const jwt = require('jsonwebtoken');
require('dotenv').config();

// Verifica que la peticion traiga un token valido
exports.verificarToken = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Token no proporcionado',
      data: null
    });
  }

  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Token invalido o expirado',
      data: null
    });
  }
};

// Verifica que el rol del usuario este dentro de los permitidos
exports.verificarRol = (...roles) => {
  return (req, res, next) => {
    if (!req.usuario || !roles.includes(req.usuario.rol)) {
      return res.status(403).json({
        success: false,
        message: 'No cuentas con permisos para esta operacion',
        data: null
      });
    }
    next();
  };
};
