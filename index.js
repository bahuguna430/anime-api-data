import express from "express";
import axios from "axios";

const app = express();
const PORT = 3000;
const LIMIT = 5;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

/* HOME: SEARCH + PAGINATION */
app.get("/", async (req, res) => {
  const search = req.query.search || "";
  const offset = parseInt(req.query.offset) || 0;

  let apiUrl = `https://kitsu.io/api/edge/anime?page[limit]=${LIMIT}&page[offset]=${offset}`;
  if (search) {
    apiUrl += `&filter[text]=${search}`;
  }

  try {
    const response = await axios.get(apiUrl);

    res.render("index", {
      animeList: response.data.data,
      links: response.data.links,
      search,
      offset,
      limit: LIMIT
    });
  } catch (err) {
    res.send("Error loading anime list");
  }
});

/* DETAILS PAGE */
app.get("/anime/:id", async (req, res) => {
  try {
    const response = await axios.get(
      `https://kitsu.io/api/edge/anime/${req.params.id}`
    );

    res.render("details", {
      anime: response.data.data
    });
  } catch (err) {
    res.send("Anime details not found");
  }
});

app.listen(PORT, () => {
  console.log(`Server running → http://localhost:${PORT}`);
});
