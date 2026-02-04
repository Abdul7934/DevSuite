import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const RegistrationForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        dob: '',
        age: '',
        classGrade: '',
        gender: '',
        email: '',
        phone: '',
        address: ''
    });

    const [errors, setErrors] = useState({});
    const [students, setStudents] = useState([]);
    const [successMsg, setSuccessMsg] = useState('');

    useEffect(() => {
        const storedStudents = JSON.parse(localStorage.getItem('student_records')) || [];
        setStudents(storedStudents);
    }, []);

    const calculateAge = (dob) => {
        if (!dob) return '';
        const birthDate = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        let newFormData = { ...formData, [name]: value };

        if (name === 'dob') {
            newFormData.age = calculateAge(value);
        }

        setFormData(newFormData);
        validateField(name, value);
    };

    const validateField = (name, value) => {
        let newErrors = { ...errors };

        switch (name) {
            case 'name':
                newErrors.name = value.length < 3 ? 'Name must be at least 3 characters' : '';
                break;
            case 'phone':
                newErrors.phone = !/^\d{10}$/.test(value) ? 'Phone must be exactly 10 digits' : '';
                break;
            case 'email':
                newErrors.email = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Invalid email format' : '';
                break;
            case 'dob':
                newErrors.dob = new Date(value) > new Date() ? 'Date of birth cannot be in the future' : '';
                break;
            default:
                break;
        }
        setErrors(newErrors);
    };

    const generateId = () => {
        const count = students.length + 1;
        return `REG-2026-${String(count).padStart(3, '0')}`;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Final Validation
        if (Object.values(errors).some(x => x) || Object.values(formData).some(x => x === '')) {
            alert("Please fix errors and fill all fields");
            return;
        }

        const newStudent = {
            id: generateId(),
            ...formData,
            registrationDate: new Date().toISOString()
        };

        const updatedStudents = [...students, newStudent];
        setStudents(updatedStudents);
        localStorage.setItem('student_records', JSON.stringify(updatedStudents));

        setSuccessMsg('Registration Successful!');
        setFormData({ name: '', dob: '', age: '', classGrade: '', gender: '', email: '', phone: '', address: '' });

        setTimeout(() => setSuccessMsg(''), 3000);
    };

    const classes = ['Nursery', 'LKG', 'UKG', ...Array.from({ length: 12 }, (_, i) => `${i + 1}st Standard`)];

    return (

        <div className="min-h-screen p-8 text-white">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">

                {/* Form Section */}
                <div className="glass-panel p-8 rounded-3xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-3xl -z-10 rounded-full"></div>
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-300 to-indigo-300 bg-clip-text text-transparent">Student Registration</h2>
                        <Link to="/students/admin" className="text-sm text-blue-300 hover:text-white transition-colors underline decoration-blue-500/30 hover:decoration-white">Admin Login</Link>
                    </div>

                    {successMsg && <div className="bg-green-500/20 text-green-300 p-4 rounded-xl mb-6 text-center border border-green-500/30 backdrop-blur-sm animate-fade-in">{successMsg}</div>}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Name */}
                        <div>
                            <label className="block text-sm text-gray-300 mb-2 font-medium">Child Name</label>
                            <input type="text" name="name" value={formData.name} onChange={handleChange} className={`w-full glass-input rounded-xl p-3 outline-none ${errors.name ? 'border-red-500/50' : ''}`} placeholder="Enter full name" />
                            {errors.name && <p className="text-red-400 text-xs mt-1 pl-1">{errors.name}</p>}
                        </div>

                        {/* DOB & Age */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm text-gray-300 mb-2 font-medium">Date of Birth</label>
                                <input type="date" name="dob" value={formData.dob} onChange={handleChange} className="w-full glass-input rounded-xl p-3 outline-none" />
                                {errors.dob && <p className="text-red-400 text-xs mt-1 pl-1">{errors.dob}</p>}
                            </div>
                            <div>
                                <label className="block text-sm text-gray-300 mb-2 font-medium">Age</label>
                                <input type="text" value={formData.age} readOnly className="w-full bg-black/40 text-gray-400 rounded-xl p-3 border border-white/5 cursor-not-allowed" />
                            </div>
                        </div>

                        {/* Class */}
                        <div>
                            <label className="block text-sm text-gray-300 mb-2 font-medium">Class</label>
                            <select name="classGrade" value={formData.classGrade} onChange={handleChange} className="w-full glass-input rounded-xl p-3 outline-none appearance-none">
                                <option value="" className="bg-gray-900">Select Class</option>
                                {classes.map(c => <option key={c} value={c} className="bg-gray-900">{c}</option>)}
                            </select>
                        </div>

                        {/* Gender */}
                        <div>
                            <label className="block text-sm text-gray-300 mb-2 font-medium">Gender</label>
                            <div className="flex gap-4 p-1">
                                {['Male', 'Female', 'Other'].map(g => (
                                    <label key={g} className="flex items-center gap-2 cursor-pointer group">
                                        <div className={`w-5 h-5 rounded-full border border-white/30 flex items-center justify-center transition-colors ${formData.gender === g ? 'bg-blue-500 border-blue-500' : 'group-hover:border-white/50'}`}>
                                            {formData.gender === g && <div className="w-2.5 h-2.5 bg-white rounded-full"></div>}
                                        </div>
                                        <input type="radio" name="gender" value={g} checked={formData.gender === g} onChange={handleChange} className="hidden" />
                                        <span className="text-gray-300 group-hover:text-white transition-colors">{g}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Contact */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm text-gray-300 mb-2 font-medium">Email</label>
                                <input type="email" name="email" value={formData.email} onChange={handleChange} className={`w-full glass-input rounded-xl p-3 outline-none ${errors.email ? 'border-red-500/50' : ''}`} placeholder="parent@example.com" />
                                {errors.email && <p className="text-red-400 text-xs mt-1 pl-1">{errors.email}</p>}
                            </div>
                            <div>
                                <label className="block text-sm text-gray-300 mb-2 font-medium">Phone</label>
                                <input type="text" name="phone" value={formData.phone} onChange={handleChange} className={`w-full glass-input rounded-xl p-3 outline-none ${errors.phone ? 'border-red-500/50' : ''}`} placeholder="10 digits" />
                                {errors.phone && <p className="text-red-400 text-xs mt-1 pl-1">{errors.phone}</p>}
                            </div>
                        </div>

                        {/* Address */}
                        <div>
                            <label className="block text-sm text-gray-300 mb-2 font-medium">Address</label>
                            <textarea name="address" value={formData.address} onChange={handleChange} className="w-full glass-input rounded-xl p-3 outline-none h-24 resize-none" placeholder="Full address"></textarea>
                        </div>

                        <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/40 transform hover:scale-[1.02] active:scale-95 transition-all duration-300 border border-white/10 uppercase tracking-wider text-sm">
                            Register Student
                        </button>
                    </form>
                </div>

                {/* Table Section */}
                <div>
                    <h2 className="text-3xl font-bold mb-8 text-white/90 drop-shadow-md">Registered Students</h2>
                    {students.length === 0 ? (
                        <div className="glass-panel p-16 rounded-3xl text-center text-gray-400 border-dashed border-2 border-white/10 flex flex-col items-center">
                            <div className="text-6xl mb-4 opacity-50">📋</div>
                            <p className="text-lg">No students registered yet.</p>
                        </div>
                    ) : (
                        <div className="glass-panel rounded-3xl overflow-hidden max-h-[800px] overflow-y-auto custom-scrollbar">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-black/20 sticky top-0 backdrop-blur-md">
                                    <tr>
                                        <th className="p-5 text-blue-200 font-semibold text-sm uppercase tracking-wider">ID</th>
                                        <th className="p-5 text-blue-200 font-semibold text-sm uppercase tracking-wider">Name</th>
                                        <th className="p-5 text-blue-200 font-semibold text-sm uppercase tracking-wider">Class</th>
                                        <th className="p-5 text-blue-200 font-semibold text-sm uppercase tracking-wider">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {students.map(student => (
                                        <tr key={student.id} className="hover:bg-white/5 transition-colors group">
                                            <td className="p-5 font-mono text-sm text-gray-400 group-hover:text-blue-300 transition-colors">{student.id}</td>
                                            <td className="p-5 font-medium text-white">{student.name}</td>
                                            <td className="p-5 text-gray-300">{student.classGrade}</td>
                                            <td className="p-5">
                                                <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs border border-green-500/30">Active</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RegistrationForm;
