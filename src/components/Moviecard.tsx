import type { Movie } from '../types';
import { GENRES } from './Genrepicker';

interface Props {
    movie: Movie;
    rank: number;
    selectedGenreIds: number[];
    totalSelected: number;
}

export default function MovieCard({ movie, rank, selectedGenreIds, totalSelected }: Props) {
    const matchCount = movie.genre_ids.filter(id => selectedGenreIds.includes(id)).length;
    const barWidth = Math.round((matchCount / totalSelected) * 100);

    const getGenreName = (id: number) =>
        GENRES.find(g => g.id === id)?.name ?? String(id);

    return (
    <div className={`movie-card ${rank === 1 ? 'top' : ''}`}>
        <div className={`movie-rank ${rank === 1 ? 'gold' : ''}`}>
        {rank === 1 ? '★' : rank}
        </div>
        <div className="movie-info">
            <p className="movie-title">
                {movie.title} <span>{movie.release_date?.slice(0, 4)}</span>
            </p>
            <p className="movie-overview">{movie.overview}</p>
        <div className="genres-row">
            {movie.genre_ids.map(id => (
                <span key={id} className={`badge ${selectedGenreIds.includes(id) ? 'badge-match' : 'badge-other'}`}>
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