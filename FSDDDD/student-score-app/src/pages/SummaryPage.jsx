import Summary from '../components/Summary';

const SummaryPage = ({ students }) => {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-6">
                <h2 className="text-3xl font-bold text-white mb-2">Class Summary</h2>
                <p className="text-white/80">Overview of class performance and statistics</p>
            </div>
            <Summary students={students} />

            {students.length > 0 && (
                <div className="mt-8 bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 border border-gray-200">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Grade Distribution</h3>
                    <div className="grid grid-cols-5 gap-4">
                        {['A', 'B', 'C', 'D', 'Fail'].map(grade => {
                            const count = students.filter(s => {
                                const marks = s.marks;
                                if (grade === 'A') return marks >= 90;
                                if (grade === 'B') return marks >= 80 && marks < 90;
                                if (grade === 'C') return marks >= 70 && marks < 80;
                                if (grade === 'D') return marks >= 60 && marks < 70;
                                return marks < 60;
                            }).length;

                            const colors = {
                                'A': 'bg-green-500',
                                'B': 'bg-blue-500',
                                'C': 'bg-yellow-500',
                                'D': 'bg-orange-500',
                                'Fail': 'bg-red-500'
                            };

                            return (
                                <div key={grade} className="text-center">
                                    <div className={`${colors[grade]} text-white rounded-2xl p-6 mb-2`}>
                                        <div className="text-3xl font-bold">{count}</div>
                                    </div>
                                    <div className="text-sm font-medium text-gray-700">Grade {grade}</div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SummaryPage;
