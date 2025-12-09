const Summary = ({ students }) => {
    const totalStudents = students.length;

    const highestMarks = totalStudents > 0
        ? Math.max(...students.map(s => s.marks))
        : 0;

    const lowestMarks = totalStudents > 0
        ? Math.min(...students.map(s => s.marks))
        : 0;

    const averageMarks = totalStudents > 0
        ? (students.reduce((sum, student) => sum + student.marks, 0) / totalStudents).toFixed(2)
        : 0;

    const stats = [
        { label: 'Total Students', value: totalStudents, icon: '👥' },
        { label: 'Highest Marks', value: highestMarks, icon: '🏆' },
        { label: 'Lowest Marks', value: lowestMarks, icon: '📊' },
        { label: 'Average Marks', value: averageMarks, icon: '📈' }
    ];

    return (
        <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Class Summary</h2>

            <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 hover:shadow-md transition duration-200"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-2xl">{stat.icon}</span>
                            <span className="text-3xl font-bold bg-gradient-to-r from-indigo-900 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                                {stat.value}
                            </span>
                        </div>
                        <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Summary;
