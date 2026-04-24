import { ScrollView, StyleSheet, Text } from "react-native";

export default function Detail() {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Halaman 2 - Detail</Text>

            {Array.from({ length: 20 }).map((_, index) => (
                <Text key={index}>Data Detail {index + 1}</Text>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
    },
});