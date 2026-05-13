import React, { useState, useEffect } from 'react';
import { View, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { getPokemonList, getPokemonDetails } from '../services/pokemonService';
import PokemonCard from '../components/PokemonCard';
import SearchBar from '../components/SearchBar';

export default function HomeScreen({ navigation }) {
    const [pokemon, setPokemon] = useState([]);
    const [filteredPokemon, setFilteredPokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const data = await getPokemonList(50);
            setPokemon(data.results);
            setFilteredPokemon(data.results);
        } catch (error) {
            alert("Error al cargar datos");
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (text) => {
        setSearch(text);
        const filtered = pokemon.filter(p =>
            p.name.toLowerCase().includes(text.toLowerCase())
        );
        setFilteredPokemon(filtered);
    };

    const goToDetails = async (item) => {
        try {
            const details = await getPokemonDetails(item.url);
            navigation.navigate('Details', { pokemonData: details });
        } catch (error) {
            alert("No se pudieron cargar los detalles");
        }
    };

    if (loading) return <ActivityIndicator size="large" style={styles.loader} />;

    return (
        <View style={styles.container}>
            <SearchBar value={search} onChangeText={handleSearch} />
            <FlatList
                data={filteredPokemon}
                keyExtractor={(item) => item.name}
                renderItem={({ item }) => (
                    <PokemonCard
                        name={item.name}
                        url={item.url}
                        onPress={() => goToDetails(item)}
                    />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f0f0f0' },
    loader: { flex: 1, justifyContent: 'center' }
});