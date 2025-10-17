const Product = require('../models/Product');

const produtos = [
  {
    nome: 'Notebook Dell Inspiron',
    descricao: 'Notebook Dell com 8GB RAM e SSD 256GB',
    preco: 2500.00,
    categoria: 'Eletrônicos',
    estoque: 10
  },
  {
    nome: 'Mouse Logitech MX',
    descricao: 'Mouse sem fio ergonômico',
    preco: 89.90,
    categoria: 'Periféricos',
    estoque: 25
  },
  {
    nome: 'Teclado Mecânico',
    descricao: 'Teclado mecânico RGB',
    preco: 299.99,
    categoria: 'Periféricos',
    estoque: 15
  },
  {
    nome: 'Monitor 24 polegadas',
    descricao: 'Monitor Full HD IPS',
    preco: 899.00,
    categoria: 'Eletrônicos',
    estoque: 8
  }
];

async function seedProducts() {
  try {
    console.log('🌱 Cadastrando produtos...');
    
    for (const produto of produtos) {
      const novoProduto = await Product.create(produto);
      console.log(`✅ Produto criado: ${novoProduto.nome} (ID: ${novoProduto.id})`);
    }
    
    console.log('✅ Todos os produtos foram cadastrados!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao cadastrar produtos:', error.message);
    process.exit(1);
  }
}

seedProducts();