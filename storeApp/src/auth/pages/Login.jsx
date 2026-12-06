import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { AuthSession } from "../../providers/AuthContext";
import { colors, shadow } from "../../../components/utls/theme";

export default function LoginUser() {

    // Constante para la url base de la API
    const urlApi = process.env.EXPO_PUBLIC_API_URL;

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const { setIsSession } = AuthSession()

    // Inicia sesión contra la API y guarda la sesión del usuario
    const accesUserLogin = async () => {
        try {
            const login = await axios.post(`${urlApi}auth/login`, { email, password })

            if (login.data.success) {
                await AsyncStorage.setItem("@session", JSON.stringify(login.data.data.user))
                setIsSession(login.data.data.user)
            }
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerText}>Iniciar Sesión</Text>
            </View>

            <View style={styles.body}>
                <View style={styles.card}>
                    <Text style={styles.label}>Usuario</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Correo"
                        placeholderTextColor={colors.textSubtle}
                        value={email}
                        onChangeText={setEmail}
                        autoCapitalize="none"
                        keyboardType="email-address"
                    />

                    <Text style={styles.label}>Contraseña</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Contraseña"
                        placeholderTextColor={colors.textSubtle}
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />

                    <Pressable onPress={accesUserLogin} style={styles.btn}>
                        <Text style={styles.btnText}>ACCEDER</Text>
                    </Pressable>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background
    },
    header: {
        height: 60,
        backgroundColor: colors.primary,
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
        padding: 20
    },
    card: {
        backgroundColor: colors.surface,
        borderRadius: 12,
        padding: 20,
        ...shadow
    },
    label: {
        color: colors.textMuted,
        marginTop: 12,
        marginBottom: 5
    },
    input: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        height: 44,
        paddingHorizontal: 12,
        color: colors.text
    },
    btn: {
        height: 48,
        marginTop: 25,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.primary
    },
    btnText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold'
    }
})
