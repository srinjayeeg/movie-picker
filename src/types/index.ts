export interface Genre {
    id: number;
    name: string;
    icon: string;
}

export interface Movie {
    id: number;
    title: string;
    release_date: string;
    overview: string;
    poster_path: string | null;
    genre_ids: number[];
    vote_average: number;
    matchCount?: number;
}