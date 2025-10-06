import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
    name: String,
    description: String,
    industry: String,
    location: String,
    employeeCount: Number,
    foundedYear: Number,
    ceo: String,
    website: String,
    revenue: Number,
    isPublic: Boolean,
    status: {
        type: String,
        enum: ['Active', 'Inactive', 'Remote'],
        default: 'Active'
    }
});

const Company = mongoose.model("cart", companySchema);

export default Company;
