const { Category, Product } = require('../models');

exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.findAll({ order: [['nombre', 'ASC']] });

    res.json({
      success: true,
      message: 'Categorias obtenidas correctamente',
      data: categories
    });
  } catch (error) {
    console.error('Error al obtener categorias:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener categorias',
      data: null
    });
  }
};

exports.getCategoryById = async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id, { include: Product });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Categoria no encontrada',
        data: null
      });
    }

    res.json({
      success: true,
      message: 'Categoria obtenida correctamente',
      data: category
    });
  } catch (error) {
    console.error('Error al obtener categoria:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener categoria',
      data: null
    });
  }
};

exports.createCategory = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;

    if (!nombre) {
      return res.status(400).json({
        success: false,
        message: 'El nombre es requerido',
        data: null
      });
    }

    const existe = await Category.findOne({ where: { nombre } });
    if (existe) {
      return res.status(409).json({
        success: false,
        message: 'La categoria ya existe',
        data: null
      });
    }

    const category = await Category.create({ nombre, descripcion });

    res.status(201).json({
      success: true,
      message: 'Categoria creada correctamente',
      data: category
    });
  } catch (error) {
    console.error('Error al crear categoria:', error);
    res.status(500).json({
      success: false,
      message: 'Error al crear categoria',
      data: null
    });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Categoria no encontrada',
        data: null
      });
    }

    await category.destroy();

    res.json({
      success: true,
      message: 'Categoria eliminada correctamente',
      data: null
    });
  } catch (error) {
    console.error('Error al eliminar categoria:', error);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar categoria',
      data: null
    });
  }
};
