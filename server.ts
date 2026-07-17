import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize GoogleGenAI SDK with server-side API Key
// We use 'aistudio-build' as the User-Agent header for telemetry.
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parser settings for high-payload support (like base64 imagery)
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ extended: true, limit: "50mb" }));

  // Helper to check if API key is set
  const checkApiKey = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "Missing Gemini API Key",
        details: "The server requires a GEMINI_API_KEY environment variable. Please make sure to configure it in the Secrets panel in AI Studio UI.",
      });
    }
    next();
  };

  // --- API ROUTE: CUSTOM DISH BUILDER ---
  app.post("/api/gemini/generate-dish", checkApiKey, async (req, res) => {
    try {
      const { description, flavor, course, dietary, style } = req.body;

      const prompt = `
        You are an elite Michelin-star executive chef at "Taste Haven".
        Create a beautiful, culinary-masterpiece dish based on the following user preferences:
        - Customer Description: "${description || "Something experimental and mouthwatering"}"
        - Primary Flavor Tone: "${flavor || "balanced"}"
        - Course: "${course || "Main Course"}"
        - Dietary Restrictions: "${dietary || "none"}"
        - Culinary Style: "${style || "modern gastronomy"}"

        Design a comprehensive dish with:
        1. A sophisticated and elegant name
        2. A descriptive, poetic culinary description suitable for a luxury menu
        3. A detailed breakdown of unique ingredients (with focus on premium organic items)
        4. Chef's Tasting and Culinary Notes (texture profiles, fragrance, visual styling)
        5. Calculated Price (rationalized in USD, e.g., $18.00 to $45.00)
        6. Estimated Nutritional Values (Calories, Protein, Carbs, Fats)
        7. Recommended premium beverage pairings (wine, mocktail, or craft beer)
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are Taste Haven's Culinary Intelligence engine. You always output responses in strict, raw JSON matching the requested schema without any markdown wrapping (do not use ```json wrappers).",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              price: { type: Type.NUMBER },
              dietaryBadges: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              ingredients: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              chefNotes: { type: Type.STRING },
              nutrition: {
                type: Type.OBJECT,
                properties: {
                  calories: { type: Type.INTEGER },
                  protein: { type: Type.STRING },
                  carbs: { type: Type.STRING },
                  fat: { type: Type.STRING },
                },
                required: ["calories", "protein", "carbs", "fat"],
              },
              beveragePairing: { type: Type.STRING },
            },
            required: [
              "name",
              "description",
              "price",
              "dietaryBadges",
              "ingredients",
              "chefNotes",
              "nutrition",
              "beveragePairing",
            ],
          },
        },
      });

      const responseText = response.text || "{}";
      const cleanedJson = responseText.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
      const parsedData = JSON.parse(cleanedJson);

      res.json(parsedData);
    } catch (error: any) {
      console.error("Error generating custom dish:", error);
      res.status(500).json({ error: "Failed to generate custom dish", details: error.message });
    }
  });

  // --- API ROUTE: STUDIO MEAL IMAGE GENERATION ---
  app.post("/api/gemini/generate-dish-image", checkApiKey, async (req, res) => {
    try {
      const { prompt, model, aspectRatio, imageSize } = req.body;

      // Select valid model or default to gemini-3.1-flash-image
      // Available image models: 'gemini-3.1-flash-image' or 'gemini-3-pro-image-preview' / 'gemini-3-pro-image'
      // The user request specified using 'gemini-3-pro-image-preview' for studio quality.
      const chosenModel = model || "gemini-3.1-flash-image";
      const chosenAspectRatio = aspectRatio || "1:1";
      const chosenSize = imageSize || "1K";

      console.log(`Generating image. Model: ${chosenModel}, Ratio: ${chosenAspectRatio}, Size: ${chosenSize}`);

      const fullPrompt = `Gourmet food photography, Michelin-star level presentation, beautiful lighting, cinematic shallow depth of field, appetizing, close-up, high-end restaurant styling: ${prompt}`;

      const response = await ai.models.generateContent({
        model: chosenModel,
        contents: {
          parts: [
            {
              text: fullPrompt,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: chosenAspectRatio,
            imageSize: chosenSize,
          },
        },
      });

      let base64Image = "";
      if (response.candidates && response.candidates[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            base64Image = part.inlineData.data;
            break;
          }
        }
      }

      if (!base64Image) {
        throw new Error("No image data returned from Gemini API");
      }

      res.json({ imageUrl: `data:image/png;base64,${base64Image}` });
    } catch (error: any) {
      console.error("Error generating dish image:", error);
      res.status(500).json({ error: "Failed to generate image of the custom dish", details: error.message });
    }
  });

  // --- API ROUTE: STAFF REVIEWS ANALYSIS & RESPONSE DRAFT ---
  app.post("/api/gemini/analyze-feedback", checkApiKey, async (req, res) => {
    try {
      const { reviews } = req.body;

      if (!reviews || !Array.isArray(reviews)) {
        return res.status(400).json({ error: "Invalid reviews list" });
      }

      const prompt = `
        You are the General Manager at Taste Haven. Analyze these customer reviews and provide insights.
        Reviews to analyze:
        ${JSON.stringify(reviews)}

        Generate:
        1. A high-level sentiment analysis (Positive %, Neutral %, Negative %)
        2. Key themes mentioned (e.g., Service, Food Quality, Ambiance, Price)
        3. Constructive recommendations for the kitchen/front-of-house staff
        4. A polite, professional, and personalized draft response for each review
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              sentimentDistribution: {
                type: Type.OBJECT,
                properties: {
                  positive: { type: Type.INTEGER },
                  neutral: { type: Type.INTEGER },
                  negative: { type: Type.INTEGER },
                },
                required: ["positive", "neutral", "negative"],
              },
              keyThemes: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              staffActionPoints: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              draftResponses: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    reviewerName: { type: Type.STRING },
                    stars: { type: Type.INTEGER },
                    draftText: { type: Type.STRING },
                  },
                  required: ["reviewerName", "stars", "draftText"],
                },
              },
            },
            required: ["sentimentDistribution", "keyThemes", "staffActionPoints", "draftResponses"],
          },
        },
      });

      const responseText = response.text || "{}";
      const cleanedJson = responseText.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
      res.json(JSON.parse(cleanedJson));
    } catch (error: any) {
      console.error("Error analyzing reviews:", error);
      res.status(500).json({ error: "Failed to analyze reviews", details: error.message });
    }
  });

  // --- API ROUTE: EVENT BANQUET PLANNER ---
  app.post("/api/gemini/plan-dinner", checkApiKey, async (req, res) => {
    try {
      const { eventType, guests, dietPreferences, budgetTier } = req.body;

      const prompt = `
        You are the Luxury Banquet Coordinator at "Taste Haven" restaurant.
        Create a custom event menu and structure for a banquet or gathering:
        - Event Type: ${eventType}
        - Number of Guests: ${guests}
        - Diet/Preferences: ${dietPreferences || "None"}
        - Budget Tier: ${budgetTier || "Premium"}

        Provide:
        1. A beautiful event-themed package name
        2. A curated 4-course menu (Amuse-Bouche, Starter, Entrée, Dessert) specifically suited to this profile
        3. A wine/beverage flight recommendation for the event
        4. Staff hosting recommendations (such as table setting mood, flower choices, background music recommendation)
        5. A breakdown of the total estimated cost (including 18% gratuity and venue hire)
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              packageName: { type: Type.STRING },
              fourCourseMenu: {
                type: Type.OBJECT,
                properties: {
                  amuseBouche: { type: Type.STRING },
                  starter: { type: Type.STRING },
                  entree: { type: Type.STRING },
                  dessert: { type: Type.STRING },
                },
                required: ["amuseBouche", "starter", "entree", "dessert"],
              },
              beverageFlight: { type: Type.STRING },
              stylingAmbiance: {
                type: Type.OBJECT,
                properties: {
                  decor: { type: Type.STRING },
                  music: { type: Type.STRING },
                  lighting: { type: Type.STRING },
                },
                required: ["decor", "music", "lighting"],
              },
              costBreakdown: {
                type: Type.OBJECT,
                properties: {
                  perGuestCost: { type: Type.NUMBER },
                  venueFee: { type: Type.NUMBER },
                  estimatedTotal: { type: Type.NUMBER },
                },
                required: ["perGuestCost", "venueFee", "estimatedTotal"],
              },
            },
            required: [
              "packageName",
              "fourCourseMenu",
              "beverageFlight",
              "stylingAmbiance",
              "costBreakdown",
            ],
          },
        },
      });

      const responseText = response.text || "{}";
      const cleanedJson = responseText.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
      res.json(JSON.parse(cleanedJson));
    } catch (error: any) {
      console.error("Error planning dinner:", error);
      res.status(500).json({ error: "Failed to plan dinner party", details: error.message });
    }
  });

  // --- INTEGRATE VITE FOR SPA FLOW ---
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
