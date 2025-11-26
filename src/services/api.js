import axios from 'axios';

const api = axios.create({
    baseURL: 'https://api.coingecko.com/api/v3',
});

export const getMarketData = async () => {
    try {
        const response = await api.get('/coins/markets', {
            params: {
                vs_currency: 'brl',
                order: 'market_cap_desc',
                per_page: 10,
                page: 1,
                sparkline: true,
                price_change_percentage: '7d',
            },
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching market data:", error);
        return [];
    }
};

export const getCoinMarketChart = async (coinId) => {
    try {
        const response = await api.get(`/coins/${coinId}/market_chart`, {
            params: {
                vs_currency: 'brl',
                days: '1',
            },
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching market chart:", error);
        return null;
    }

};

export default api;
