const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  tech: String,
  link: String
});

const Project = mongoose.model("Project", ProjectSchema);

app.get("/api/projects", async (req, res) => {
  const projects = await Project.find();

  if (projects.length === 0) {
    await Project.insertMany([
      {
        title: "E-Commerce Website",
        description: "A shopping website with product listing and cart features.",
        tech: "HTML, CSS, JavaScript, Node.js",
        link: "#"
      },
      {
        title: "AI Fraud Detection",
        description: "Detects fake messages and online scam patterns.",
        tech: "Python, Machine Learning",
        link: "#"
      },
      {
        title: "Personal Portfolio",
        description: "Full-stack portfolio website to show skills and projects.",
        tech: "HTML, CSS, JS, Express, MongoDB",
        link: "#"
      }
    ]);
  }

  const allProjects = await Project.find();
  res.json(allProjects);
});

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;
  console.log("Contact Message:", name, email, message);
  res.json({ message: "Message received successfully!" });
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});