import { useState } from 'react';
import axios from 'axios';
import type { Movie } from '../types/index';

const BASE = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export function useMovies() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchbygenres = async (genreIds: number[]) => {
        setLoading(true);
        setError(null);
        try {
            const {data} = await axios.get(`${BASE}/discover/movie`, {
                params: {
                    api_key: API_KEY,
                    with_genres: genreIds.join(','),
                    sort_by: 'popularity.desc',
                    page: 1,
                },
            });
            console.log('API response:', data);
            console.log('Results count:', data.results?.length);
            setMovies(data.results as Movie[]);
        } catch (e) {
            console.error('API error:', e);
            setError('Failed to fetch movies. Check your API key.');
        } finally {
            setLoading(false);
        }
    };

    return { movies, loading, error, fetchbygenres };
}