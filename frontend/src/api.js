const API_BASE_URL = "http://localhost:8000";

const api = {
  async getAQI(city = "delhi") {
    const response = await fetch(
      `${API_BASE_URL}/aqi?city=${encodeURIComponent(city)}`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch AQI data");
    }
    return await response.json();
  },

  async getCities() {
    // WAQI doesn't have a cities endpoint, so we'll return a predefined list
    return {
      cities: [
        { city: "delhi", country: "IN", locations: 1 },
        { city: "mumbai", country: "IN", locations: 1 },
        { city: "bangalore", country: "IN", locations: 1 },
        { city: "kolkata", country: "IN", locations: 1 },
        { city: "chennai", country: "IN", locations: 1 },
        { city: "hyderabad", country: "IN", locations: 1 },
        { city: "pune", country: "IN", locations: 1 },
        { city: "beijing", country: "CN", locations: 1 },
        { city: "shanghai", country: "CN", locations: 1 },
        { city: "london", country: "GB", locations: 1 },
        { city: "new-york", country: "US", locations: 1 },
        { city: "los-angeles", country: "US", locations: 1 },
        { city: "paris", country: "FR", locations: 1 },
        { city: "tokyo", country: "JP", locations: 1 },
        { city: "sydney", country: "AU", locations: 1 },
      ],
    };
  },
};

export default api;
