import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Filter from '../components/Filter';
import StudentList from '../components/StudentList';

const FilterPage = ({ students, onDeleteStudent }) => {
    const [filters, setFilters] = useState({ search: '', grade: 'All' });
    const navigate = useNavigate();

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
    };

    const getGrade = (marks) => {
        if (marks >= 90) return 'A';
        if (marks >= 80) return 'B';
        if (marks >= 70) return 'C';
        if (marks >= 60) return 'D';
        return 'Fail';
    };

    const filteredStudents = students.filter(student => {
        const matchesSearch =
            student.name.toLowerCase().includes(filters.search.toLowerCase()) ||
            student.email.toLowerCase().includes(filters.search.toLowerCase());

        const matchesGrade =
            filters.grade === 'All' ||
            getGrade(student.marks) === filters.grade;

        return matchesSearch && matchesGrade;
    });

    return (
        <div className="max-w-6xl mx-auto">
            <div className="mb-6">
                <h2 className="text-3xl font-bold text-white mb-2">Filter & Search Students</h2>
                <p className="text-white/80">Search by name/email or filter by grade to find students</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                    <Filter onFilterChange={handleFilterChange} />

                    <div className="mt-6 bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-6 border border-gray-200">
                        <h3 className="text-lg font-bold text-gray-800 mb-3">Filter Results</h3>
                        <div className="space-y-2 text-sm text-gray-600">
                            <p>🔍 Search: <span className="font-semibold">{filters.search || 'All'}</span></p>
                            <p>🎯 Grade: <span className="font-semibold">{filters.grade}</span></p>
                            <p>📊 Found: <span className="font-semibold text-purple-600">{filteredStudents.length} student(s)</span></p>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-2">
                    <StudentList
                        students={filteredStudents}
                        onDeleteStudent={onDeleteStudent}
                    />
                </div>
            </div>
        </div>
    );
};

export default FilterPage;
