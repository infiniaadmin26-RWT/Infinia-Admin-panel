import { useEffect, useState } from "react";
import axios from "axios";

// Backend base URL. Set REACT_APP_API_URL (see .env.example) to change it.
export const API_BASE = (
  process.env.REACT_APP_API_URL || "https://infiniaback.onrender.com"
).replace(/\/$/, "");

const CACHE_PREFIX = "infinia:v2:";
const inflight = {};
const mem = {};

// Backend answers are either [..] or { data: [..] } or { data: {..} }
export const toList = (body) => {
  if (Array.isArray(body)) return body;
  if (body && Array.isArray(body.data)) return body.data;
  if (body && body.data && typeof body.data === "object") return [body.data];
  return [];
};

const readCache = (path) => {
  if (mem[path]) return mem[path];
  try {
    const raw = window.localStorage.getItem(CACHE_PREFIX + path);
    if (raw) {
      mem[path] = JSON.parse(raw);
      return mem[path];
    }
  } catch (e) {
    /* storage unavailable */
  }
  return null;
};

const writeCache = (path, list) => {
  mem[path] = list;
  try {
    window.localStorage.setItem(CACHE_PREFIX + path, JSON.stringify(list));
  } catch (e) {
    /* storage full / unavailable */
  }
};

export const fetchList = (path) => {
  if (inflight[path]) return inflight[path];
  inflight[path] = axios
    .get(API_BASE + path, { timeout: 60000 }) // Render free tier can need ~30-60s to wake
    .then((res) => {
      const list = toList(res.data);
      writeCache(path, list);
      return list;
    })
    .finally(() => {
      delete inflight[path];
    });
  return inflight[path];
};

// Wake the backend early (Render free plan sleeps when idle).
export const warmUpBackend = () => {
  try {
    fetch(API_BASE + "/health", { mode: "cors" }).catch(() => {});
  } catch (e) {
    /* ignore */
  }
};

/**
 * useApi("/blog") -> array of documents.
 * Shows the last cached response instantly, then refreshes from the server.
 * Returns [] until data exists, so components fall back to built-in content:
 * `list.length ? list : fallback`.
 */
export const useApi = (path) => {
  const [list, setList] = useState(() => (path && readCache(path)) || []);

  useEffect(() => {
    if (!path) return undefined;
    let alive = true;
    fetchList(path)
      .then((fresh) => {
        if (alive) setList(fresh);
      })
      .catch((err) => console.warn("API request failed:", path, err.message));
    return () => {
      alive = false;
    };
  }, [path]);

  return list;
};

// First document of a collection (hero, offering ... are single documents).
export const useApiFirst = (path) => {
  const list = useApi(path);
  return list.length ? list[0] : null;
};

// ---- Product pages (Admin > Products) -------------------------------------
const PRODUCT_FIELDS = [
  ["orderQantity", "Minimum Order Quantity"], ["color", "Color"], ["material", "Material"],
  ["shape", "Shape"], ["size", "Size"], ["laminated", "Laminated"], ["Thickness", "Thickness"],
  ["CountryOfOrigin", "Country of Origin"], ["SurfaceFinish", "Surface Finish"], ["type", "Type"],
  ["gradeOfMaterial", "Grade Of Material"], ["UsageApplication", "Usage/Application"],
  ["Position", "Position"], ["ProductType", "Product Type"], ["Feature", "Feature"],
  ["Weight", "Weight"], ["Dimensions", "Dimensions"], ["Durability", "Resistance Durability"],
  ["EcoFriendly", "Eco Friendly"], ["Pattern", "Pattern"], ["Coverage", "Coverage"],
];

/**
 * useProductPage("door-frames") -> { title, description, features[], images[], pdf }
 * Everything is empty until the admin has created a product for that category,
 * so pages can do: `pf.title || "built-in title"`.
 */
export const useProductPage = (category) => {
  const p = useApiFirst("/product/" + category);
  if (!p) return { title: "", description: "", features: [], images: [], pdf: "" };
  return {
    title: p.title || "",
    description: p.description || "",
    features: PRODUCT_FIELDS.filter(([key]) => p[key]).map(([key, label]) => ({
      name: label,
      description: p[key],
    })),
    images: [p.image1, p.image2, p.image3, p.image4].filter(Boolean),
    pdf: p.pdffile || p.pdflink || "",
  };
};
