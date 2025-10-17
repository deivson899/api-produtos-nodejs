const { testConnection } = require('../config/database');
const Product = require('../models/Product');

async function createTable() {
  try {
    console.log('🔄 Testando conexão com o banco...');
    await testConnection();
    
    console.log('🔄 Criando tabela produtos...');
    await Product.createTable();
    
    console.log('✅ Tabela criada com sucesso!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erro:', error.message);
    process.exit(1);
  }
}

createTable();