// frontend/src/hooks/useFetch.js
import { useState, useEffect } from 'react';
import api from '../services/api';

const useFetch = (url) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!url) return;

        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                let cleanUrl = String(url).trim();

                // 1. Scrub away literal 'undefined' if passed from parents
                cleanUrl = cleanUrl
                    .replace(/^undefined/, '')
                    .replace(/^\/undefined/, '')
                    .replace(/^api\/undefined/, '')
                    .replace(/^\/api\/undefined/, '');

                // 2. Remove 'api/' prefix redundancies if present
                cleanUrl = cleanUrl.replace(/^api\//, '').replace(/^\/api\//, '');

                // 3. 🛠️ THE CRITICAL FIX: Strip ANY leading slashes.
                // Making it relative (e.g., "trips") forces Axios to append it to your baseURL ("http://localhost:5000/api")
                cleanUrl = cleanUrl.replace(/^\/+/, '');

                console.log(`📡 useFetch executing relative request string: "${cleanUrl}"`);

                // Triggers call: http://localhost:5000/api + / + trips
                const response = await api.get(cleanUrl);
                setData(response.data);
            } catch (err) {
                console.error(`--- USEFETCH FAULT [${url}] ---`, err);
                setError(err.response?.data?.message || err.message || 'Data retrieval error.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [url]);

    return { data, loading, error };
};

export default useFetch;