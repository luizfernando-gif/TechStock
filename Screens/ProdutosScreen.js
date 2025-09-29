import { ProdutosContext } from './ProdutosContext';

function ProdutosScreen() {
  const { produtos, addProduto } = React.useContext(ProdutosContext);
  const [nome, setNome] = React.useState('');
  const [quantidade, setQuantidade] = React.useState('');
  const [estoqueMinimo, setEstoqueMinimo] = React.useState('');

  const handleAdd = () => {
    if (!nome || !quantidade || !estoqueMinimo) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    addProduto({
      nome,
      quantidade: Number(quantidade),
      estoqueMinimo: Number(estoqueMinimo)
    });

    setNome('');
    setQuantidade('');
    setEstoqueMinimo('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Produtos</Text>
      <FlatList
        data={produtos}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <Text>{item.nome} - Qtd: {item.quantidade} - Mínimo: {item.estoqueMinimo}</Text>
        )}
      />
      <TextInput placeholder="Nome" value={nome} onChangeText={setNome} style={styles.input} />
      <TextInput placeholder="Quantidade" value={quantidade} onChangeText={setQuantidade} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Estoque mínimo" value={estoqueMinimo} onChangeText={setEstoqueMinimo} keyboardType="numeric" style={styles.input} />
      <Button title="Adicionar Produto" onPress={handleAdd} />
    </View>
  );
}
