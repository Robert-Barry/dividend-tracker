// Shape of the data from the Node proxy
export interface DividendData {
    symbol: string;
    yield: number;
    price: number;
    lastUpdated: number;
}

const BASE_URL = `${process.env.EXPO_PUBLIC_API_URL}/api/ticker`;

export const fetchTickerData = async (symbol: string): Promise<DividendData> => {
    try {
        const response = await fetch(`${BASE_URL}/${symbol}`);

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to fetch ticker data');
        }

        return await response.json();
    } catch (error) {
        console.error(`API Client Error fetching ${symbol}:`, error);
        throw error;
    }
}