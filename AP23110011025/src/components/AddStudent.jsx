import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddStudent({ onAddStudent }) {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        subject: '',
        marks: ''
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Student name is required';
        }

        if (!formData.subject.trim()) {
            newErrors.subject = 'Subject is required';
        }

        if (!formData.marks) {
            newErrors.marks = 'Marks are required';
        } else if (formData.marks < 0 || formData.marks > 100) {
            newErrors.marks = 'Marks must be between 0 and 100';
        }

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        onAddStudent(formData);
        setFormData({ name: '', subject: '', marks: '' });
        setErrors({});

        // Navigate to students page after successful submission
        setTimeout(() => {
            navigate('/students');
        }, 300);
    };

    return (
        <div className="panel fade-in" style={{ maxWidth: '720px', margin: '0 auto' }}>
            <div className="panel-header">
                <h2 className="panel-title">Add New Student</h2>
                <p className="text-muted text-small">
                    Document a new academic record with precision
                </p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name" className="form-label">
                        Student Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        className="form-input"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Eleanor Hartwell"
                    />
                    {errors.name && (
                        <p className="text-small text-accent mt-1">{errors.name}</p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="subject" className="form-label">
                        Subject
                    </label>
                    <select
                        id="subject"
                        name="subject"
                        className="form-select"
                        value={formData.subject}
                        onChange={handleChange}
                    >
                        <option value="">Select a subject</option>
                        <option value="Mathematics">Mathematics</option>
                        <option value="Physics">Physics</option>
                        <option value="Chemistry">Chemistry</option>
                        <option value="Biology">Biology</option>
                        <option value="Literature">Literature</option>
                        <option value="History">History</option>
                        <option value="Geography">Geography</option>
                        <option value="Economics">Economics</option>
                        <option value="Computer Science">Computer Science</option>
                        <option value="Philosophy">Philosophy</option>
                    </select>
                    {errors.subject && (
                        <p className="text-small text-accent mt-1">{errors.subject}</p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="marks" className="form-label">
                        Marks (0-100)
                    </label>
                    <input
                        type="number"
                        id="marks"
                        name="marks"
                        className="form-input"
                        value={formData.marks}
                        onChange={handleChange}
                        min="0"
                        max="100"
                        placeholder="85"
                    />
                    {errors.marks && (
                        <p className="text-small text-accent mt-1">{errors.marks}</p>
                    )}
                </div>

                <div className="form-group" style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-6)' }}>
                    <button type="submit" className="btn btn-primary">
                        Add Student
                    </button>
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => navigate('/students')}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddStudent;
