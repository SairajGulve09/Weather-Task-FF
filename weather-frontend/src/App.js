import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Wind, Droplets, Cloud, Thermometer, Eye, User, RefreshCw } from 'lucide-react';
import './App.css';

function App() {
  
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [recentCities, setRecentCities] = useState([]);

  const API_BASE_URL = 'http://localhost:8081/api/weather';

  useEffect(() => {
    fetchRecent();
  }, []);

  useEffect(() => {
    if (city === '') {
      setWeather(null);
      setError('');
      fetchRecent();
    }
  }, [city]);

  const fetchRecent = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/recent`);
      setRecentCities(res.data);
    } catch (e) {
      console.error("Backend offline or unreachable");
    }
  };

  const handleSearch = async (e, overrideCity = null) => {
    if (e) e.preventDefault();
    const searchTerm = overrideCity || city;

    if (!searchTerm.trim()) return;

    setCity(searchTerm);
    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const response = await axios.get(`${API_BASE_URL}?city=${searchTerm}`);
      const data = typeof response.data === 'string' ? JSON.parse(response.data) : response.data;
      setWeather(data);
      fetchRecent();
    } catch (err) {
      setError('City not found. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const themeColor = useMemo(() => {
    if (!weather) return 'linear-gradient(180deg, #56CCF2 0%, #2F80ED 100%)';

    const mainCondition = weather.weather[0].main.toLowerCase();
    if (mainCondition.includes('rain') || mainCondition.includes('drizzle'))
      return 'linear-gradient(180deg, #2c3e50 0%, #4ca1af 100%)';
    if (mainCondition.includes('cloud'))
      return 'linear-gradient(180deg, #8e9eab 0%, #eef2f3 100%)';
    if (mainCondition.includes('clear'))
      return 'linear-gradient(180deg, #FF9966 0%, #FF5E62 100%)'; 

    return 'linear-gradient(180deg, #56CCF2 0%, #2F80ED 100%)'; 
  }, [weather]);

  return (
    <div className="app-container" style={{ background: themeColor }}>
      <div className="search-wrapper">
        <form className="search-box" onSubmit={(e) => handleSearch(e)}>
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            autoFocus
          />
          <button type="submit" disabled={loading}>
            {loading ? <RefreshCw className="spin" size={20} /> : <Search size={20} />}
          </button>
        </form>
        {error && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="error-msg">{error}</motion.span>}
      </div>

      <AnimatePresence mode='wait'>
        {weather && (
          <div className="system-container">
            
            <motion.div
              className="celestial-body sun"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 100 }}
            >
              <div className="celestial-content">
                
                <span className="temp-main">
                  {weather.main ? Math.round(weather.main.temp) : '--'}°
                </span>

                <div className="city-name">
                  {weather.name}
                  {weather.sys?.country ? `, ${weather.sys.country}` : ''}
                </div>

                <div className="weather-desc">
                  {weather.weather?.[0]?.description || 'Unknown'}
                </div>
              </div>
            </motion.div>

            <Satellite angle={0} label="Humidity">
              <Droplets size={20} />
              <span className="val">{weather.main?.humidity || 0}%</span>
            </Satellite>

            <Satellite angle={60} label="Wind">
              <Wind size={20} />
              <span className="val">{weather.wind?.speed || 0}<small>m/s</small></span>
            </Satellite>

            <Satellite angle={120} label="Pressure">
              <Thermometer size={20} />
              <span className="val">{weather.main?.pressure || 0}</span>
            </Satellite>

            <Satellite angle={180} label="Visibility">
              <Eye size={20} />
              <span className="val">
                {weather.visibility
                  ? (weather.visibility / 1000).toFixed(1)
                  : '--'}<small>km</small>
              </span>
            </Satellite>

            <Satellite angle={240} label="Clouds">
              <Cloud size={20} />
              <span className="val">{weather.clouds?.all || 0}%</span>
            </Satellite>

            <Satellite angle={300} label="Feels Like">
              <User size={20} />
              <span className="val">
                {weather.main?.feels_like ? Math.round(weather.main.feels_like) : '--'}°
              </span>
            </Satellite>
          </div>
        )}
      </AnimatePresence>

      {!weather && !loading && (
        <div className="placeholder-container">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="placeholder-text"
          >
            <h1>Current Weather</h1>
            <p>Live conditions from the global station.</p>
          </motion.div>

          {recentCities.length > 0 && (
            <motion.div
              className="recent-container"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="recent-label">Previously Viewed</div>
              <div className="chips-wrapper">
                {recentCities.map((c) => (
                  <motion.button
                    key={c}
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.3)' }}
                    whileTap={{ scale: 0.95 }}
                    className="recent-chip"
                    onClick={(e) => handleSearch(e, c)}
                  >
                    ↺ {c}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}

const Satellite = ({ children, angle, label }) => {
  const radius = 190;
  const rad = (angle * Math.PI) / 180;
  const x = Math.cos(rad) * radius;
  const y = Math.sin(rad) * radius;

  return (
    <motion.div
      className="satellite shape-orb"
      initial={{ opacity: 0, x: 0, y: 0 }}
      animate={{
        opacity: 1,
        x,
        y,
        translateY: [0, -8, 0] 
      }}
      transition={{
        duration: 0.5,
        translateY: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: angle * 0.01 }
      }}
      style={{ position: 'absolute', top: '50%', left: '50%' }}
    >
      {children}
      <div className="stat-label">{label}</div>
    </motion.div>
  );
};

export default App;