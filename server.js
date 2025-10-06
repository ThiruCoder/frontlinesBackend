import express from 'express';
import cors from 'cors';
import { companies } from './data.js';
import DatabaseConnection from './DataConnection/Connect.js';
import Company from './Model.js';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;;

DatabaseConnection()

// app.get("/", (req, res) => {
//     res.send(`
//         <link href="https://fonts.googleapis.com/css2?family=Roboto&display=swap" rel="stylesheet">
//         <h1 style="font-family: 'Roboto', sans-serif;">
//             Companies API is running. Use /api/companies to see the data.
//         </h1>
//     `);
// });
app.get('/', (req, res) => {
    res.json({ message: 'API is running...', data: companies })
})

// Get all companies
app.get("/api/companies", async (req, res) => {
    const data = await Company.find({});
    return res.status(200).json({
        success: true,
        data: data
    });
});

// Get a company by ID
app.get("/api/companies/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const company = companies.find(c => c.id === id);
    if (company) {
        res.json(company);
    } else {
        res.status(404).json({ message: "Company not found" });
    }
});

// Search companies by industry
app.get("/api/companies/industry/:industry", (req, res) => {
    const industry = req.params.industry.toLowerCase();
    const result = companies.filter(c => c.industry.toLowerCase() === industry);
    res.json(result);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
