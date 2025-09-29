import { ProdutosContext } from './ProdutosContext';

function EstoqueScreen() {
  const { produtos } = React.useContext(ProdutosContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Alertas de Estoque</Text>
      {produtos.map(p => (
        <Text key={p.id} style={{ color: p.quantidade <= p.estoqueMinimo ? 'red' : 'black' }}>
          {p.nome} - Qtd: {p.quantidade} {p.quantidade <= p.estoqueMinimo ? '⚠️ Estoque baixo!' : ''}
        </Text>
      ))}
    </View>
  );
}
