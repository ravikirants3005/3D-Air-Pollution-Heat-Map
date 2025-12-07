import { useState, useEffect } from "react";
import Map from "./Map";
import api from "./api";
import "./index.css";

function App() {
  const [aqiData, setAqiData] = useState({
    pm25: null,
    pm10: null,
    aqi: null,
    city: "delhi",
  });
  const [loading, setLoading] = useState(true);
  const [selectedCity, setSelectedCity] = useState("delhi");
  const [cities, setCities] = useState([]);
  const [citiesLoading, setCitiesLoading] = useState(true);

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const data = await api.getCities();
        setCities(data.cities || []);
      } catch (error) {
        console.error("Error fetching cities:", error);
      } finally {
        setCitiesLoading(false);
      }
    };

    fetchCities();
  }, []);

  useEffect(() => {
    const fetchAQI = async () => {
      try {
        const data = await api.getAQI(selectedCity);
        setAqiData(data);
      } catch (error) {
        console.error("Error fetching AQI data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAQI();
    const interval = setInterval(fetchAQI, 60000);
    return () => clearInterval(interval);
  }, [selectedCity]);

  const getAQIColor = (aqi) => {
    if (aqi === null) return "#808080";
    if (aqi <= 50) return "#00ff00";
    if (aqi <= 100) return "#ffff00";
    if (aqi <= 150) return "#ff8800";
    if (aqi <= 200) return "#ff6600";
    if (aqi <= 300) return "#ff0000";
    return "#8f3f97";
  };

  const getAQILevel = (aqi) => {
    if (aqi === null) return "No Data";
    if (aqi <= 50) return "Good";
    if (aqi <= 100) return "Moderate";
    if (aqi <= 150) return "Unhealthy for Sensitive";
    if (aqi <= 200) return "Unhealthy";
    if (aqi <= 300) return "Very Unhealthy";
    return "Hazardous";
  };

  return (
    <div className="app">
      <Map aqi={aqiData.aqi} />

      <div className="aqi-overlay">
        <h2>{aqiData.city || selectedCity} Air Quality</h2>

        <div className="city-selector">
          <label htmlFor="city-select">Select City:</label>
          <select
            id="city-select"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            disabled={citiesLoading}
          >
            {citiesLoading ? (
              <option>Loading cities...</option>
            ) : (
              cities.map((city) => (
                <option key={city.city} value={city.city}>
                  {city.city}, {city.country}
                </option>
              ))
            )}
          </select>
        </div>

        {loading ? (
          <p>Loading AQI data...</p>
        ) : aqiData.error ? (
          <div className="aqi-error">
            <p>Error: {aqiData.error}</p>
          </div>
        ) : (
          <div>
            <div
              className="aqi-value aqi-main"
              style={{ color: getAQIColor(aqiData.aqi) }}
            >
              AQI: {aqiData.aqi || "N/A"}
            </div>
            <div
              className="aqi-value"
              style={{ color: getAQIColor(aqiData.pm25) }}
            >
              PM2.5: {aqiData.pm25 || "N/A"} μg/m³
            </div>
            <div className="aqi-value">PM10: {aqiData.pm10 || "N/A"} μg/m³</div>
            <div
              className="aqi-level"
              style={{ color: getAQIColor(aqiData.aqi) }}
            >
              {getAQILevel(aqiData.aqi)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
