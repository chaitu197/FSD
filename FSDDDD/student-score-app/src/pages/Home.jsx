import { Link } from 'react-router-dom';

const Home = () => {
    const features = [
        {
            path: '/add-student',
            icon: '➕',
            title: 'Add Students',
            description: 'Add new students with their scores'
        },
        {
            path: '/filter',
            icon: '📋',
            title: 'View & Filter',
            description: 'Search and filter student records'
        },
        {
            path: '/summary',
            icon: '📊',
            title: 'View Statistics',
            description: 'Track class performance metrics'
        },
        {
            path: '/students',
            icon: '🎯',
            title: 'All Students',
            description: 'View complete student list'
        }
    ];

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-12 border border-gray-200 text-center">
                <div className="text-6xl mb-6">🎓</div>
                <h1 className="text-4xl font-bold text-gray-800 mb-4">
                    Welcome to Student Score Management
                </h1>
                <p className="text-lg text-gray-600 mb-8">
                    Track and manage student performance with ease
                </p>

                <div className="grid md:grid-cols-2 gap-6 mt-12">
                    {features.map((feature) => (
                        <Link
                            key={feature.path}
                            to={feature.path}
                            className="bg-gradient-to-br from-indigo-900 via-purple-600 to-pink-500 rounded-2xl p-8 text-white hover:scale-105 transform transition duration-200 hover:shadow-2xl cursor-pointer"
                        >
                            <div className="text-4xl mb-4">{feature.icon}</div>
                            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                            <p className="text-white/90">{feature.description}</p>
                        </Link>
                    ))}
                </div>

                <div className="mt-12 p-6 bg-gradient-to-r from-indigo-900 via-purple-600 to-pink-500 rounded-2xl text-white">
                    <h3 className="text-xl font-bold mb-3">📚 Grade System</h3>
                    <div className="flex justify-center gap-4 text-sm">
                        <span>A (90-100)</span>
                        <span>•</span>
                        <span>B (80-89)</span>
                        <span>•</span>
                        <span>C (70-79)</span>
                        <span>•</span>
                        <span>D (60-69)</span>
                        <span>•</span>
                        <span>Fail (&lt;60)</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
