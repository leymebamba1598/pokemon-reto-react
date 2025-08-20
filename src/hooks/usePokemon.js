import { useState, useEffect } from 'react';
import { pokemonService } from '../services/api';

export const usePokemon = () => {
    const [pokemons, setPokemons] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [offset, setOffset] = useState(0);
    const [limit] = useState(10);
    const [totalCount, setTotalCount] = useState(0);


    const listarPokemons = async (currentOffset = offset) => {
        setLoading(true);
        setError('');

        try {
            const data = await pokemonService.getPokemons(limit, currentOffset);
            setTotalCount(data.length);

            setPokemons(data);
        } catch (err) {
            setError('Error al cargar los Pokémon');
            console.error('Error fetching pokemons:', err);
        } finally {
            setLoading(false);
        }
    };

    const buscarPokemon = async (pokemon='') => {
        if (!pokemon.trim()) return;

        setLoading(true);
        setError('');

        try {
            console.log('el nombres es', pokemon);
            const result = await pokemonService.getPokemonByName(
                pokemon.toLowerCase()
            );
            setTotalCount(1);
            setPokemons([result]);
        } catch (err) {
            setError("Pokémon no encontrado. Intenta con otro nombre.");
            console.error("Search error:", err);
            setTotalCount(0);
        } finally {
            setLoading(false);
        }
    };

    const siguientePagina = () => {
        const newOffset = offset + limit;
        setOffset(newOffset);
        listarPokemons(newOffset);
        window.scrollTo(0, 0);
    };

    const previaPagina = () => {
        if (offset > 0) {
            const newOffset = Math.max(0, offset - limit);
            setOffset(newOffset);
            listarPokemons(newOffset);
            window.scrollTo(0, 0);
        }
    };

    useEffect(() => {
        listarPokemons();
    }, []);

    return {
        pokemons,
        loading,
        error,
        offset,
        limit,
        totalCount,
        siguientePagina,
        previaPagina,
        refetch: listarPokemons,
        buscarPokemon
    };
};

export const usePokemonSearch = () => {
    const [searchResult, setSearchResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const searchPokemon = async (query) => {
        if (!query.trim()) return;

        setLoading(true);
        setError('');
        setSearchResult(null);

        try {
            const result = await pokemonService.searchPokemon(query.toLowerCase());
            setSearchResult(result);
        } catch (err) {
            setError('Pokémon no encontrado. Intenta con otro nombr.');
            console.error('Search error:', err);
        } finally {
            setLoading(false);
        }
    };

    const clearSearch = () => {
        setSearchResult(null);
        setError('');
    };

    return {
        searchResult,
        loading,
        error,
        searchPokemon,
        clearSearch
    };
};