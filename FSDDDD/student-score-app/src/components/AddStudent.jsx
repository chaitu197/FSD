import { useState } from 'react';

const AddStudent = ({ onAddStudent }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        marks: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.marks) {
            alert('Please fill all fields');
            return;
        }

        const marks = parseInt(formData.marks);
        if (marks < 0 || marks > 100) {
            alert('Marks must be between 0 and 100');
            return;
        }

        onAddStudent({
            id: Date.now(),
            name: formData.name,
            email: formData.email,
            marks: marks
        });

        setFormData({ name: '', email: '', marks: '' });
    };

    return (
        <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Add Student</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Name
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                        placeholder="Enter student name"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                    </label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                        placeholder="Enter email address"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Marks (0-100)
                    </label>
                    <input
                        type="number"
                        name="marks"
                        value={formData.marks}
                        onChange={handleChange}
                        min="0"
                        max="100"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                        placeholder="Enter marks"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-indigo-900 via-purple-600 to-pink-500 text-white font-semibold py-3 px-6 rounded-xl hover:shadow-lg transform hover:scale-[1.02] transition duration-200"
                >
                    Add Student
                </button>
            </form>
        </div>
    );
};

export default AddStudent;
