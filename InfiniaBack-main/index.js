require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { connection } = require("./config/db");
const { protectWrites } = require("./middleware/auth");

const { HomeHeroRouter } = require("./routes/home.hero.routes");
const { OfferingRouter } = require("./routes/offering.routes");
const { TestimonialRouter } = require("./routes/testinomial.routes");
const { AboutHeadRouter } = require("./routes/about.head.routes");
const { AboutExpertiseRouter } = require("./routes/about.expertise.routes");
const { AboutLastRouter } = require("./routes/about.last.routes");
const { BlogRouter } = require("./routes/blog.routes");
const { EcomagixRouter } = require("./routes/ecomagix.routes");
const { BrandsRouter } = require("./routes/brands.routes");
const { EventRouter } = require("./routes/event.routes");
const { LoginRouter } = require("./routes/Login.routes");
const { ProductRouter } = require("./routes/products.routes");
const { CarousalRouter } = require("./routes/carousal.routes");
const { RelatedProductorRouter } = require("./routes/relatedProduct.routes");
const { ClaymagixRouter } = require("./routes/claymagix.routes");
const { WoodmagixRouter } = require("./routes/woodmagix.routes");
const { SkyaceRouter } = require("./routes/skyace.routes");

const { ContactRouter } = require("./routes/contact.routes");

const app = express();

// CORS_ORIGINS="https://www.infiniaindia.com,https://infinia-admin.vercel.app"
const allowedOrigins = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);
app.use(cors({ origin: allowedOrigins.length ? allowedOrigins : true }));
app.use(express.json({ limit: "2mb" }));

app.get("/", (req, res) => res.send("Welcome to infinia"));
app.get("/health", (req, res) => res.json({ ok: true })); // wakes up Render

// Public GET (website), protected POST/PATCH/PUT/DELETE (admin)
app.use("/hero", protectWrites, HomeHeroRouter);
app.use("/offering", protectWrites, OfferingRouter);
app.use("/testimonial", protectWrites, TestimonialRouter);
app.use("/abouthead", protectWrites, AboutHeadRouter);
app.use("/aboutExpertise", protectWrites, AboutExpertiseRouter);
app.use("/aboutlast", protectWrites, AboutLastRouter);
app.use("/product", protectWrites, ProductRouter);
app.use("/blog", protectWrites, BlogRouter);
app.use("/ecomagix", protectWrites, EcomagixRouter);
app.use("/brands", protectWrites, BrandsRouter);
app.use("/events", protectWrites, EventRouter);
app.use("/carousal", protectWrites, CarousalRouter);
app.use("/related", protectWrites, RelatedProductorRouter);
app.use("/claymagix", protectWrites, ClaymagixRouter);
app.use("/woodmagix", protectWrites, WoodmagixRouter);
app.use("/skyace", protectWrites, SkyaceRouter);

app.use("/login", LoginRouter);   // per-route protection inside
app.use("/form", ContactRouter);  // POST public, GET /formdata protected

app.use((req, res) => res.status(404).json({ msg: `Route not found: ${req.method} ${req.originalUrl}` }));

const port = process.env.PORT || 8080;
app.listen(port, async () => {
  await connection;
  console.log(`server is running at port ${port}`);
});
