import type { Genre } from '../types';

const GENRES: Genre[] = [
    { id: 28, name: 'Action'},
    { id: 12, name: 'Adventure'},
    { id: 16, name: 'Animation'},
    { id: 35, name: 'Comedy'},
    { id: 80, name: 'Crime'},
    { id: 99, name: 'Documentary'},
    { id: 18, name: 'Drama'},
    { id: 10751, name: 'Family'},
    { id: 36, name: 'History'},
    { id: 27, name: 'Horror'},
    { id: 10402, name: 'Music'},
    { id: 9648, name: 'Mystery'},
    { id: 10749, name: 'Romance'},
    { id: 878, name: 'Science Fiction'},
    { id: 10770, name: 'TV Movie'},
];

interface Props {
    selected: Set<number>;
    onChange: (id: number) => void;
    onSubmit: () => void;
    onClear: () => void;
}

export default function Genrepicker ({ selected, onChange, onSubmit, onClear }: Props) {
    return (
        <div>
            <p>Pick up to 5 genres:</p>
            <p>{selected.size}/5 selected</p>

            <div className = "genre-grid">
                {GENRES.map(g => (
                    <button
                        key={g.id}
                        className={'genre-btn ' + (selected.has(g.id) ? 'selected' : '')}
                        onClick={() => onChange(g.id)}
                        disabled={!selected.has(g.id) && selected.size >= 5}
                    >
                        {g.name}
                    </button>
                ))}
            </div>
            
            <div className="btn-row">
                <button className="cta-btn" id="go-btn" onClick={onSubmit} disabled={selected.size === 0}>
                    Show recommendations
                </button>
            {selected.size > 0 && (
                <button className="cta-btn ghost" onClick={onClear}>Clear all</button>
            )}
            </div>
        </div>
    );
}

export { GENRES };