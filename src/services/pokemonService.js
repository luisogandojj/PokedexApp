const BASE_URL = 'https://pokeapi.co/api/v2/';

export const getPokemonList = async (limit = 20) => {
    try {
        const response = await fetch(`${BASE_URL}pokemon?limit=${limit}`);
        if (!response.ok) throw new Error('Error al obtener la lista');
        return await response.json();
    } catch (error) {
        console.error(error);
        throw error;
    }
};

export const getPokemonDetails = async (url) => {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Error al obtener detalles');
        return await response.json();
    } catch (error) {
        console.error(error);
        throw error;
    }
};