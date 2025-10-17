const express = require('express');
const cors = require('cors');
const { testConnection } = require('./config/database');
const Product = require('./models/Product');
const productRoutes = require('./routes/productRoutes');
const { 
  handleJSONError, 
  handleDatabaseError, 
  handleValidationError, 
  handleGenericError 
} = require('./middleware/errorHandler');

const app = express();
// Middlewares globais
app.use(cors()); // Permitir requisições de qualquer origem
app.use(express.json({ limit: '10mb' })); // Parser para JSON
app.use(express.urlencoded({ extended: true })); // Parser para form data

// Middleware para log de requisições
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Rota de health check
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API funcionando corretamente',
    timestamp: new Date().toISOString()
  });
});

// Rotas da API
app.use('/api/produtos', productRoutes);

// Middleware para rotas não encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Rota não encontrada',
    availableRoutes: [
      'GET /health',
      'GET /api/produtos',
      'GET /api/produtos/:id',
      'POST /api/produtos',
      'PUT /api/produtos/:id',
      'DELETE /api/produtos/:id'
    ]
  });
});

// Middlewares de tratamento de erros (ordem importa!)
app.use(handleJSONError);
app.use(handleDatabaseError);
app.use(handleValidationError);
app.use(handleGenericError);

// Inicializar banco de dados
const initDatabase = async () => {
  try {
    await testConnection();
    await Product.createTable();
    console.log('✅ Banco de dados inicializado');
  } catch (error) {
    console.error('❌ Erro ao inicializar banco:', error.message);
    throw error;
  }
};

initDatabase();

module.exports = app;