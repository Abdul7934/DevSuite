import { useState, useEffect } from 'react';
import axios from 'axios';

const Calculator = () => {
    const [input, setInput] = useState('');
    const [result, setResult] = useState('');
    const [history, setHistory] = useState([]);
    const [showHistory, setShowHistory] = useState(false);

    // Load history on mount
    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        // Mock history for now since backend might not support it yet, 
        // or try to fetch if backend has it. 
        // For this task, we will implementation a simple local history or try-catch fetch
        try {
            // Assuming backend might have an endpoint, but if not we can just use local state for session
            // const res = await axios.get('http://localhost:5001/api/history');
            // setHistory(res.data);
        } catch (err) {
            console.log("Could not fetch history");
        }
    };

    const handleClick = (value) => {
        if (value === 'C') {
            setInput('');
            setResult('');
        } else if (['+', '-', '*', '/'].includes(value)) {
            setInput(prev => prev + value);
        } else {
            setInput(prev => prev + value);
        }
    };

    const handleBackspace = () => {
        setInput(prev => prev.slice(0, -1));
    };

    const handleCalculate = async () => {
        if (!input) return;
        try {
            const response = await axios.post('http://localhost:5001/api/calculate', {
                expression: input
            });
            setResult(String(response.data.result));

            // Add to history locally for now
            const newItem = { expression: input, result: response.data.result };
            setHistory(prev => [newItem, ...prev].slice(0, 10)); // Keep last 10
        } catch (error) {
            console.error("Calculation error", error);
            setResult('Error');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-4">
            <div className="glass-panel p-6 rounded-3xl w-full max-w-sm border border-white/10 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-32 h-32 bg-purple-500/20 blur-3xl rounded-full -z-10"></div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full -z-10"></div>

                <h2 className="text-2xl font-bold mb-4 text-center text-white/90 tracking-wide">Calculator</h2>

                {/* Display */}
                <div className="bg-black/40 p-6 rounded-2xl mb-6 text-right shadow-inner border border-white/5 h-24 flex flex-col justify-end">
                    <div className="text-gray-400 text-sm h-6 font-mono">{input || '0'}</div>
                    <div className="text-4xl font-bold text-white tracking-widest overflow-x-auto scrollbar-hide">{result}</div>
                </div>

                {/* Keypad */}
                <div className="grid grid-cols-4 gap-3">
                    {['C', '(', ')', '/'].map((btn) => (
                        <button key={btn} onClick={() => handleClick(btn)} className="glass-button bg-red-500/20 text-red-100 hover:bg-red-500/30 p-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-red-900/10">
                            {btn}
                        </button>
                    ))}
                    {['7', '8', '9', '*'].map((btn) => (
                        <button key={btn} onClick={() => handleClick(btn)} className={`glass-button p-4 rounded-xl font-bold text-lg transition-all ${['*', '-', '+'].includes(btn) ? 'bg-blue-500/20 text-blue-100 hover:bg-blue-500/30' : 'bg-white/5 text-white hover:bg-white/10'}`}>
                            {btn}
                        </button>
                    ))}
                    {['4', '5', '6', '-'].map((btn) => (
                        <button key={btn} onClick={() => handleClick(btn)} className={`glass-button p-4 rounded-xl font-bold text-lg transition-all ${['*', '-', '+'].includes(btn) ? 'bg-blue-500/20 text-blue-100 hover:bg-blue-500/30' : 'bg-white/5 text-white hover:bg-white/10'}`}>
                            {btn}
                        </button>
                    ))}
                    {['1', '2', '3', '+'].map((btn) => (
                        <button key={btn} onClick={() => handleClick(btn)} className={`glass-button p-4 rounded-xl font-bold text-lg transition-all ${['*', '-', '+'].includes(btn) ? 'bg-blue-500/20 text-blue-100 hover:bg-blue-500/30' : 'bg-white/5 text-white hover:bg-white/10'}`}>
                            {btn}
                        </button>
                    ))}
                    {['0', '.', '=', 'Backspace'].map((btn) => (
                        <button
                            key={btn}
                            onClick={btn === 'Backspace' ? handleBackspace : btn === '=' ? handleCalculate : () => handleClick(btn)}
                            className={`glass-button p-4 rounded-xl font-bold text-lg transition-all ${btn === '=' ? 'bg-green-500/30 text-green-100 hover:bg-green-500/40 col-span-1 shadow-lg shadow-green-900/20' : btn === 'Backspace' ? 'bg-orange-500/20 text-orange-100 hover:bg-orange-500/30' : 'bg-white/5 text-white hover:bg-white/10'}`}
                        >
                            {btn === 'Backspace' ? '⌫' : btn}
                        </button>
                    ))}
                </div>

                <div className="mt-6 text-center">
                    <button onClick={() => setShowHistory(!showHistory)} className="text-xs text-blue-300 hover:text-white transition-colors underline decoration-blue-500/50 hover:decoration-white/50">
                        {showHistory ? 'Hide History' : 'Show History'}
                    </button>
                </div>

                {showHistory && (
                    <div className="mt-4 bg-black/40 rounded-xl p-4 max-h-40 overflow-y-auto custom-scrollbar border border-white/5">
                        <h3 className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">Recent Calculations</h3>
                        <ul className="space-y-2">
                            {history.length === 0 ? <li className="text-gray-500 text-sm">No history yet</li> :
                                history.map((item, index) => (
                                    <li key={index} className="text-sm text-gray-300 flex justify-between border-b border-white/5 pb-1 last:border-0 hover:text-white transition-colors">
                                        <span>{item.expression}</span>
                                        <span className="font-mono text-blue-300">= {item.result}</span>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Calculator;
