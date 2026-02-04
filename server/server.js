const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');
const { evaluate } = require('mathjs');
require('dotenv').config();
const OpenAI = require('openai');

const app = express();
const PORT = process.env.PORT || 5001;
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.use(cors());
app.use(bodyParser.json());

app.post('/api/calculate', (req, res) => {
    const { expression } = req.body;

    if (!expression) {
        return res.status(400).json({ error: 'Expression is required' });
    }

    try {
        const result = evaluate(expression);
        res.json({ result });
    } catch (error) {
        res.status(400).json({ error: 'Invalid expression' });
    }
});

app.get('/api/weather', async (req, res) => {
    const { city } = req.query;
    if (!city) {
        return res.status(400).json({ error: "City is required" });
    }

    try {
        // 1. Geocoding
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
        console.log(`Fetching geo data for: ${city}`);
        const geoResponse = await axios.get(geoUrl);

        if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
            return res.status(404).json({ error: "City not found" });
        }

        const { latitude, longitude, name, country } = geoResponse.data.results[0];

        // 2. Weather Data
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;
        console.log(`Fetching weather data for: ${name}`);
        const weatherResponse = await axios.get(weatherUrl);

        const current = weatherResponse.data.current;
        const daily = weatherResponse.data.daily;

        // 3. Smart AI Advisory (Disabled)
        // let aiAdvisory = "Enjoy the weather!";
        // try {
        //     console.log("Requesting AI Advisory...");
        //     const prompt = `The current weather in ${name}, ${country} is ${current.temperature_2m}°C with a wind speed of ${current.wind_speed_10m} km/h and humidity ${current.relative_humidity_2m}%. The weather code is ${current.weather_code}. Provide a short, witty, and helpful advisory (max 20 words) for a user in this city. Emoji allowed.`;

        //     const completion = await openai.chat.completions.create({
        //         messages: [{ role: "system", content: "You are a helpful weather assistant." }, { role: "user", content: prompt }],
        //         model: "gpt-3.5-turbo",
        //     });
        //     aiAdvisory = completion.choices[0].message.content;
        // } catch (aiError) {
        //     console.error("OpenAI Error:", aiError.message);
        //     aiAdvisory = "AI is currently taking a nap, but the weather is still real! 🤖";
        // }

        res.json({
            city: name,
            country: country,
            current: current,
            daily: daily,
            // ai_advisory: aiAdvisory
        });

    } catch (error) {
        console.error("Weather API Error:", error.message);
        res.status(500).json({ error: "Failed to fetch weather data" });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
