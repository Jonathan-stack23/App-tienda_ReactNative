import AsyncStorage from "@react-native-async-storage/async-storage";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { AuthSession } from "../../src/providers/AuthContext";

export default function Index() {
  const { setIsSession } = AuthSession()

  // Cierra la sesión del usuario logueado
  const LogOut = async () => {
    await AsyncStorage.removeItem("@session")
    setIsSession(false)
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Inicio</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.text}>Bienvenido a StoreApp</Text>

        <Pressable onPress={LogOut} style={styles.btn}>
          <Text style={styles.btnText}>Cerrar Sesión</Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f4f7'
  },
  header: {
    height: 60,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center'
  },
  headerText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  text: {
    fontSize: 16,
    color: '#444'
  },
  btn: {
    marginTop: 25,
    backgroundColor: '#2563eb',
    height: 48,
    borderRadius: 8,
    paddingHorizontal: 30,
    justifyContent: 'center',
    alignItems: 'center'
  },
  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  }
})
