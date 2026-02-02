import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-f52474f8/health", (c) => {
  return c.json({ status: "ok" });
});

// POST /messages
app.post("/make-server-f52474f8/messages", async (c) => {
  try {
    const body = await c.req.json();
    const { name, message } = body;
    
    if (!name || !message) {
      return c.json({ error: "Name and message are required" }, 400);
    }

    const id = Date.now().toString();
    const newMessage = {
      id,
      type: 'message',
      name,
      text: message,
      timestamp: Date.now()
    };

    await kv.set(`message:${id}`, newMessage);

    return c.json(newMessage);
  } catch (error) {
    console.error("Error saving message:", error);
    return c.json({ error: "Internal Server Error" }, 500);
  }
});

// GET /messages
app.get("/make-server-f52474f8/messages", async (c) => {
  try {
    const messages = await kv.getByPrefix("message:");
    // Sort by timestamp descending (newest first)
    // Cast to any because the KV return type isn't generic
    messages.sort((a: any, b: any) => b.timestamp - a.timestamp);
    return c.json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error);
    return c.json({ error: "Internal Server Error" }, 500);
  }
});

Deno.serve(app.fetch);