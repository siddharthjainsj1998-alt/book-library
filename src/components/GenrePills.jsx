import React, { useRef } from 'react';
import { ChevronRight } from 'lucide-react';

export default function GenrePills({ genres, selectedGenre, onSelectGenre }) {
  const stripRef = useRef(null);

  const scrollRight = () => {
    if (stripRef.current) {
      stripRef.current.scrollBy({ left: 220, behavior: 'smooth' });
    }
  };

  return (
    <div className="genre-strip-wrap" aria-label="Filter books by genre">
      <div className="genre-strip" ref={stripRef}>
        {genres.map((genre) => (
          <button
            key={genre}
            type="button"
            className={`genre-pill ${selectedGenre === genre ? 'active' : ''}`}
            onClick={() => onSelectGenre(genre)}
          >
            {genre}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="carousel-arrow"
        onClick={scrollRight}
        aria-label="Scroll genres right"
      >
        <ChevronRight size={17} />
      </button>
    </div>
  );
}
