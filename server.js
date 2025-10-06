import express from 'express';
import cors from 'cors';
import DatabaseConnection from './DataConnection/Connect.js';
import Company from './Model.js';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;;

DatabaseConnection()

app.get('/', (req, res) => {
    res.json({ message: 'API is running...' })
})

// Get all companies
app.get("/api/companies", async (req, res) => {
    const data = await Company.find({});
    return res.status(200).json({
        success: true,
        data: data
    });
});


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
