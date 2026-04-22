import * as dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import type { Request, Response } from 'express';
import cors from 'cors';

const app = express();

const PORT = process.env.PORT || 3000;

// Get the API key then check that it is valid
const API_KEY = process.env.ALHPA_VANTAGE_API_KEY;
if (!API_KEY) {
    throw new Error("CRITICAL: ALPHA_VANTAGE_API_KEY is missing from the .env file!");
}

app.use(cors());
app.use(express.json());

interface DividendData {
    symbol: string;
    yield: number;
    price: number;
    lastUpdated: number;
}

// In-memory cache
const cache: Record<string, DividendData> = {};
const CACHE_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours

app.get('/api/ticker/:symbol', async (req: Request, res: Response) => {
    const symbol = (req.params.symbol as string).toUpperCase();
    const now = Date.now(); // The time at the moment the request is made

    // Check the cache first
    if (cache[symbol] && (now - cache[symbol].lastUpdated) < CACHE_DURATION_MS) {
        console.log(`Serving ${symbol} from cache`);
        return res.json(cache[symbol]);
    }

    console.log(`Cache miss for ${symbol}. Fetching from external API...`);

    try {
        console.log(`Fetching ${symbol} from Alpha Vantage...`);

        // Build the API
        const url = `https://www.alphavantage.co/query?function=OVERVIEW&symbol=${symbol}&apikey=${API_KEY}`;

        // Make the network request
        const response = await fetch(url);
        const data = await response.json();

        // Check for errors or rate limits
        if (data.Information) {
            console.error("API Rate Limit: ", data.Information);
            return res.status(429).json({ error: "Upstream API rate limit exceeded. Try again later." });
        }

        // Check if the symbol was invalid
        if (Object.keys(data).length === 0) {
            return res.status(404).json({ error: 'Ticker symbol not found.' });
        }

        // Safely parse the data
        const rawYield= parseFloat(data.DividendYield);
        const parsedYield = isNaN(rawYield) ? 0 : rawYield * 100;

        const rawPrice = parseFloat(data['50DayMovingAverage']);
        const parsedPrice = isNaN(rawPrice) ? 0 : rawPrice;

        const newData: DividendData = {
            symbol,
            yield: Number(parsedYield.toFixed(2)),
            price: Number(parsedPrice.toFixed(2)),
            lastUpdated: now
        };

        // Update the cache
        cache[symbol] = newData;
        return res.json(newData);
    } catch (error) {
        console.error("Error fetching data: ", error);
        return res.status(500).json({ error: "Failed to fetch ticker data" });
    }
});

app.listen(PORT, () => {
    console.log(`Dividend Proxy Server running on http://localhost:${PORT}`);
})

