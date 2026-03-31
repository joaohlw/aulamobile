import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TextInput, Pressable, ScrollView } from 'react-native';
import { useState } from 'react';

const nomesIniciais = [
  "Luis",
  "Fernando",
  "José",
]

export default function App() {

  const [nomes, setNomes] = useState(nomesIniciais);
  const [novoNome, setNovoNome] = useState('');
  const [tarefasConcluidas, setTarefasConcluidas] = useState<boolean[]>(new Array(nomesIniciais.length).fill(false));

  const adicionarNome = () => {
    if (novoNome.trim() !== '') {
      setNomes([...nomes, novoNome.trim()]);
      setTarefasConcluidas([...tarefasConcluidas, false]);
      setNovoNome('');
    }
  }

  const removerNome = (index: number) => {
    const novosNomes = nomes.filter((_, i) => i !== index);
    const novasTarefasConcluidas = tarefasConcluidas.filter((_, i) => i !== index);
    setNomes(novosNomes);
    setTarefasConcluidas(novasTarefasConcluidas);
  }

  const alternarConcluido = (index: number) => {
    const novasTarefasConcluidas = [...tarefasConcluidas];
    novasTarefasConcluidas[index] = !novasTarefasConcluidas[index];
    setTarefasConcluidas(novasTarefasConcluidas);
  }

  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.listaContainer}>
          {nomes.map((nome, index) => (
            <View key={index} style={styles.itemWrapper}>
              <Pressable 
                style={styles.botaoConcluir} 
                onPress={() => alternarConcluido(index)}
              >
                <Text style={styles.textoConcluir}>
                  {tarefasConcluidas[index] ? '✓' : '○'}
                </Text>
              </Pressable>
              
              <View style={styles.elemtentos}>
                <Text style={[
                  styles.itens,
                  tarefasConcluidas[index] && styles.itensConcluido
                ]}>
                  {nome}
                </Text>
              </View>
              
              <Pressable 
                style={styles.botaoDeletar}
                onPress={() => removerNome(index)}
              >
                <Text style={styles.textoDeletar}>✕</Text>
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder='Digite um novo nome'
          placeholderTextColor='#fff'
          value={novoNome}
          onChangeText={setNovoNome}
          onSubmitEditing={adicionarNome}
        />
        <Pressable style={styles.botao} onPress={adicionarNome}>
          <Text style={styles.textoBotao}>ADICIONAR</Text>
        </Pressable>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  botao: {
    backgroundColor: '#c81ecb',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 20,
    marginBottom: 20,
    width: '100%',
    paddingHorizontal: 20,
  },
  input: {
    flex: 1,
    backgroundColor: '#1e293b',
    color: '#fff',
    padding: 12,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  scrollView: {
    flex: 1,
    width: '100%',
  },
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  listaContainer: {
    width: '100%',
    paddingHorizontal: 20,
    alignItems: 'center',
    paddingVertical: 20,
  },
  itemWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginTop: 8,
    width: 'auto',
  },
  elemtentos: {
    backgroundColor: '#c81ecb',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  itens: {
    color: '#f5f5f5',
    fontSize: 16,
    fontWeight: '800',
    textAlign: 'center',
  },
  itensConcluido: {
    textDecorationLine: 'line-through',
    color: '#9ca3af',
  },
  botaoConcluir: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#c81ecb',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  textoConcluir: {
    color: '#c81ecb',
    fontSize: 18,
    fontWeight: 'bold',
  },
  botaoDeletar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#ff4444',
  },
  textoDeletar: {
    color: '#ff4444',
    fontSize: 18,
    fontWeight: 'bold',
  },
  images: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginTop: 16
  },
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: `bold`,
  },
  subtitle: {
    color: `#9ca3af`,
    fontSize: 16,
    marginTop: 8,
  },
});