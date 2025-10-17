const { Pool } = require('pg');

// Configuração da conexão com PostgreSQL
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'mercadinho',
  password: 'admin',
  port: 5432,
  // Configurações adicionais para desenvolvimento
  max: 20, // máximo de conexões no pool
  idleTimeoutMillis: 30000, // tempo limite para conexões inativas
  connectionTimeoutMillis: 2000, // tempo limite para estabelecer conexão
});

// Função para testar a conexão
const testConnection = async () => {
  try {
    const client = await pool.connect();
    console.log('✅ Conectado ao PostgreSQL com sucesso!');
    client.release();
  } catch (err) {
    console.error('❌ Erro ao conectar ao PostgreSQL:', err.message);
  }
};

module.exports = { pool, testConnection };