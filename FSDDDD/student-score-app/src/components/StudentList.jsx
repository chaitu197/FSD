const StudentList = ({ students, onDeleteStudent }) => {
    const getGrade = (marks) => {
        if (marks >= 90) return 'A';
        if (marks >= 80) return 'B';
        if (marks >= 70) return 'C';
        if (marks >= 60) return 'D';
        return 'Fail';
    };

    const getGradeBadgeColor = (grade) => {
        const colors = {
            'A': 'bg-green-500',
            'B': 'bg-blue-500',
            'C': 'bg-yellow-500',
            'D': 'bg-orange-500',
            'Fail': 'bg-red-500'
        };
        return colors[grade] || 'bg-gray-500';
    };

    return (
        <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Student List</h2>

            {students.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                    <p className="text-lg">No students to show</p>
                    <p className="text-sm mt-2">Add your first student to get started</p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b-2 border-gray-200">
                                <th className="text-left py-4 px-4 font-semibold text-gray-700">Name</th>
                                <th className="text-left py-4 px-4 font-semibold text-gray-700">Email</th>
                                <th className="text-center py-4 px-4 font-semibold text-gray-700">Marks</th>
                                <th className="text-center py-4 px-4 font-semibold text-gray-700">Grade</th>
                                <th className="text-center py-4 px-4 font-semibold text-gray-700">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map((student) => {
                                const grade = getGrade(student.marks);
                                return (
                                    <tr
                                        key={student.id}
                                        className="border-b border-gray-100 hover:bg-white/50 transition duration-150"
                                    >
                                        <td className="py-4 px-4 text-gray-800">{student.name}</td>
                                        <td className="py-4 px-4 text-gray-600">{student.email}</td>
                                        <td className="py-4 px-4 text-center font-semibold text-gray-800">
                                            {student.marks}
                                        </td>
                                        <td className="py-4 px-4 text-center">
                                            <span className={`${getGradeBadgeColor(grade)} text-white px-4 py-1 rounded-full text-sm font-semibold`}>
                                                {grade}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 text-center">
                                            <button
                                                onClick={() => onDeleteStudent(student.id)}
                                                className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition"
                                                title="Delete student"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-5 w-5"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default StudentList;
