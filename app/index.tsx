import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Home() {
    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Halaman Home</Text>

            {Array.from({ length: 20 }).map((_, index) => (
                <View key={index} style={styles.card}>
                    <Text>Item {index + 1}</Text>
                </View>
            ))}

            <Link href="/detail" style={styles.button}>
                Halaman Detail 
            </Link>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
    },
    card: {
        padding: 15,
        marginBottom: 10,
        backgroundColor: "#e0e0e0",
        borderRadius: 8,
    },
    button: {
        marginTop: 20,
        padding: 15,
        backgroundColor: "#00C851",
        color: "white",
        textAlign: "center",
        borderRadius: 8,
    },
});