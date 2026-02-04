import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-8">
            <h1 className="text-6xl font-extrabold mb-12 bg-gradient-to-br from-white via-blue-100 to-purple-200 bg-clip-text text-transparent drop-shadow-lg text-center">
                Dashboard Hub
            </h1>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full">
                {/* Calculator Card */}
                <Link to="/calculator" className="group">
                    <div className="glass-panel p-8 rounded-3xl hover:bg-white/10 transition-all duration-500 hover:shadow-blue-500/20 hover:-translate-y-2 h-full flex flex-col items-center text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-blue-500/10 blur-3xl group-hover:bg-blue-500/20 transition-colors"></div>
                        <div className="text-7xl mb-6 relative z-10 transform group-hover:scale-110 transition-transform duration-500">🧮</div>
                        <h2 className="text-3xl font-bold mb-4 text-white relative z-10">Calculator</h2>
                        <p className="text-blue-100/70 relative z-10">Advanced mathematical operations with history tracking and instant results.</p>
                    </div>
                </Link>

                {/* Weather Card */}
                <Link to="/weather" className="group">
                    <div className="glass-panel p-8 rounded-3xl hover:bg-white/10 transition-all duration-500 hover:shadow-yellow-500/20 hover:-translate-y-2 h-full flex flex-col items-center text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-yellow-500/10 blur-3xl group-hover:bg-yellow-500/20 transition-colors"></div>
                        <div className="text-7xl mb-6 relative z-10 transform group-hover:scale-110 transition-transform duration-500">🌤️</div>
                        <h2 className="text-3xl font-bold mb-4 text-white relative z-10">Weather</h2>
                        <p className="text-blue-100/70 relative z-10">Real-time forecasts, smart advisories, and detailed atmospheric data.</p>
                    </div>
                </Link>

                {/* Student Portal Card */}
                <Link to="/students" className="group md:col-span-2 lg:col-span-1">
                    <div className="glass-panel p-8 rounded-3xl hover:bg-white/10 transition-all duration-500 hover:shadow-green-500/20 hover:-translate-y-2 h-full flex flex-col items-center text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-green-500/10 blur-3xl group-hover:bg-green-500/20 transition-colors"></div>
                        <div className="text-7xl mb-6 relative z-10 transform group-hover:scale-110 transition-transform duration-500">🎓</div>
                        <h2 className="text-3xl font-bold mb-4 text-white relative z-10">Student Portal</h2>
                        <p className="text-blue-100/70 relative z-10">Register new students, view class lists, and access the administration panel.</p>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default Home;
