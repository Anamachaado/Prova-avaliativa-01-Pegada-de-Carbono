// Prova 01
// Ana Luíza Ferreira Machado e Jenyfer Monteiro Oliveira Santos
// 24 de Abril de 2026

import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from 'react-native';

// Criando uma constante que contém o caminho da imagem da logo
const logo = require('./assets/logo.png');

export default function App() {
  const [tempobanho, setTempobanho] = useState('');
  const [banhospordia, setBanhospordia] = useState('');
  const [resultador, setResultador] = useState('');
  const [reais, setReais] = useState(0);

  function AnalisarImpactoMensal (){
    //Analisando se há valores inseridos
    if (tempobanho === '' || banhospordia === ''){
    Alert.alert('Erro. ', 'Campos vazios! Insira valores válidos');
    return;
    }

    //Convertendo os valores inseridos para valores numéricos
    const tempobanho0 = parseFloat(tempobanho);
    const banhospordia0 = parseFloat(banhospordia);

    //Analisando se os valores inseridos são válidos
    if (isNaN(tempobanho0)|| isNaN(banhospordia0)){
    Alert.alert('Erro', 'Insira valores válidos.');
    return;
    }
    
    // Faz os cálculos conforme as regras de negócio
    const consumomensal = ((5.5 * tempobanho0)/ 60) * banhospordia0 * 30;
    const emissaocarbono = consumomensal * 0.1;  
    const reais0 = consumomensal * 0.7;
    setReais(reais0);

    if (emissaocarbono > 5.0){
      setResultador('Pegada alta! Tente reduzir o tempo ou a frequência.');
    } else {
      setResultador('Pegada sustentável! Você está dentro da meta consciente.');
    }

  }  

  return (
    <View style={styles.container}>
      <Image
      source = {logo}
      style = {styles.logo}
      />
      <Text style={styles.texto}>Pegada de Carbono!</Text>
      <TextInput
      style={styles.input}
      placeholder = 'Banhos diários'
      value = {banhospordia}
      onChangeText={setBanhospordia}
      keyboardType='decimal-pad'
      />
      <TextInput 
      style={styles.input}
      placeholder = 'Tempo médio do banho'
      value = {tempobanho}
      onChangeText={setTempobanho}
      keyboardType='decimal-pad'
      />
      <TouchableOpacity style= {styles.botao} onPress={AnalisarImpactoMensal}>
        <Text style={styles.textobutton}>Analisar impacto mensal</Text>
      </TouchableOpacity>

      <Text style={styles.resultado}>{resultador}</Text>
      <Text style={styles.reais}>R${reais}</Text>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 300,
    height: 300,
  },
  texto: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#2ec1d4',
  },
  input: {
    fontSize: 14,
    borderRadius: 5,
    padding: 10,
  },
  textobutton: {
    color: 'white',
    fontSize: 16,
  },
  botao:{
    backgroundColor: '#2ec1d4',
    padding: 12,
    alignItems: 'center',
    borderRadius: 5,
  },
  resultado: {
    padding: 30,
    fontSize: 16,
    textAlign: 'center',
  },
  reais: {
    fontSize:24,
    color: 'green',
  }
});
