import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function CardClient({ id, name, email, phone, deleteClient }) {

    return (
        <View style={styles.card}>
            <Image
                style={styles.avatar}
                source={{ uri: 'https://cdn-icons-png.flaticon.com/512/6326/6326055.png' }}
            />

            <View style={styles.info}>
                <Text style={styles.title}>{name}</Text>
                <Text style={styles.text}>{email}</Text>
                {phone ? <Text style={styles.text}>{phone}</Text> : null}
            </View>

            <Pressable style={styles.deleteButton} onPress={() => deleteClient(id)}>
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
        borderWidth: 1,
        borderColor: '#e5e7eb'
    },
    avatar: {
        width: 55,
        height: 55,
        borderRadius: 28,
        marginRight: 12,
        backgroundColor: '#f2f4f7'
    },
    info: {
        flex: 1
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#222'
    },
    text: {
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
