function FilterPanel({ filterGrade, setFilterGrade, searchQuery, setSearchQuery }) {
    const grades = ['All', 'A', 'B', 'C', 'D', 'F'];

    return (
        <div className="filter-panel">
            <div className="filter-group">
                <span className="filter-label">Filter by Grade:</span>
                <div className="filter-buttons">
                    {grades.map(grade => (
                        <button
                            key={grade}
                            className={`filter-btn ${filterGrade === grade ? 'active' : ''}`}
                            onClick={() => setFilterGrade(grade)}
                        >
                            {grade}
                        </button>
                    ))}
                </div>

                <input
                    type="text"
                    className="search-input"
                    placeholder="Search by name or subject..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
        </div>
    );
}

export default FilterPanel;
