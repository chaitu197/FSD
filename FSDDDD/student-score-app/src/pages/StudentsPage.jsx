import StudentList from '../components/StudentList';

const StudentsPage = ({ students, onDeleteStudent }) => {
    return (
        <div className="max-w-6xl mx-auto">
            <div className="mb-6">
                <h2 className="text-3xl font-bold text-white mb-2">All Students</h2>
                <p className="text-white/80">Complete list of all students in the system</p>
            </div>

            <StudentList
                students={students}
                onDeleteStudent={onDeleteStudent}
            />
        </div>
    );
};

export default StudentsPage;
