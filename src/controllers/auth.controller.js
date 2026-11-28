const jwt = require('jsonwebtoken');
const { User, Role } = require('../models');
require('dotenv').config();

const generarToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, rol: user.Role.nombre },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '2h' }
  );
};

exports.register = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Nombre, email y password son requeridos',
        data: null
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'La contrasena debe tener al menos 6 caracteres',
        data: null
      });
    }

    const existe = await User.findOne({ where: { email } });
    if (existe) {
      return res.status(409).json({
        success: false,
        message: 'El email ya se encuentra registrado',
        data: null
      });
    }

    // Por defecto todo registro publico es CUSTOMER
    const nombreRol = rol === 'ADMIN' ? 'ADMIN' : 'CUSTOMER';
    const role = await Role.findOne({ where: { nombre: nombreRol } });

    const nuevo = await User.create({ nombre, email, password, RoleId: role.id });
    const user = await User.findByPk(nuevo.id, { include: Role });

    res.status(201).json({
      success: true,
      message: 'Usuario registrado correctamente',
      data: {
        token: generarToken(user),
        usuario: { id: user.id, nombre: user.nombre, email: user.email, rol: user.Role.nombre }
      }
    });
  } catch (error) {
    console.error('Error al registrar usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error al registrar usuario',
      data: null
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email y password son requeridos',
        data: null
      });
    }

    const user = await User.findOne({ where: { email }, include: Role });

    if (!user || !(await user.validarPassword(password))) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales incorrectas',
        data: null
      });
    }

    res.json({
      success: true,
      message: 'Inicio de sesion correcto',
      data: {
        token: generarToken(user),
        usuario: { id: user.id, nombre: user.nombre, email: user.email, rol: user.Role.nombre }
      }
    });
  } catch (error) {
    console.error('Error al iniciar sesion:', error);
    res.status(500).json({
      success: false,
      message: 'Error al iniciar sesion',
      data: null
    });
  }
};

exports.perfil = async (req, res) => {
  try {
    const user = await User.findByPk(req.usuario.id, {
      include: Role,
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado',
        data: null
      });
    }

    res.json({
      success: true,
      message: 'Perfil obtenido correctamente',
      data: { id: user.id, nombre: user.nombre, email: user.email, rol: user.Role.nombre }
    });
  } catch (error) {
    console.error('Error al obtener perfil:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener perfil',
      data: null
    });
  }
};
