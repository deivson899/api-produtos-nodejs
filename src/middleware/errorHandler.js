// Middleware para tratamento de erros JSON e outros erros comuns

const handleJSONError = (err, req, res, next) => {
  // Erro de JSON malformado
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    console.error('JSON malformado recebido:', {
      url: req.url,
      method: req.method,
      body: req.body,
      error: err.message
    });
    
    return res.status(400).json({
      success: false,
      message: 'JSON inválido na requisição',
      error: 'Verifique se o JSON está bem formatado',
      details: {
        position: err.message.match(/position (\d+)/)?.[1] || 'desconhecida',
        line: err.message.match(/line (\d+)/)?.[1] || 'desconhecida',
        column: err.message.match(/column (\d+)/)?.[1] || 'desconhecida'
      }
    });
  }
  
  next(err);
};

const handleDatabaseError = (err, req, res, next) => {
  // Erros do PostgreSQL
  if (err.code) {
    switch (err.code) {
      case '23505': // Violação de constraint única
        return res.status(409).json({
          success: false,
          message: 'Dados duplicados',
          error: 'Já existe um registro com esses dados'
        });
      
      case '23503': // Violação de foreign key
        return res.status(400).json({
          success: false,
          message: 'Referência inválida',
          error: 'Dados referenciados não existem'
        });
      
      case '23502': // Violação de NOT NULL
        return res.status(400).json({
          success: false,
          message: 'Campo obrigatório',
          error: 'Um campo obrigatório não foi fornecido'
        });
      
      case 'ECONNREFUSED':
        return res.status(503).json({
          success: false,
          message: 'Erro de conexão com banco de dados',
          error: 'Serviço temporariamente indisponível'
        });
    }
  }
  
  next(err);
};

const handleValidationError = (err, req, res, next) => {
  // Erros de validação do Joi já são tratados nos middlewares específicos
  next(err);
};

const handleGenericError = (err, req, res, next) => {
  console.error('Erro não tratado:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    timestamp: new Date().toISOString()
  });
  
  res.status(500).json({
    success: false,
    message: 'Erro interno do servidor',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Algo deu errado',
    timestamp: new Date().toISOString()
  });
};

module.exports = {
  handleJSONError,
  handleDatabaseError,
  handleValidationError,
  handleGenericError
};