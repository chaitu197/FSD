import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddStudentPage from './pages/AddStudentPage';
import StudentsPage from './pages/StudentsPage';
import FilterPage from './pages/FilterPage';
import SummaryPage from './pages/SummaryPage';
import './index.css';

function App() {
  const [students, setStudents] = useState([]);

  const handleAddStudent = (student) => {
    setStudents(prev => [...prev, student]);
  };

  const handleDeleteStudent = (id) => {
    setStudents(prev => prev.filter(student => student.id !== id));
  };

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-700 via-fuchsia-600 to-pink-500">
        <Navbar />

        <div className="px-8 pb-12">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/add-student"
              element={<AddStudentPage onAddStudent={handleAddStudent} />}
            />
            <Route
              path="/students"
              element={
                <StudentsPage
                  students={students}
                  onDeleteStudent={handleDeleteStudent}
                />
              }
            />
            <Route
              path="/filter"
              element={
                <FilterPage
                  students={students}
                  onDeleteStudent={handleDeleteStudent}
                />
              }
            />
            <Route
              path="/summary"
              element={<SummaryPage students={students} />}
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
