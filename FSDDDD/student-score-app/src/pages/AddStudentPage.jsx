import { useNavigate } from 'react-router-dom';
import AddStudent from '../components/AddStudent';

const AddStudentPage = ({ onAddStudent }) => {
    const navigate = useNavigate();

    const handleAddStudent = (student) => {
        onAddStudent(student);
        // Show success and redirect to student list
        setTimeout(() => {
            navigate('/students');
        }, 500);
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6">
                <h2 className="text-3xl font-bold text-white mb-2">Add New Student</h2>
                <p className="text-white/80">Enter student details and marks to add them to the system</p>
            </div>
            <AddStudent onAddStudent={handleAddStudent} />
        </div>
    );
};

export default AddStudentPage;
