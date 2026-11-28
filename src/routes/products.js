const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const { verificarToken, verificarRol } = require('../middlewares/auth.middleware');

// Lectura publica
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);

// Escritura solo para ADMIN
router.post('/', verificarToken, verificarRol('ADMIN'), productController.createProduct);
router.put('/:id', verificarToken, verificarRol('ADMIN'), productController.updateProduct);
router.delete('/:id', verificarToken, verificarRol('ADMIN'), productController.deleteProduct);

module.exports = router;
