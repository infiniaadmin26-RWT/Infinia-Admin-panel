// Backend base URL. Override with VITE_API_URL (see .env.example).
export const API_BASE = (import.meta.env.VITE_API_URL || "https://infiniaback.onrender.com").replace(/\/$/, "");

// Slugs must match what the public website requests (/product/<slug>).
export const PRODUCT_CATEGORIES = [
  { value: "door-frames", label: "Doors & Door Frames" },
  { value: "flyash-brick-pallets", label: "Fly Ash Brick Pallets" },
  { value: "boards-panels", label: "Boards & Panels" },
  { value: "shuttering-formwork", label: "Shuttering & Formwork" },
  { value: "roofing-tiles", label: "Roofing Tiles" },
  { value: "flooring-tiles", label: "Terracotta Flooring Tiles" },
  { value: "jalis", label: "Jalis" },
  { value: "furniture", label: "Furniture" },
  { value: "bricks", label: "Hollow Clay Bricks" },
];
