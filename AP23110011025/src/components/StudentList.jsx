function StudentList({ students, calculateGrade, onDelete }) {
    if (students.length === 0) {
        return (
            <div className="panel">
                <p className="empty-state">
                    No students found. Begin by adding academic records.
                </p>
            </div>
        );
    }

    return (
        <div className="table-container">
            <table className="table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Student Name</th>
                        <th>Subject</th>
                        <th>Marks</th>
                        <th>Grade</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student) => {
                        const grade = calculateGrade(student.marks);
                        return (
                            <tr key={student.id}>
                                <td className="table-data">
                                    {String(student.id).padStart(3, '0')}
                                </td>
                                <td style={{ fontWeight: 500 }}>
                                    {student.name}
                                </td>
                                <td className="text-muted">
                                    {student.subject}
                                </td>
                                <td className="table-data">
                                    {student.marks}
                                </td>
                                <td>
                                    <span className={`grade grade-${grade.toLowerCase()}`}>
                                        {grade}
                                    </span>
                                </td>
                                <td>
                                    <button
                                        onClick={() => onDelete(student.id)}
                                        className="btn-secondary"
                                        style={{
                                            padding: 'var(--space-1) var(--space-2)',
                                            fontSize: 'var(--text-xs)',
                                            border: '1px solid var(--color-rule)'
                                        }}
                                    >
                                        Remove
                                    </button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

export default StudentList;
