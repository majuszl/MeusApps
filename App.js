import { StatusBar } from 'expo-status-bar';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';

export default function App() {
  return (
    <ScrollView>

      <Image source={require("./assets/icon.png")} style={styles.img}></Image>

      <Text style={styles.textoGrande}>Hello World!</Text>
      <Text style={styles.textoGrande}>Eu faço</Text>
      <Text style={styles.textoGrande}>parte</Text>
      <Text style={styles.textoGrande}>do curso</Text>
      <Text style={styles.textoGrande}>técnico</Text>
      <Text style={styles.textoGrande}>em Desenvolvimento</Text>
      <Text style={styles.textoGrande}>de sistemas</Text>
      <Text style={styles.textoGrande}>no Senai</Text>
      <Text style={styles.textoGrande}>AVAK BEDOUIAN</Text>
      <Text style={styles.textoGrande}>da cidade</Text>
      <Text style={styles.textoGrande}>de Birigui-SP</Text>
      <Text style={styles.textoGrande}>por meio do Sesi</Text>
      <Text style={styles.textoGrande}>desde 2024</Text>
      <Text style={styles.textoGrande}>e finalizo ele</Text>
      <Text style={styles.textoGrande}>este ano!</Text>

      <View style={{flexDirection: "row"}}>
        <View style={styles.red}></View>
        <View style={styles.green}></View>
        <View style={styles.blue}></View>
      </View>
      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  textoGrande: {
    fontSize: 50,
    fontWeight: 'heavy',
    fontStyle: 'italic',
    fontFamily: 'Poppins',
  },

  img: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  red: {
    backgroundColor: 'red',
    flex: 1,
    height: 200,
  },
  green: {
    backgroundColor: 'green',
    flex: 1,
    height: 200,
  },
  blue: {
    backgroundColor: 'blue',
    flex: 1,
    height: 200,
  },
});
