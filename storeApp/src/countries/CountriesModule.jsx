import axios from "axios";
import { useEffect, useState } from "react";
import { FlatList, Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import CardCountry from "./components/listCountries";

export default function CountriesModule() {

  // Url base de la API
  const urlApi = process.env.EXPO_PUBLIC_API_URL;

  // Listado de países
  const [countriesList, setCountriesList] = useState([])

  // Control del modal
  const [isVisible, setIsVisible] = useState(false)

  // Datos del formulario
  const [nameCountry, setNameCountry] = useState("")
  const [codeCountry, setCodeCountry] = useState("")
  const [flagCountry, setFlagCountry] = useState("")
  const [imageCountry, setImageCountry] = useState("")

  // Listar países
  async function fectData() {
    try {
      const countries = await axios.get(`${urlApi}countries`)
      setCountriesList(countries.data.data)
    } catch (error) {
      console.error(error)
    }
  }

  // Eliminar país
  const deleteCountry = async (id) => {
    try {
      const country = await axios.delete(`${urlApi}countries/${id}`)
      if (country.data?.success) {
        fectData()
      }
    } catch (error) {
      console.error(error)
    }
  }

  // Guardar país
  const saveDataCountry = async () => {
    try {
      const country = await axios.post(`${urlApi}countries`, { name: nameCountry, code: codeCountry, flag: flagCountry, image: imageCountry })
      if (country.data?.success) {
        fectData()
        setIsVisible(false)
        setNameCountry("")
        setCodeCountry("")
        setFlagCountry("")
        setImageCountry("")
      }
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fectData()
  }, [])

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Países</Text>
      </View>

      <View style={styles.body}>
        <FlatList
          data={countriesList}
          keyExtractor={(item) => item._id}
          ListEmptyComponent={<Text style={styles.empty}>No hay países</Text>}
          renderItem={({ item }) => (
            <CardCountry
              id={item._id}
              name={item.name}
              code={item.code}
              flag={item.flag}
              deleteCountry={deleteCountry}
            />
          )}
        />
      </View>

      <Pressable style={styles.fab} onPress={() => setIsVisible(true)}>
        <Text style={styles.fabText}>+</Text>
      </Pressable>

      <Modal visible={isVisible} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.headerModal}>
            <Text style={styles.headerText}>Nuevo País</Text>
            <Pressable onPress={() => setIsVisible(false)}>
              <Text style={styles.headerText}>X</Text>
            </Pressable>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Nombre</Text>
            <TextInput style={styles.input} value={nameCountry} onChangeText={setNameCountry} />

            <Text style={styles.label}>Código</Text>
            <TextInput style={styles.input} value={codeCountry} onChangeText={setCodeCountry} />

            <Text style={styles.label}>Bandera</Text>
            <TextInput style={styles.input} value={flagCountry} onChangeText={setFlagCountry} placeholder="🇨🇴" />

            <Text style={styles.label}>Imagen</Text>
            <TextInput style={styles.input} value={imageCountry} onChangeText={setImageCountry} placeholder="https://..." />

            <Pressable style={styles.btnSave} onPress={saveDataCountry}>
              <Text style={styles.headerText}>GUARDAR</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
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
    padding: 15
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    color: '#888'
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center'
  },
  fabText: {
    color: '#fff',
    fontSize: 30,
    lineHeight: 34
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#f2f4f7'
  },
  headerModal: {
    height: 60,
    backgroundColor: '#2563eb',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20
  },
  form: {
    padding: 20
  },
  label: {
    marginTop: 15,
    color: '#555'
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    height: 44,
    paddingHorizontal: 12,
    marginTop: 5
  },
  btnSave: {
    marginTop: 25,
    backgroundColor: '#2563eb',
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center'
  }
})
