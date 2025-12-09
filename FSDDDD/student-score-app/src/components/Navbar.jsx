import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'Home', icon: '🏠' },
        { path: '/add-student', label: 'Add Student', icon: '➕' },
        { path: '/students', label: 'All Students', icon: '📋' },
        { path: '/filter', label: 'Filter', icon: '🔍' },
        { path: '/summary', label: 'Summary', icon: '📊' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="bg-white/20 backdrop-blur-lg border-b border-white/30 mb-8">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center space-x-3">
                        <div className="text-3xl">🎓</div>
                        <h1 className="text-2xl font-bold text-white">Student Score Manager</h1>
                    </div>

                    <div className="flex space-x-2">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`px-6 py-3 rounded-xl font-medium transition duration-200 flex items-center space-x-2 ${isActive(item.path)
                                        ? 'bg-white text-purple-700 shadow-lg'
                                        : 'text-white hover:bg-white/20'
                                    }`}
                            >
                                <span>{item.icon}</span>
                                <span>{item.label}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
