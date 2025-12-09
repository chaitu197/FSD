import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Navigation from './components/Navigation';
import AddStudent from './components/AddStudent';
import StudentList from './components/StudentList';
import FilterPanel from './components/FilterPanel';
import Summary from './components/Summary';

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Eleanor Hartwell', subject: 'Mathematics', marks: 92 },
    { id: 2, name: 'Theodore Ashford', subject: 'Physics', marks: 78 },
    { id: 3, name: 'Margot Sinclair', subject: 'Chemistry', marks: 85 },
    { id: 4, name: 'Sebastian Vale', subject: 'Literature', marks: 88 },
    { id: 5, name: 'Vivienne Cross', subject: 'History', marks: 95 },
  ]);

  const [filterGrade, setFilterGrade] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Calculate grade based on marks
  const calculateGrade = (marks) => {
    if (marks >= 90) return 'A';
    if (marks >= 80) return 'B';
    if (marks >= 70) return 'C';
    if (marks >= 60) return 'D';
    return 'F';
  };

  // Add new student
  const addStudent = (student) => {
    const newStudent = {
      ...student,
      id: students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1,
      marks: parseInt(student.marks)
    };
    setStudents([...students, newStudent]);
  };

  // Delete student
  const deleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  // Filter and search students
  const getFilteredStudents = () => {
    return students.filter(student => {
      const grade = calculateGrade(student.marks);
      const matchesGrade = filterGrade === 'All' || grade === filterGrade;
      const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.subject.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesGrade && matchesSearch;
    });
  };

  return (
    <Router>
      <div className="app">
        <Navigation />

        <Routes>
          <Route path="/" element={
            <main className="container section">
              <div className="fade-in">
                <h1>Academic Atelier</h1>
                <p className="text-lg text-muted" style={{ maxWidth: '720px' }}>
                  A refined space for managing student performance — where academic achievement
                  is treated as crafted work, documented with precision and care.
                </p>

                <hr className="divider" />

                <Summary students={students} calculateGrade={calculateGrade} />

                <div className="mt-6">
                  <h3>Recent Students</h3>
                  <StudentList
                    students={students.slice(-5)}
                    calculateGrade={calculateGrade}
                    onDelete={deleteStudent}
                  />
                </div>
              </div>
            </main>
          } />

          <Route path="/add-student" element={
            <main className="container section">
              <AddStudent onAddStudent={addStudent} />
            </main>
          } />

          <Route path="/students" element={
            <main className="container section">
              <div className="fade-in">
                <h1>Student Registry</h1>
                <p className="text-muted mb-6">Complete academic records</p>

                <FilterPanel
                  filterGrade={filterGrade}
                  setFilterGrade={setFilterGrade}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                />

                <StudentList
                  students={getFilteredStudents()}
                  calculateGrade={calculateGrade}
                  onDelete={deleteStudent}
                />
              </div>
            </main>
          } />

          <Route path="/summary" element={
            <main className="container section">
              <div className="fade-in">
                <h1>Performance Summary</h1>
                <p className="text-muted mb-6">Academic metrics and insights</p>

                <Summary students={students} calculateGrade={calculateGrade} />

                <hr className="divider" />

                <h3>Grade Distribution</h3>
                <StudentList
                  students={students}
                  calculateGrade={calculateGrade}
                  onDelete={deleteStudent}
                />
              </div>
            </main>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
