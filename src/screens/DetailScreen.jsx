import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

export default function DetailScreen({ route }) {
    const { pokemonData } = route.params;

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Image
                source={{ uri: pokemonData.sprites.other['official-artwork'].front_default || pokemonData.sprites.front_default }}
                style={styles.image}
            />
            <Text style={styles.title}>{pokemonData.name.toUpperCase()}</Text>

            <View style={styles.infoBox}>
                <Text style={styles.text}>ID: {pokemonData.id}</Text>
                <Text style={styles.text}>Altura: {pokemonData.height / 10} m</Text>
                <Text style={styles.text}>Peso: {pokemonData.weight / 10} kg</Text>
                <Text style={styles.text}>Tipos: {pokemonData.types.map(t => t.type.name).join(', ')}</Text>
                <Text style={styles.text}>Habilidades: {pokemonData.abilities.map(a => a.ability.name).join(', ')}</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { alignItems: 'center', padding: 20 },
    image: { width: 250, height: 250 },
    title: { fontSize: 32, fontWeight: 'bold', marginVertical: 10 },
    infoBox: { width: '100%', backgroundColor: '#fff', padding: 20, borderRadius: 15 },
    text: { fontSize: 18, marginBottom: 5 }
});