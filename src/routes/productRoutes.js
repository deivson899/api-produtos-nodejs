const express = require('express');
const ProductController = require('../controllers/productController');
const { 
  validateCreateProduct, 
  validateUpdateProduct, 
  validateProductId 
} = require('../middleware/validation');

const router = express.Router();

// Rotas para produtos
// GET /api/produtos - Listar todos os produtos
router.get('/', ProductController.getAllProducts);

// GET /api/produtos/:id - Buscar produto por ID
router.get('/:id', validateProductId, ProductController.getProductById);

// POST /api/produtos - Criar novo produto
router.post('/', validateCreateProduct, ProductController.createProduct);

// PUT /api/produtos/:id - Atualizar produto
router.put('/:id', validateProductId, validateUpdateProduct, ProductController.updateProduct);

// DELETE /api/produtos/:id - Deletar produto
router.delete('/:id', validateProductId, ProductController.deleteProduct);

module.exports = router;