import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Calculator from './components/Calculator';
import Weather from './components/Weather';
import RegistrationForm from './components/students/RegistrationForm';
import AdminLogin from './components/students/AdminLogin';
import AdminDashboard from './components/students/AdminDashboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white font-sans selection:bg-blue-500 selection:text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/students" element={<RegistrationForm />} />
          <Route path="/students/admin" element={<AdminLogin />} />
          <Route path="/students/dashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
