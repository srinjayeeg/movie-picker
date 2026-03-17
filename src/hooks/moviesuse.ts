import { useState } from 'react';
import axios from 'axios';
import type { Movie } from '../types';

const BASE = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export interface MovieDetails {
    id: number;
    title: string;
    overview: string;
    release_date: string;
    poster_path: string | null;
    vote_average: number;
    genres: { id: number; name: string }[];
    director: string;
}

export function useMovies() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [details, setDetails] = useState<MovieDetails | null>(null);
    const [detailsLoading, setDetailsLoading] = useState(false);

    const fetchByGenres = async (genreIds: number[]) => {
        setLoading(true);
        setError(null);
        try {
            const { data } = await axios.get(`${BASE}/discover/movie`, {
                params: {
                    api_key: API_KEY,
                    with_genres: genreIds.join(','),
                    sort_by: 'popularity.desc',
                    page: 1,
                },
            });
            setMovies(data.results as Movie[]);
        } catch (e) {
            console.error('API error:', e);
            setError('Failed to fetch movies. Check your API key.');
        } finally {
            setLoading(false);
        }
    };

    const fetchDetails = async (movieId: number) => {
        setDetailsLoading(true);
        try {
            const [movieRes, creditsRes] = await Promise.all([
                axios.get(`${BASE}/movie/${movieId}`, {
                    params: { api_key: API_KEY },
                }),
                axios.get(`${BASE}/movie/${movieId}/credits`, {
                    params: { api_key: API_KEY },
                }),
            ]);

            const director = creditsRes.data.crew.find(
                (p: { job: string; name: string }) => p.job === 'Director'
                )?.name ?? 'Unknown';

            setDetails({ ...movieRes.data, director });
        } catch (e) {
            console.error('Details error:', e);
        } finally {
            setDetailsLoading(false);
        }
    };

    const clearDetails = () => setDetails(null);

    return { movies, loading, error, fetchByGenres, details, detailsLoading, fetchDetails, clearDetails };
}