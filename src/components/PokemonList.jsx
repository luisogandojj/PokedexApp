import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import PokemonCard from './PokemonCard';

export default function PokemonList({ data, onPokemonPress }) {
    return (
        <View style={styles.listContainer}>
            <FlatList
                data={data}
                keyExtractor={(item) => item.name}
                renderItem={({ item }) => (
                    <PokemonCard
                        name={item.name}
                        url={item.url}
                        onPress={() => onPokemonPress(item)}
                    />
                )}
                // Requisito: Mostrar la lista de elementos de forma eficiente
                initialNumToRender={10}
                maxToRenderPerBatch={10}
                windowSize={5}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    listContainer: {
        flex: 1,
        width: '100%',
    },
});