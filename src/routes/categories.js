const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/category.controller');
const { verificarToken, verificarRol } = require('../middlewares/auth.middleware');

router.get('/', categoryController.getAllCategories);
router.get('/:id', categoryController.getCategoryById);

router.post('/', verificarToken, verificarRol('ADMIN'), categoryController.createCategory);
router.delete('/:id', verificarToken, verificarRol('ADMIN'), categoryController.deleteCategory);

module.exports = router;
