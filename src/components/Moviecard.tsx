import type { Movie } from '../types';
import { GENRES } from './Genrepicker';

interface Props {
    movie: Movie;
    rank: number;
    selectedGenreIds: number[];
    totalSelected: number;
    onClick: () => void;
}

export default function MovieCard({ movie, rank, selectedGenreIds, totalSelected, onClick }: Props) {
    const matchCount = movie.genre_ids.filter(id => selectedGenreIds.includes(id)).length;
    const barWidth = Math.round((matchCount / totalSelected) * 100);

    const posterUrl = movie.poster_path
        ? `https://image.tmdb.org/t/p/w92${movie.poster_path}`
        : null;

    const getGenreName = (id: number) =>
        GENRES.find(g => g.id === id)?.name ?? String(id);

    return (
        <div className={`movie-card ${rank === 1 ? 'top' : ''}`} onClick={onClick}>
            <div className="movie-poster">
                {posterUrl ? (
                    <img src={posterUrl} alt={movie.title} />
                ) : (
                    <div className="poster-fallback">🎬</div>
                )}
            </div>

        <div className="movie-info">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                <div className={`movie-rank ${rank === 1 ? 'gold' : ''}`}>
                    {rank === 1 ? '★' : rank}
                </div>
                <p className="movie-title">
                    {movie.title} <span>{movie.release_date?.slice(0, 4)}</span>
                </p>
            </div>
            <p className="movie-overview">{movie.overview}</p>
            <div className="genres-row">
                {movie.genre_ids.map(id => (
                    <span
                        key={id}
                        className={`badge ${selectedGenreIds.includes(id) ? 'badge-match' : 'badge-other'}`}
                    >
                        {getGenreName(id)}
                    </span>
                ))}
            </div>
            <div className="match-bar-wrap">
                <div className="match-bar" style={{ width: `${barWidth}%` }} />
            </div>
        </div>
    </div>
    );
}