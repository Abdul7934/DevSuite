import { useState, useEffect } from 'react';
import axios from 'axios';

const Weather = () => {
    const [city, setCity] = useState('');
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [history, setHistory] = useState([]);

    useEffect(() => {
        const savedHistory = JSON.parse(localStorage.getItem('weatherHistory')) || [];
        setHistory(savedHistory);
        // Auto-fetch last city or default to London
        const defaultCity = savedHistory.length > 0 ? savedHistory[0].city : 'London';
        fetchWeather(defaultCity);
    }, []);

    const fetchWeather = async (searchCity) => {
        if (!searchCity) return;
        setLoading(true);
        setError('');

        try {
            console.log(`Fetching weather for ${searchCity}...`);
            const response = await axios.get(`http://127.0.0.1:5001/api/weather?city=${searchCity}`);
            console.log("Weather data received:", response.data);
            setWeatherData(response.data);

            // Update History
            const newEntry = {
                city: response.data.city,
                temp: response.data.current.temperature_2m,
                date: new Date().toLocaleDateString()
            };

            const newHistory = [newEntry, ...history.filter(d => d.city !== response.data.city)].slice(0, 5);
            setHistory(newHistory);
            localStorage.setItem('weatherHistory', JSON.stringify(newHistory));

        } catch (err) {
            console.error("Fetch error:", err);
            setError(err.response?.data?.error || err.message || 'Failed to fetch weather');
        } finally {
            setLoading(false);
        }
    };

    const getAdvisory = (code, temp) => {
        // WMO Weather interpretation
        if (code <= 1) return { text: "Great day for outdoor activities! ☀️", color: "bg-green-500/20 text-green-300" };
        if (code <= 3) return { text: "Little cloudy, but pleasant. ☁️", color: "bg-blue-500/20 text-blue-300" };
        if (code <= 48) return { text: "Drive carefully, visibility might be low. 🌫️", color: "bg-gray-500/20 text-gray-300" };
        if (code <= 67) return { text: "Carry an umbrella, it's raining! 🌧️", color: "bg-blue-600/20 text-blue-400" };
        if (code <= 77) return { text: "Snowy weather, wrap up warm! ❄️", color: "bg-indigo-500/20 text-indigo-300" };
        if (code >= 95) return { text: "Storm warning! Stay indoors. ⛈️", color: "bg-red-500/20 text-red-300" };

        if (temp > 30) return { text: "It's hot! Stay hydrated. 🥤", color: "bg-orange-500/20 text-orange-300" };
        if (temp < 5) return { text: "Freezing! Wear a coat. 🧥", color: "bg-blue-800/20 text-blue-200" };

        return { text: "Enjoy your day!", color: "bg-gray-700/50 text-gray-200" };
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        fetchWeather(city);
    };

    return (
        <div className="flex flex-col items-center min-h-[calc(100vh-4rem)] p-6">

            {/* Search Section */}
            <div className="w-full max-w-md mb-12 relative z-10">
                <form onSubmit={handleSubmit} className="relative group">
                    <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full group-hover:bg-blue-500/30 transition-all duration-500"></div>
                    <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Enter City Name..."
                        className="w-full glass-input rounded-full py-4 pl-8 pr-14 text-lg focus:ring-2 focus:ring-blue-400/50 shadow-2xl relative z-10"
                    />
                    <button
                        type="submit"
                        className="absolute right-3 top-3 bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full transition-transform hover:rotate-90 shadow-lg z-20"
                    >
                        🔍
                    </button>
                </form>
                {error && <p className="text-red-300 mt-3 text-center text-sm bg-red-500/10 py-2 rounded-lg backdrop-blur-md border border-red-500/20">{error}</p>}
            </div>

            {weatherData && (
                <div className="w-full max-w-5xl grid md:grid-cols-2 gap-8 animate-fade-in relative z-10">

                    {/* Main Weather Card */}
                    <div className="glass-panel p-10 rounded-[2.5rem] text-white relative overflow-hidden group">
                        <div className="absolute -right-20 -top-20 bg-gradient-to-br from-yellow-400/20 to-orange-500/20 w-80 h-80 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700"></div>

                        <div className="relative z-10">
                            <h2 className="text-5xl font-bold mb-2 tracking-tight">{weatherData.city}</h2>
                            <p className="text-blue-200 text-xl font-light mb-8 flex items-center gap-2">
                                <span>📍</span> {weatherData.country}
                            </p>

                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="text-8xl font-bold mb-4 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
                                        {Math.round(weatherData.current.temperature_2m)}°
                                    </div>
                                    <div className="space-y-2 text-blue-100/80 font-medium">
                                        <div className="flex items-center gap-2">💧 Humidity: <span className="text-white">{weatherData.current.relative_humidity_2m}%</span></div>
                                        <div className="flex items-center gap-2">💨 Wind: <span className="text-white">{weatherData.current.wind_speed_10m} km/h</span></div>
                                    </div>
                                </div>
                                <div className="text-9xl filter drop-shadow-2xl animate-pulse-slow">
                                    {getAdvisory(weatherData.current.weather_code, weatherData.current.temperature_2m).text.includes('Sun') ? '☀️' : '🌥️'}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Details Column */}
                    <div className="space-y-6">

                        {/* Quick Forecast */}
                        <div className="glass-panel p-8 rounded-[2rem]">
                            <h3 className="text-blue-200 mb-6 text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                                <span>📅</span> 7-Day Forecast
                            </h3>
                            <div className="flex space-x-6 overflow-x-auto pb-4 custom-scrollbar">
                                {weatherData.daily.time.map((date, index) => (
                                    <div key={date} className="flex-shrink-0 text-center min-w-[5rem] group hover:bg-white/5 p-3 rounded-2xl transition-colors">
                                        <div className="text-gray-400 text-xs mb-2 uppercase font-bold tracking-wider">
                                            {new Date(date).toLocaleDateString('en-US', { weekday: 'short' })}
                                        </div>
                                        <div className="text-3xl my-3 transform group-hover:scale-110 transition-transform">
                                            {weatherData.daily.weather_code[index] <= 3 ? '☀️' : '🌧️'}
                                        </div>
                                        <div className="text-lg font-bold text-white">
                                            {Math.round(weatherData.daily.temperature_2m_max[index])}°
                                        </div>
                                        <div className="text-xs text-blue-200/60">
                                            {Math.round(weatherData.daily.temperature_2m_min[index])}°
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            )}

            {/* History Section */}
            {history.length > 0 && (
                <div className="mt-16 w-full max-w-5xl">
                    <h3 className="text-blue-200 mb-6 text-sm font-bold uppercase tracking-widest pl-4">Recent Searches</h3>
                    <div className="glass-panel rounded-3xl overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-black/20">
                                <tr>
                                    <th className="p-5 font-semibold text-gray-300">Date</th>
                                    <th className="p-5 font-semibold text-gray-300">City</th>
                                    <th className="p-5 font-semibold text-gray-300">Temp</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {history.map((item, idx) => (
                                    <tr
                                        key={idx}
                                        onClick={() => fetchWeather(item.city)}
                                        className="hover:bg-white/10 cursor-pointer transition-colors group"
                                    >
                                        <td className="p-5 text-gray-400 group-hover:text-blue-200">{item.date}</td>
                                        <td className="p-5 text-white font-bold text-lg">{item.city}</td>
                                        <td className="p-5 text-blue-300 font-mono">{item.temp}°C</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Weather;
