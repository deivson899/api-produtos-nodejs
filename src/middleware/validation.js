const Joi = require('joi');

// Schema de validação para criação de produto
const createProductSchema = Joi.object({
  nome: Joi.string()
    .min(2)
    .max(255)
    .required()
    .messages({
      'string.empty': 'Nome é obrigatório',
      'string.min': 'Nome deve ter pelo menos 2 caracteres',
      'string.max': 'Nome deve ter no máximo 255 caracteres',
      'any.required': 'Nome é obrigatório'
    }),
  
  descricao: Joi.string()
    .max(1000)
    .allow('')
    .messages({
      'string.max': 'Descrição deve ter no máximo 1000 caracteres'
    }),
  
  preco: Joi.number()
    .positive()
    .precision(2)
    .required()
    .messages({
      'number.base': 'Preço deve ser um número',
      'number.positive': 'Preço deve ser maior que zero',
      'any.required': 'Preço é obrigatório'
    }),
  
  categoria: Joi.string()
    .max(100)
    .allow('')
    .messages({
      'string.max': 'Categoria deve ter no máximo 100 caracteres'
    }),
  
  estoque: Joi.number()
    .integer()
    .min(0)
    .default(0)
    .messages({
      'number.base': 'Estoque deve ser um número',
      'number.integer': 'Estoque deve ser um número inteiro',
      'number.min': 'Estoque não pode ser negativo'
    })
});

// Schema de validação para atualização de produto (todos os campos opcionais)
const updateProductSchema = Joi.object({
  nome: Joi.string()
    .min(2)
    .max(255)
    .messages({
      'string.empty': 'Nome não pode estar vazio',
      'string.min': 'Nome deve ter pelo menos 2 caracteres',
      'string.max': 'Nome deve ter no máximo 255 caracteres'
    }),
  
  descricao: Joi.string()
    .max(1000)
    .allow('')
    .messages({
      'string.max': 'Descrição deve ter no máximo 1000 caracteres'
    }),
  
  preco: Joi.number()
    .positive()
    .precision(2)
    .messages({
      'number.base': 'Preço deve ser um número',
      'number.positive': 'Preço deve ser maior que zero'
    }),
  
  categoria: Joi.string()
    .max(100)
    .allow('')
    .messages({
      'string.max': 'Categoria deve ter no máximo 100 caracteres'
    }),
  
  estoque: Joi.number()
    .integer()
    .min(0)
    .messages({
      'number.base': 'Estoque deve ser um número',
      'number.integer': 'Estoque deve ser um número inteiro',
      'number.min': 'Estoque não pode ser negativo'
    })
}).min(1); // Pelo menos um campo deve ser fornecido

// Middleware para validar criação de produto
const validateCreateProduct = (req, res, next) => {
  const { error, value } = createProductSchema.validate(req.body, { 
    abortEarly: false, // Retorna todos os erros, não apenas o primeiro
    stripUnknown: true // Remove campos não definidos no schema
  });

  if (error) {
    const errors = error.details.map(detail => detail.message);
    return res.status(400).json({
      success: false,
      message: 'Dados inválidos',
      errors: errors
    });
  }

  req.body = value; // Usa os dados validados e limpos
  next();
};

// Middleware para validar atualização de produto
const validateUpdateProduct = (req, res, next) => {
  const { error, value } = updateProductSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true
  });

  if (error) {
    const errors = error.details.map(detail => detail.message);
    return res.status(400).json({
      success: false,
      message: 'Dados inválidos',
      errors: errors
    });
  }

  req.body = value;
  next();
};

// Middleware para validar ID do produto
const validateProductId = (req, res, next) => {
  const id = parseInt(req.params.id);
  
  if (isNaN(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: 'ID do produto deve ser um número válido maior que zero'
    });
  }
  
  req.params.id = id;
  next();
};

module.exports = {
  validateCreateProduct,
  validateUpdateProduct,
  validateProductId
};