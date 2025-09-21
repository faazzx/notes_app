import React from 'react';

const TagFilter = ({ tags, selectedTag, onTagSelect }) => {
    if (tags.length === 0) return null;

    return (
        <div className="tag-filter">
            <h4>Filter by Tags:</h4>
            <div className="tags-container">
                <button
                    onClick={() => onTagSelect('')}
                    className={!selectedTag ? 'tag active' : 'tag'}
                >
                    All Tags
                </button>
                {tags.map(tag => (
                    <button
                        key={tag}
                        onClick={() => onTagSelect(tag)}
                        className={selectedTag === tag ? 'tag active' : 'tag'}
                    >
                        {tag}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default TagFilter;