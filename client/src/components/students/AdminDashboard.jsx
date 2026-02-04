import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const [students, setStudents] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        const isAuth = localStorage.getItem('admin_auth');
        if (!isAuth) {
            navigate('/students/admin');
            return;
        }
        const storedStudents = JSON.parse(localStorage.getItem('student_records')) || [];
        setStudents(storedStudents);
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('admin_auth');
        navigate('/students/admin');
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this record?')) {
            const updated = students.filter(s => s.id !== id);
            setStudents(updated);
            localStorage.setItem('student_records', JSON.stringify(updated));
        }
    };

    const handleEdit = (student) => {
        setEditingId(student.id);
        setEditForm(student);
    };

    const saveEdit = () => {
        const updated = students.map(s => s.id === editingId ? editForm : s);
        setStudents(updated);
        localStorage.setItem('student_records', JSON.stringify(updated));
        setEditingId(null);
    };

    const handleSort = (key) => {
        let direction = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const sortedStudents = [...students].sort((a, b) => {
        if (!sortConfig) return 0;
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'ascending' ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'ascending' ? 1 : -1;
        return 0;
    });

    const filteredStudents = sortedStudents.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.classGrade.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen p-8 text-white">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="glass-panel flex justify-between items-center mb-8 p-6 rounded-2xl">
                    <div>
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">Admin Dashboard</h1>
                        <p className="text-blue-200/70 mt-1">Total Students: <span className="text-white font-bold text-xl">{students.length}</span></p>
                    </div>
                    <button onClick={handleLogout} className="bg-red-500/10 text-red-300 hover:bg-red-500/20 px-6 py-2 rounded-xl transition-all border border-red-500/20 backdrop-blur-sm shadow-lg shadow-red-900/10">
                        Logout
                    </button>
                </div>

                {/* Controls */}
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <input
                        type="text"
                        placeholder="Search by Name or Class..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="flex-1 glass-input text-white p-4 rounded-xl focus:outline-none"
                    />
                    <div className="flex gap-2">
                        <button onClick={() => handleSort('name')} className="glass-button px-6 py-2 rounded-xl text-blue-100">Sort Name A-Z</button>
                        <button onClick={() => handleSort('age')} className="glass-button px-6 py-2 rounded-xl text-blue-100">Sort by Age</button>
                    </div>
                </div>

                {/* Table */}
                <div className="glass-panel rounded-2xl overflow-hidden min-h-[500px]">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-black/20 backdrop-blur-md">
                                <tr>
                                    <th className="p-5 text-blue-200/80 font-semibold uppercase tracking-wider text-sm">ID</th>
                                    <th className="p-5 text-blue-200/80 font-semibold uppercase tracking-wider text-sm">Name</th>
                                    <th className="p-5 text-blue-200/80 font-semibold uppercase tracking-wider text-sm">Age</th>
                                    <th className="p-5 text-blue-200/80 font-semibold uppercase tracking-wider text-sm">Class</th>
                                    <th className="p-5 text-blue-200/80 font-semibold uppercase tracking-wider text-sm">Contact</th>
                                    <th className="p-5 text-blue-200/80 font-semibold uppercase tracking-wider text-sm">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {filteredStudents.map(student => (
                                    <tr key={student.id} className="hover:bg-white/5 transition-colors">
                                        {editingId === student.id ? (
                                            <>
                                                <td className="p-5 text-gray-500">{student.id}</td>
                                                <td className="p-5"><input className="glass-input p-2 rounded" value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} /></td>
                                                <td className="p-5 text-gray-500">{student.age}</td>
                                                <td className="p-5"><input className="glass-input p-2 rounded w-24" value={editForm.classGrade} onChange={e => setEditForm({ ...editForm, classGrade: e.target.value })} /></td>
                                                <td className="p-5 text-gray-500">{student.phone}</td>
                                                <td className="p-5 flex gap-2">
                                                    <button onClick={saveEdit} className="text-green-400 hover:text-green-300 font-bold">Save</button>
                                                    <button onClick={() => setEditingId(null)} className="text-gray-400 hover:text-gray-300">Cancel</button>
                                                </td>
                                            </>
                                        ) : (
                                            <>
                                                <td className="p-5 font-mono text-sm text-gray-400">{student.id}</td>
                                                <td className="p-5 font-medium text-white">{student.name}</td>
                                                <td className="p-5 text-gray-300">{student.age}</td>
                                                <td className="p-5 text-blue-300 font-bold bg-blue-500/10 rounded-lg inline-block my-2 px-3 py-1">{student.classGrade}</td>
                                                <td className="p-5 text-gray-400">
                                                    <div className="text-white">{student.email}</div>
                                                    <div className="text-xs opacity-70">{student.phone}</div>
                                                </td>
                                                <td className="p-5 flex gap-2">
                                                    <button onClick={() => handleEdit(student)} className="bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 px-4 py-2 rounded-lg text-sm transition-colors border border-blue-500/20">Edit</button>
                                                    <button onClick={() => handleDelete(student.id)} className="bg-red-500/20 text-red-300 hover:bg-red-500/30 px-4 py-2 rounded-lg text-sm transition-colors border border-red-500/20">Delete</button>
                                                </td>
                                            </>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
