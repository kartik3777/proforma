const mongoose = require('mongoose')
const express = require('express')
const dotenv = require('dotenv')
dotenv.config({path:'./.env'})
const cors = require ('cors')
const Company = require("./model/company");
const placementsRoutes = require("./routes/placements");

app = express()
app.use(cors( {
    origin : '*',
    methods:["GET", "POST","PUT", "PATCH", "DELETE"],
    credentials: true
}))
app.use(express.json())

const DB = process.env.MONGO_DB_CONNECTION_STRING
mongoose.connect(DB)
    .then(con=>{
        console.log("connected to mongoDB")
    })
    .catch(err => {
        console.log(`error connecting to db ${err}`)
    })

app.get('/',(req,res)=>{
    res.status(200).json({
        message: "Api is working,"
    })
})

// 📥 CREATE
app.post("/add", async (req, res) => {
  try {
    const company = new Company(req.body);
    const saved = await company.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 📤 READ all
app.get("/data", async (req, res) => {
  const data = await Company.find();
  res.json(data);
});

// 🔍 READ one
app.get("/data/:id", async (req, res) => {
  const doc = await Company.findById(req.params.id);
  res.json(doc);
});

// ✏️ UPDATE
app.put("/data/:id", async (req, res) => {
  const updated = await Company.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// 🗑️ DELETE
app.delete("/data/:id", async (req, res) => {
  await Company.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

app.use("/api/placements/y22", placementsRoutes);

const port = process.env.PORT ||5000   
app.listen(port,()=>{
    console.log(`App running on http://localhost:${port}`)
})

module.exports = app;

