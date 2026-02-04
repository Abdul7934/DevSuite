import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();

    return (
        <nav className="glass-panel sticky top-0 z-50 mb-8 border-b-0 border-white/5 bg-black/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center">
                        <Link to="/" className="text-3xl font-bold bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent hover:scale-105 transition-transform">
                            DevSuite
                        </Link>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-center space-x-6">
                            {[
                                { path: '/', label: 'Home' },
                                { path: '/calculator', label: 'Calculator' },
                                { path: '/weather', label: 'Weather' },
                                { path: '/students', label: 'Students' }
                            ].map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path))
                                            ? 'bg-white/20 text-white shadow-lg shadow-purple-500/20'
                                            : 'text-gray-300 hover:text-white hover:bg-white/10'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
