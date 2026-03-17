import type { MovieDetails } from '../hooks/moviesuse';

interface Props {
    details: MovieDetails | null;
    loading: boolean;
    onClose: () => void;
}

export default function MovieModal({ details, loading, onClose }: Props) {
    const posterUrl = details?.poster_path
        ? `https://image.tmdb.org/t/p/w300${details.poster_path}`
        : null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-card" onClick={e => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>✕</button>

                {loading && <p className="status-msg">Loading...</p>}

                {!loading && details && (
                    <>
                        <div className="modal-top">
                            <div className="modal-poster">
                                {posterUrl
                                    ? <img src={posterUrl} alt={details.title} />
                                    : <div className="poster-fallback">🎬</div>
                                }
                            </div>
                            <div className="modal-meta">
                                <h2 className="modal-title">{details.title}</h2>
                                <div className="modal-rating">
                                    <span className="star">★</span>
                                    <span>{details.vote_average.toFixed(1)}</span>
                                    <span className="rating-max">/10</span>
                                </div>
                                <div className="modal-details-grid">
                                    <span className="detail-label">Director</span>
                                    <span className="detail-value">{details.director}</span>
                                    <span className="detail-label">Released</span>
                                    <span className="detail-value">{details.release_date}</span>
                                    <span className="detail-label">Genres</span>
                                    <span className="detail-value">
                                        {details.genres.map(g => g.name).join(', ')}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <p className="modal-overview">{details.overview}</p>
                    </>
                )}
            </div>
        </div>
    );
}