const Product = require('../models/Product');

class ProductController {
  // GET /api/produtos - Listar todos os produtos
  static async getAllProducts(req, res) {
    try {
      const products = await Product.findAll();
      
      res.status(200).json({
        success: true,
        message: 'Produtos listados com sucesso',
        data: products,
        total: products.length
      });
    } catch (error) {
      console.error('Erro ao buscar produtos:', error);
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error.message
      });
    }
  }

  // GET /api/produtos/:id - Buscar produto por ID
  static async getProductById(req, res) {
    try {
      const { id } = req.params;
      const product = await Product.findById(id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Produto não encontrado'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Produto encontrado',
        data: product
      });
    } catch (error) {
      console.error('Erro ao buscar produto:', error);
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error.message
      });
    }
  }

  // POST /api/produtos - Criar novo produto
  static async createProduct(req, res) {
    try {
      const productData = req.body; // Dados já validados pelo middleware
      const newProduct = await Product.create(productData);

      res.status(201).json({
        success: true,
        message: 'Produto criado com sucesso',
        data: newProduct
      });
    } catch (error) {
      console.error('Erro ao criar produto:', error);
      
      // Verificar se é erro de violação de constraint (ex: nome duplicado)
      if (error.code === '23505') {
        return res.status(409).json({
          success: false,
          message: 'Produto já existe com esses dados'
        });
      }

      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error.message
      });
    }
  }

  // PUT /api/produtos/:id - Atualizar produto
  static async updateProduct(req, res) {
    try {
      const { id } = req.params;
      const productData = req.body; // Dados já validados pelo middleware

      // Verificar se o produto existe
      const existingProduct = await Product.findById(id);
      if (!existingProduct) {
        return res.status(404).json({
          success: false,
          message: 'Produto não encontrado'
        });
      }

      // Atualizar produto
      const updatedProduct = await Product.update(id, productData);

      res.status(200).json({
        success: true,
        message: 'Produto atualizado com sucesso',
        data: updatedProduct
      });
    } catch (error) {
      console.error('Erro ao atualizar produto:', error);
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error.message
      });
    }
  }

  // DELETE /api/produtos/:id - Deletar produto (soft delete)
  static async deleteProduct(req, res) {
    try {
      const { id } = req.params;

      // Verificar se o produto existe
      const existingProduct = await Product.findById(id);
      if (!existingProduct) {
        return res.status(404).json({
          success: false,
          message: 'Produto não encontrado'
        });
      }

      // Deletar produto (soft delete)
      await Product.delete(id);

      res.status(200).json({
        success: true,
        message: 'Produto deletado com sucesso'
      });
    } catch (error) {
      console.error('Erro ao deletar produto:', error);
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error.message
      });
    }
  }
}

module.exports = ProductController;