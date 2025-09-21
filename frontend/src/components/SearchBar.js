import React, { useState } from 'react';

const SearchBar = ({ onSearch, onViewChange, currentView }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(searchTerm);
    };

    const handleClear = () => {
        setSearchTerm('');
        onSearch('');
    };

    return (
        <div className="search-bar">
            <form onSubmit={handleSubmit} className="search-form">
                <input
                    type="text"
                    placeholder="Search notes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
                <button type="submit" className="search-btn">Search</button>
                {searchTerm && (
                    <button type="button" onClick={handleClear} className="clear-btn">
                        Clear
                    </button>
                )}
            </form>

            <div className="view-filters">
                <button
                    onClick={() => onViewChange('all')}
                    className={currentView === 'all' ? 'active' : ''}
                >
                    All Notes
                </button>
                <button
                    onClick={() => onViewChange('pinned')}
                    className={currentView === 'pinned' ? 'active' : ''}
                >
                    Pinned
                </button>
                <button
                    onClick={() => onViewChange('archived')}
                    className={currentView === 'archived' ? 'active' : ''}
                >
                    Archived
                </button>
            </div>
        </div>
    );
};

export default SearchBar;