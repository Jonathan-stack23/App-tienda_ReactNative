import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function CardProduct({ id, name, description, price, image, country, category, deleteProduct }) {

    return (
        <View style={styles.card}>
            <Image
                style={styles.image}
                source={{ uri: image || 'https://cdn-icons-png.flaticon.com/512/1046/1046751.png' }}
            />

            <View style={styles.info}>
                <Text style={styles.title}>{name}</Text>
                {description ? <Text style={styles.text}>{description}</Text> : null}
                <Text style={styles.price}>${price}</Text>
                <Text style={styles.text}>
                    {country?.flag} {country?.name} · {category?.name}
                </Text>
            </View>

            <Pressable style={styles.deleteButton} onPress={() => deleteProduct(id)}>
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
    image: {
        width: 55,
        height: 55,
        borderRadius: 8,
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
    price: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#2563eb',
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
