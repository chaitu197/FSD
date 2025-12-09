function Summary({ students, calculateGrade }) {
    // Calculate statistics
    const totalStudents = students.length;

    const averageMarks = totalStudents > 0
        ? (students.reduce((sum, student) => sum + student.marks, 0) / totalStudents).toFixed(1)
        : 0;

    const highestMarks = totalStudents > 0
        ? Math.max(...students.map(s => s.marks))
        : 0;

    const lowestMarks = totalStudents > 0
        ? Math.min(...students.map(s => s.marks))
        : 0;

    // Grade distribution
    const gradeDistribution = students.reduce((acc, student) => {
        const grade = calculateGrade(student.marks);
        acc[grade] = (acc[grade] || 0) + 1;
        return acc;
    }, {});

    return (
        <div>
            <div className="summary-grid">
                <div className="summary-card">
                    <div className="summary-label">Total Students</div>
                    <div className="summary-value summary-accent">{totalStudents}</div>
                    <p className="text-small text-muted mt-2">
                        Academic records documented
                    </p>
                </div>

                <div className="summary-card">
                    <div className="summary-label">Average Score</div>
                    <div className="summary-value">{averageMarks}</div>
                    <p className="text-small text-muted mt-2">
                        Mean performance
                    </p>
                </div>

                <div className="summary-card">
                    <div className="summary-label">Range</div>
                    <div className="summary-value" style={{ fontSize: 'var(--text-2xl)' }}>
                        <span className="text-mono">{lowestMarks}</span>
                        <span className="text-muted" style={{ fontSize: 'var(--text-lg)', margin: '0 0.5rem' }}>—</span>
                        <span className="text-mono">{highestMarks}</span>
                    </div>
                    <p className="text-small text-muted mt-2">
                        Score distribution
                    </p>
                </div>
            </div>

            {totalStudents > 0 && (
                <div className="panel">
                    <h4 className="mb-4">Grade Distribution</h4>
                    <div className="grid grid-3">
                        {['A', 'B', 'C', 'D', 'F'].map(grade => (
                            <div key={grade} style={{
                                padding: 'var(--space-3)',
                                border: '1px solid var(--color-rule)',
                                backgroundColor: gradeDistribution[grade] ? 'var(--color-parchment)' : 'transparent'
                            }}>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'baseline',
                                    gap: 'var(--space-2)',
                                    marginBottom: 'var(--space-1)'
                                }}>
                                    <span className={`grade grade-${grade.toLowerCase()}`} style={{ fontSize: 'var(--text-2xl)' }}>
                                        {grade}
                                    </span>
                                    <span className="text-mono" style={{ fontSize: 'var(--text-xl)', fontWeight: 600 }}>
                                        {gradeDistribution[grade] || 0}
                                    </span>
                                </div>
                                <div className="text-small text-muted">
                                    {totalStudents > 0
                                        ? `${((gradeDistribution[grade] || 0) / totalStudents * 100).toFixed(0)}%`
                                        : '0%'
                                    }
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Summary;
