const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Banco de dados simulado
let produtos = [
  { id: 1, nome: "Mouse", quantidade: 10, estoqueMinimo: 3 },
  { id: 2, nome: "Teclado", quantidade: 5, estoqueMinimo: 2 },
];

// Listar produtos
app.get('/produtos', (req, res) => res.json(produtos));

// Adicionar produto
app.post('/produtos', (req, res) => {
  const { nome, quantidade, estoqueMinimo } = req.body;
  const id = produtos.length + 1;
  produtos.push({ id, nome, quantidade, estoqueMinimo });
  res.json({ message: "Produto adicionado!" });
});

// Atualizar produto
app.put('/produtos/:id', (req, res) => {
  const { id } = req.params;
  const { nome, quantidade, estoqueMinimo } = req.body;
  const produto = produtos.find(p => p.id == id);
  if (produto) {
    produto.nome = nome;
    produto.quantidade = quantidade;
    produto.estoqueMinimo = estoqueMinimo;
    res.json({ message: "Produto atualizado!" });
  } else res.status(404).json({ message: "Produto não encontrado" });
});

// Deletar produto
app.delete('/produtos/:id', (req, res) => {
  const { id } = req.params;
  produtos = produtos.filter(p => p.id != id);
  res.json({ message: "Produto deletado!" });
});

app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
