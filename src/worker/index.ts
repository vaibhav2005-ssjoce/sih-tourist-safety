import { Env, Hono } from "hono";
import { cors } from "hono/cors";
import { zValidator } from "@hono/zod-validator";
import {
  authMiddleware,
  getOAuthRedirectUrl,
  exchangeCodeForSessionToken,
  deleteSession,
  MOCHA_SESSION_TOKEN_COOKIE_NAME,
} from "@getmocha/users-service/backend";
import { getCookie, setCookie } from "hono/cookie";
import {
  CreateTouristSchema,
  CreateAlertSchema,
  CreateEmergencyCaseSchema,
} from "@/shared/types";

const app = new Hono<{ Bindings: Env }>();

app.use("*", cors());

// Auth endpoints
app.get('/api/oauth/google/redirect_url', async (c) => {
  const redirectUrl = await getOAuthRedirectUrl('google', {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  return c.json({ redirectUrl }, 200);
});

app.post("/api/sessions", async (c) => {
  const body = await c.req.json();

  if (!body.code) {
    return c.json({ error: "No authorization code provided" }, 400);
  }

  const sessionToken = await exchangeCodeForSessionToken(body.code, {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: true,
    maxAge: 60 * 24 * 60 * 60, // 60 days
  });

  return c.json({ success: true }, 200);
});

app.get("/api/users/me", authMiddleware, async (c) => {
  return c.json(c.get("user"));
});

app.get('/api/logout', async (c) => {
  const sessionToken = getCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME);

  if (typeof sessionToken === 'string') {
    await deleteSession(sessionToken, {
      apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
      apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
    });
  }

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, '', {
    httpOnly: true,
    path: '/',
    sameSite: 'none',
    secure: true,
    maxAge: 0,
  });

  return c.json({ success: true }, 200);
});

// Dashboard stats endpoint
app.get("/api/dashboard/stats", authMiddleware, async (c) => {
  try {
    // Get active tourists count
    const activeTouristsResult = await c.env.DB.prepare(
      "SELECT COUNT(*) as count FROM tourists WHERE status != 'emergency'"
    ).first();

    // Get alerts today count
    const alertsTodayResult = await c.env.DB.prepare(
      "SELECT COUNT(*) as count FROM alerts WHERE DATE(created_at) = DATE('now') AND status = 'open'"
    ).first();

    // Get emergency calls count
    const emergencyCallsResult = await c.env.DB.prepare(
      "SELECT COUNT(*) as count FROM emergency_cases WHERE status = 'active'"
    ).first();

    // Get safe/unsafe zones count
    const safeZonesResult = await c.env.DB.prepare(
      "SELECT COUNT(*) as count FROM geo_fences WHERE is_safe_zone = 1"
    ).first();

    const unsafeZonesResult = await c.env.DB.prepare(
      "SELECT COUNT(*) as count FROM geo_fences WHERE is_safe_zone = 0"
    ).first();

    const stats = {
      activeTourists: activeTouristsResult?.count || 0,
      alertsToday: alertsTodayResult?.count || 0,
      emergencyCalls: emergencyCallsResult?.count || 0,
      safeZones: safeZonesResult?.count || 0,
      unsafeZones: unsafeZonesResult?.count || 0,
    };

    return c.json(stats);
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return c.json({ error: "Failed to fetch dashboard stats" }, 500);
  }
});

// Recent alerts endpoint
app.get("/api/alerts/recent", authMiddleware, async (c) => {
  try {
    const { results } = await c.env.DB.prepare(`
      SELECT a.*, t.name as tourist_name 
      FROM alerts a 
      LEFT JOIN tourists t ON a.tourist_id = t.id 
      WHERE a.status = 'open' 
      ORDER BY a.created_at DESC 
      LIMIT 10
    `).all();

    return c.json(results);
  } catch (error) {
    console.error("Error fetching recent alerts:", error);
    return c.json({ error: "Failed to fetch recent alerts" }, 500);
  }
});

// Tourists endpoints
app.get("/api/tourists", authMiddleware, async (c) => {
  try {
    const { results } = await c.env.DB.prepare(
      "SELECT * FROM tourists ORDER BY created_at DESC"
    ).all();

    return c.json(results);
  } catch (error) {
    console.error("Error fetching tourists:", error);
    return c.json({ error: "Failed to fetch tourists" }, 500);
  }
});

app.post("/api/tourists", authMiddleware, zValidator("json", CreateTouristSchema), async (c) => {
  try {
    const tourist = c.req.valid("json");
    
    const result = await c.env.DB.prepare(`
      INSERT INTO tourists (blockchain_id, name, nationality, current_location_lat, current_location_lng, 
        current_location_address, risk_score, status, health_info, emergency_contact_name, emergency_contact_phone)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      tourist.blockchain_id,
      tourist.name,
      tourist.nationality,
      tourist.current_location_lat,
      tourist.current_location_lng,
      tourist.current_location_address,
      tourist.risk_score,
      tourist.status,
      tourist.health_info,
      tourist.emergency_contact_name,
      tourist.emergency_contact_phone
    ).run();

    return c.json({ id: result.meta.last_row_id }, 201);
  } catch (error) {
    console.error("Error creating tourist:", error);
    return c.json({ error: "Failed to create tourist" }, 500);
  }
});

// Alerts endpoints
app.get("/api/alerts", authMiddleware, async (c) => {
  try {
    const { results } = await c.env.DB.prepare(`
      SELECT a.*, t.name as tourist_name 
      FROM alerts a 
      LEFT JOIN tourists t ON a.tourist_id = t.id 
      ORDER BY a.created_at DESC
    `).all();

    return c.json(results);
  } catch (error) {
    console.error("Error fetching alerts:", error);
    return c.json({ error: "Failed to fetch alerts" }, 500);
  }
});

app.post("/api/alerts", authMiddleware, zValidator("json", CreateAlertSchema), async (c) => {
  try {
    const alert = c.req.valid("json");
    
    const result = await c.env.DB.prepare(`
      INSERT INTO alerts (tourist_id, alert_type, description, location_lat, location_lng, 
        location_address, status, severity)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      alert.tourist_id,
      alert.alert_type,
      alert.description,
      alert.location_lat,
      alert.location_lng,
      alert.location_address,
      alert.status,
      alert.severity
    ).run();

    return c.json({ id: result.meta.last_row_id }, 201);
  } catch (error) {
    console.error("Error creating alert:", error);
    return c.json({ error: "Failed to create alert" }, 500);
  }
});

// Emergency cases endpoints
app.get("/api/emergency-cases", authMiddleware, async (c) => {
  try {
    const { results } = await c.env.DB.prepare(`
      SELECT ec.*, t.name as tourist_name 
      FROM emergency_cases ec 
      LEFT JOIN tourists t ON ec.tourist_id = t.id 
      WHERE ec.status = 'active'
      ORDER BY ec.created_at DESC
    `).all();

    return c.json(results);
  } catch (error) {
    console.error("Error fetching emergency cases:", error);
    return c.json({ error: "Failed to fetch emergency cases" }, 500);
  }
});

app.post("/api/emergency-cases", authMiddleware, zValidator("json", CreateEmergencyCaseSchema), async (c) => {
  try {
    const emergencyCase = c.req.valid("json");
    
    const result = await c.env.DB.prepare(`
      INSERT INTO emergency_cases (tourist_id, case_type, description, last_known_location_lat, 
        last_known_location_lng, last_known_location_address, status, assigned_officer_id, 
        medical_info, priority)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      emergencyCase.tourist_id,
      emergencyCase.case_type,
      emergencyCase.description,
      emergencyCase.last_known_location_lat,
      emergencyCase.last_known_location_lng,
      emergencyCase.last_known_location_address,
      emergencyCase.status,
      emergencyCase.assigned_officer_id,
      emergencyCase.medical_info,
      emergencyCase.priority
    ).run();

    return c.json({ id: result.meta.last_row_id }, 201);
  } catch (error) {
    console.error("Error creating emergency case:", error);
    return c.json({ error: "Failed to create emergency case" }, 500);
  }
});

export default app;
