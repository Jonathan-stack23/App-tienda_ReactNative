import { Pressable, StyleSheet, Text, View } from "react-native";

export default function CardCountry({ id, name, code, flag, deleteCountry }) {

    return (
        <View style={styles.card}>
            <Text style={styles.flag}>{flag}</Text>

            <View style={styles.info}>
                <Text style={styles.title}>{name}</Text>
                <Text style={styles.code}>{code}</Text>
            </View>

            <Pressable style={styles.deleteButton} onPress={() => deleteCountry(id)}>
                <Text style={styles.deleteText}>Eliminar</Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        padding: 14,
        marginTop: 10,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: '#e5e7eb'
    },
    flag: {
        fontSize: 26,
        marginRight: 12
    },
    info: {
        flex: 1
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#222'
    },
    code: {
        fontSize: 13,
        color: '#666',
        marginTop: 2
    },
    deleteButton: {
        backgroundColor: '#ef4444',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 6
    },
    deleteText: {
        color: '#fff',
        fontSize: 13
    }
});
