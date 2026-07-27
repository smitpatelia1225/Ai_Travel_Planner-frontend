import { useState, useEffect } from 'react';

export default function useWeather(destination) {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!destination) return;

        const fetchWeather = async () => {
            setLoading(true);
            setError('');
            try {
                // OpenWeatherMap standard geo lookup + data retrieval endpoint
                const apiKey = "02783e7f5ba0d0733e5b22fc1910de74";
                const response = await fetch(
                    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(destination)}&units=metric&appid=${apiKey}`
                );

                if (!response.ok) throw new Error("Destination climate node not found.");
                const data = await response.json();

                setWeather({
                    temp: Math.round(data.main.temp),
                    condition: data.weather[0].main,
                    description: data.weather[0].description,
                    humidity: data.main.humidity,
                    icon: data.weather[0].icon
                });
            } catch (err) {
                console.error("Weather Engine Error:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchWeather();
    }, [destination]);

    return { weather, loading, error };
}