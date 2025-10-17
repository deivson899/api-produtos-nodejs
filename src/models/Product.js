const { pool } = require('../config/database');

class Product {
  // Criar tabela de produtos (executar uma vez)
  static async createTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS produtos (
        id SERIAL PRIMARY KEY,
        nome VARCHAR(255) NOT NULL,
        descricao TEXT,
        preco DECIMAL(10,2) NOT NULL,
        categoria VARCHAR(100),
        estoque INTEGER DEFAULT 0,
        ativo BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    try {
      await pool.query(query);
      console.log('✅ Tabela produtos criada/verificada com sucesso!');
    } catch (error) {
      console.error('❌ Erro ao criar tabela produtos:', error.message);
      throw error;
    }
  }

  // Buscar todos os produtos
  static async findAll() {
    const query = 'SELECT * FROM produtos WHERE ativo = true ORDER BY id';
    const result = await pool.query(query);
    return result.rows;
  }

  // Buscar produto por ID
  static async findById(id) {
    const query = 'SELECT * FROM produtos WHERE id = $1 AND ativo = true';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  // Criar novo produto
  static async create(productData) {
    const { nome, descricao, preco, categoria, estoque } = productData;
    const query = `
      INSERT INTO produtos (nome, descricao, preco, categoria, estoque)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const values = [nome, descricao, preco, categoria, estoque || 0];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  // Atualizar produto
  static async update(id, productData) {
    const { nome, descricao, preco, categoria, estoque } = productData;
    const query = `
      UPDATE produtos 
      SET nome = $1, descricao = $2, preco = $3, categoria = $4, estoque = $5, updated_at = CURRENT_TIMESTAMP
      WHERE id = $6 AND ativo = true
      RETURNING *
    `;
    const values = [nome, descricao, preco, categoria, estoque, id];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  // Deletar produto (soft delete)
  static async delete(id) {
    const query = `
      UPDATE produtos 
      SET ativo = false, updated_at = CURRENT_TIMESTAMP
      WHERE id = $1 AND ativo = true
      RETURNING *
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }
}

module.exports = Product;