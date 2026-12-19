import React from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, BookOpenCheck, BookmarkPlus, Compass, X } from 'lucide-react';

export default function Navbar({
  searchQuery,
  onSearchChange,
  readCount,
  toReadCount,
  onOpenAddModal,
  onNavigate,
  scrolled
}) {
  return (
    <header className={`navbar-wrap ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <nav className="navbar" aria-label="Primary navigation">
          <button
            type="button"
            className="brand-mark"
            onClick={() => onNavigate('top')}
            aria-label="bookheart home"
          >
            bookheart<span className="brand-dot">.</span>
          </button>

          <div className="nav-search" role="search">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search a book, author, or genre..."
              aria-label="Search library"
            />
            {searchQuery && (
              <button
                type="button"
                className="nav-search-clear"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
              >
                <X size={13} />
              </button>
            )}
            <Search size={16} className="nav-search-icon" aria-hidden="true" />
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-icon-btn nav-icon-btn--primary"
              onClick={() => onOpenAddModal('to-read')}
              title="Add new book to library"
            >
              <Plus size={16} strokeWidth={2.2} />
              <span className="nav-btn-label">Add Book</span>
            </button>

            <button
              type="button"
              className="nav-icon-btn"
              onClick={() => onNavigate('read-shelf')}
              title="Already Read Books"
              aria-label={`Already Read Books (${readCount})`}
            >
              <BookOpenCheck size={18} strokeWidth={1.8} />
              <span className="nav-badge">{readCount}</span>
            </button>

            <button
              type="button"
              className="nav-icon-btn"
              onClick={() => onNavigate('to-read-shelf')}
              title="Future Reading List"
              aria-label={`Future Reading List (${toReadCount})`}
            >
              <BookmarkPlus size={18} strokeWidth={1.8} />
              <span className="nav-badge">{toReadCount}</span>
            </button>

            <button
              type="button"
              className="nav-icon-btn"
              onClick={() => onNavigate('404-preview')}
              title="Preview 404 Page"
              aria-label="Preview 404 Page"
            >
              <Compass size={18} strokeWidth={1.8} />
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
