import { NavLink } from 'react-router-dom';

function Navigation() {
    return (
        <nav className="nav">
            <div className="nav-container">
                <NavLink to="/" className="nav-brand">
                    Academic Atelier
                </NavLink>

                <ul className="nav-links">
                    <li>
                        <NavLink
                            to="/"
                            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                            end
                        >
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/add-student"
                            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                        >
                            Add Student
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/students"
                            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                        >
                            Registry
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/summary"
                            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                        >
                            Summary
                        </NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    );
}

export default Navigation;
