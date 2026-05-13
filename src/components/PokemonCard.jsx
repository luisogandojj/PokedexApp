import React from 'react';
import { TouchableOpacity, Text, Image, StyleSheet } from 'react-native';

export default function PokemonCard({ name, url, onPress }) {
    const id = url.split('/')[url.split('/').length - 2];
    const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <Image source={{ uri: imageUrl }} style={styles.image} />
            <Text style={styles.name}>{name.toUpperCase()}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        padding: 15,
        marginVertical: 8,
        marginHorizontal: 16,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        elevation: 3,
    },
    image: { width: 60, height: 60, marginRight: 15 },
    name: { fontSize: 18, fontWeight: 'bold' },
});