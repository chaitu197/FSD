import { useState } from 'react';

const Filter = ({ onFilterChange }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [gradeFilter, setGradeFilter] = useState('All');

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchTerm(value);
        onFilterChange({ search: value, grade: gradeFilter });
    };

    const handleGradeChange = (e) => {
        const value = e.target.value;
        setGradeFilter(value);
        onFilterChange({ search: searchTerm, grade: value });
    };

    return (
        <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Filter Students</h2>
            <div className="space-y-5">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Search by name or email
                    </label>
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={handleSearchChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                        placeholder="Search by name or email"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Grade
                    </label>
                    <select
                        value={gradeFilter}
                        onChange={handleGradeChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 transition bg-white"
                    >
                        <option value="All">All Grades</option>
                        <option value="A">A (90-100)</option>
                        <option value="B">B (80-89)</option>
                        <option value="C">C (70-79)</option>
                        <option value="D">D (60-69)</option>
                        <option value="Fail">Fail (&lt;60)</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default Filter;
