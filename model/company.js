const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
  company_name: { type: String, required: true },
  role: String,
  in_hand: Number,
  ctc: Number,
  skills: String,
}, { 
  timestamps: true,
  collection: "companies_proforma"  // 👈 use your existing collection
});

module.exports = mongoose.model("Company", companySchema);
