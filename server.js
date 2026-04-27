import express from "express";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const APOLLO_API_KEY = process.env.APOLLO_API_KEY;

// ------------------------------
// Health Check
// ------------------------------
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Apollo MCP Server Running"
  });
});

// ------------------------------
// People Search
// ------------------------------
app.post("/people-search", async (req, res) => {
  try {
    const { job_title, location } = req.body;

    const response = await axios.post(
      "https://api.apollo.io/v1/mixed_people/search",
      {
        person_titles: [job_title],
        person_locations: [location],
        page: 1,
        per_page: 10
      },
      {
        headers: {
          "Content-Type": "application/json",
          "X-Api-Key": APOLLO_API_KEY
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    console.log(error.response?.data || error.message);

    res.status(500).json({
      error: "People search failed"
    });
  }
});

// ------------------------------
// Organization Search
// ------------------------------
app.post("/organization-search", async (req, res) => {
  try {
    const { company_name } = req.body;

    const response = await axios.post(
      "https://api.apollo.io/v1/organizations/search",
      {
        q_organization_name: company_name
      },
      {
        headers: {
          "Content-Type": "application/json",
          "X-Api-Key": APOLLO_API_KEY
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    console.log(error.response?.data || error.message);

    res.status(500).json({
      error: "Organization search failed"
    });
  }
});

// ------------------------------
// Get Person Email
// ------------------------------
app.post("/get-email", async (req, res) => {
  try {
    const { linkedin_url } = req.body;

    const response = await axios.post(
      "https://api.apollo.io/v1/people/match",
      {
        linkedin_url: linkedin_url
      },
      {
        headers: {
          "Content-Type": "application/json",
          "X-Api-Key": APOLLO_API_KEY
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    console.log(error.response?.data || error.message);

    res.status(500).json({
      error: "Email fetch failed"
    });
  }
});

// ------------------------------
app.listen(PORT, () => {
  console.log(`Apollo MCP Server running on port ${PORT}`);
});