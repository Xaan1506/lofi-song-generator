import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.post("/generate-lofi", async (req, res) => {
  const { mood } = req.body;

  try {
    const openaiRes = await fetch("https://api.openai.com/v1/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "text-davinci-003",
        prompt: `Describe a lofi track for mood: ${mood}`,
        max_tokens: 50,
      }),
    });
    const openaiData = await openaiRes.json();
    const description = openaiData.choices[0].text.trim();

    // Example Spotify embed (static for now)
    const trackUrl = "https://open.spotify.com/embed/playlist/37i9dQZF1DX9RwfGbeGQwP";

    // Unsplash image
    const imgRes = await fetch(`https://api.unsplash.com/photos/random?query=${mood}&client_id=${process.env.UNSPLASH_API_KEY}`);
    const imgData = await imgRes.json();

    res.json({
      trackUrl,
      description,
      imageUrl: imgData.urls.small,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(5000, () => console.log("✅ Backend running on http://localhost:5000"));
