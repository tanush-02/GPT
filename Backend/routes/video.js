// Backend/routes/video.js
import express from "express";
import { v4 as uuidv4 } from "uuid";

const router = express.Router();

// Optional: simple in-memory rate limiting per IP (very small, prevents spam)
const rateLimitWindowMs = 60 * 1000; // 1 minute
const maxRequestsPerWindow = 10;
const requestCounts = new Map();

function cleanOldCounts() {
  // prune map occasionally to avoid memory growth (called on each request)
  const now = Date.now();
  for (const [ip, entry] of requestCounts.entries()) {
    if (now - entry.ts > 10 * rateLimitWindowMs) requestCounts.delete(ip);
  }
}

router.get("/create-room", (req, res) => {
  try {
    cleanOldCounts();
    const ip = req.ip || req.connection.remoteAddress || "unknown";
    const now = Date.now();
    const entry = requestCounts.get(ip) || { count: 0, ts: now };

    // Reset window if too old
    if (now - entry.ts > rateLimitWindowMs) {
      entry.count = 0;
      entry.ts = now;
    }

    entry.count += 1;
    requestCounts.set(ip, entry);

    if (entry.count > maxRequestsPerWindow) {
      return res.status(429).json({ error: "Too many requests. Slow down." });
    }

    // generate a reasonably short but unique room id (UUID v4)
    const roomId = uuidv4();

    // Optionally prefix for app-identification to avoid accidental collisions
    const fullRoomId = `sigmagpt-${roomId}`;

    return res.json({ roomId: fullRoomId });
  } catch (err) {
    console.error("[/api/video/create-room] error:", err);
    return res.status(500).json({ error: "Failed to create room" });
  }
});

export default router;
