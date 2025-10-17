# API RESTful de Produtos

API para gerenciar produtos com Node.js, Express e PostgreSQL.

## 🚀 Como executar

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar banco de dados
Certifique-se que o PostgreSQL está rodando em `localhost:5432` com o banco `mercadinho`.

### 3. Executar a aplicação
```bash
# Desenvolvimento (com nodemon)
npm run dev

# Produção
npm start
```

## 📋 Endpoints da API

### Listar todos os produtos
- **GET** `/api/produtos`
- **Resposta**: Array com todos os produtos ativos

### Buscar produto por ID
- **GET** `/api/produtos/:id`
- **Parâmetros**: `id` (número)

### Criar produto
- **POST** `/api/produtos`
- **Body**:
```json
{
  "nome": "Nome do produto",
  "descricao": "Descrição opcional",
  "preco": 29.99,
  "categoria": "Categoria opcional",
  "estoque": 10
}
```

### Atualizar produto
- **PUT** `/api/produtos/:id`
- **Parâmetros**: `id` (número)
- **Body**: Campos a serem atualizados (todos opcionais)

### Deletar produto
- **DELETE** `/api/produtos/:id`
- **Parâmetros**: `id` (número)

## 🧪 Testando com Postman

### Exemplos de requisições:

1. **Criar produto**:
   - Method: POST
   - URL: `http://localhost:3000/api/produtos`
   - Body (JSON):
   ```json
   {
     "nome": "Notebook Dell",
     "descricao": "Notebook para uso profissional",
     "preco": 2500.00,
     "categoria": "Eletrônicos",
     "estoque": 5
   }
   ```

2. **Listar produtos**:
   - Method: GET
   - URL: `http://localhost:3000/api/produtos`

3. **Atualizar produto**:
   - Method: PUT
   - URL: `http://localhost:3000/api/produtos/1`
   - Body (JSON):
   ```json
   {
     "preco": 2300.00,
     "estoque": 3
   }
   ```

4. **Deletar produto**:
   - Method: DELETE
   - URL: `http://localhost:3000/api/produtos/1`

## 🗃️ Estrutura do Banco

A tabela `produtos` será criada automaticamente com os campos:
- `id` (SERIAL PRIMARY KEY)
- `nome` (VARCHAR(255) NOT NULL)
- `descricao` (TEXT)
- `preco` (DECIMAL(10,2) NOT NULL)
- `categoria` (VARCHAR(100))
- `estoque` (INTEGER DEFAULT 0)
- `ativo` (BOOLEAN DEFAULT true)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)