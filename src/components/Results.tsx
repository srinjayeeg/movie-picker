import type { Movie } from '../types';
import MovieCard from './Moviecard';
import MovieModal from './MovieModal';
import { GENRES } from './Genrepicker';
import { useMovies } from '../hooks/moviesuse';

interface Props {
    movies: Movie[];
    selectedGenreIds: number[];
    onBack: () => void;
}

export default function ResultsList({ movies, selectedGenreIds, onBack }: Props) {
    const { details, detailsLoading, fetchDetails, clearDetails } = useMovies();

    const sorted = [...movies]
        .map(m => ({
            ...m,
            matchCount: m.genre_ids.filter(id => selectedGenreIds.includes(id)).length,
        }))
        .filter(m => m.matchCount > 0)
        .sort((a, b) => b.matchCount - a.matchCount);

    const groups = sorted.reduce<Record<number, typeof sorted>>((acc, m) => {
        acc[m.matchCount] = acc[m.matchCount] ?? [];
        acc[m.matchCount].push(m);
        return acc;
    }, {});

    const getGenreName = (id: number) => GENRES.find(g => g.id === id)?.name ?? '';

    return (
        <div>
            <div className="back-row">
                <button className="cta-btn ghost" onClick={onBack}>← Back</button>
            </div>

        <div className="selected-pills">
            {selectedGenreIds.map(id => (
                <span key={id} className="sel-pill">{getGenreName(id)}</span>
            ))}
        </div>

        <div className="results-list">
            {Object.entries(groups)
                .sort(([a], [b]) => Number(b) - Number(a))
                .map(([count, group]) => (
                    <div key={count}>
                        <p className="section-label">
                            {count} of {selectedGenreIds.length} genres match
                        </p>
                        {group.map((movie) => (
                            <MovieCard
                                key={movie.id}
                                movie={movie}
                                rank={sorted.indexOf(movie) + 1}
                                selectedGenreIds={selectedGenreIds}
                                totalSelected={selectedGenreIds.length}
                                onClick={() => fetchDetails(movie.id)}
                            />
                        ))}
                    </div>
                ))}
            </div>

            {(detailsLoading || details) && (
                <MovieModal
                    details={details}
                    loading={detailsLoading}
                    onClose={clearDetails}
                />
            )}
        </div>
    );
}