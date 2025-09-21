import express from "express";
import mysql from "mysql2/promise"; // for async/await
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = await mysql.createPool({
  host: "localhost",
  user: "root",      // XAMPP default user
  password: "",      // XAMPP default password
  database: "tourist_monitoring", // your DB name
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

console.log("Connected to MySQL");
app.get("/api/tourists", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM tourists ORDER BY created_at DESC");
  res.json(rows);
});

app.post("/api/tourists", async (req, res) => {
  const t = req.body;
  const [result] = await db.execute(`
    INSERT INTO tourists
    (blockchain_id, name, nationality, current_location_lat, current_location_lng,
     current_location_address, risk_score, status, health_info, emergency_contact_name, emergency_contact_phone)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    t.blockchain_id, t.name, t.nationality, t.current_location_lat, t.current_location_lng,
    t.current_location_address, t.risk_score, t.status, t.health_info, t.emergency_contact_name, t.emergency_contact_phone
  ]);
  res.status(201).json({ id: result.insertId });
});
app.get("/api/alerts", async (req, res) => {
  const [rows] = await db.query(`
    SELECT a.*, t.name AS tourist_name
    FROM alerts a
    LEFT JOIN tourists t ON a.tourist_id = t.id
    ORDER BY a.created_at DESC
  `);
  res.json(rows);
});

app.post("/api/alerts", async (req, res) => {
  const a = req.body;
  const [result] = await db.execute(`
    INSERT INTO alerts
    (tourist_id, alert_type, description, location_lat, location_lng, location_address, status, severity)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `, [a.tourist_id, a.alert_type, a.description, a.location_lat, a.location_lng, a.location_address, a.status, a.severity]);
  res.status(201).json({ id: result.insertId });
});
app.get("/api/emergency-cases", async (req, res) => {
  const [rows] = await db.query(`
    SELECT ec.*, t.name AS tourist_name
    FROM emergency_cases ec
    LEFT JOIN tourists t ON ec.tourist_id = t.id
    WHERE ec.status = 'active'
    ORDER BY ec.created_at DESC
  `);
  res.json(rows);
});

app.post("/api/emergency-cases", async (req, res) => {
  const e = req.body;
  const [result] = await db.execute(`
    INSERT INTO emergency_cases
    (tourist_id, case_type, description, last_known_location_lat, last_known_location_lng, last_known_location_address, status, assigned_officer_id, medical_info, priority)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    e.tourist_id, e.case_type, e.description, e.last_known_location_lat, e.last_known_location_lng, e.last_known_location_address,
    e.status, e.assigned_officer_id, e.medical_info, e.priority
  ]);
  res.status(201).json({ id: result.insertId });
});
app.get("/api/dashboard/stats", async (req, res) => {
  const [[activeTourists]] = await db.query(`SELECT COUNT(*) AS count FROM tourists WHERE status != 'emergency'`);
  const [[alertsToday]] = await db.query(`SELECT COUNT(*) AS count FROM alerts WHERE DATE(created_at) = CURDATE() AND status = 'open'`);
  const [[emergencyCalls]] = await db.query(`SELECT COUNT(*) AS count FROM emergency_cases WHERE status = 'active'`);
  const [[safeZones]] = await db.query(`SELECT COUNT(*) AS count FROM geo_fences WHERE is_safe_zone = 1`);
  const [[unsafeZones]] = await db.query(`SELECT COUNT(*) AS count FROM geo_fences WHERE is_safe_zone = 0`);

  res.json({
    activeTourists: activeTourists.count,
    alertsToday: alertsToday.count,
    emergencyCalls: emergencyCalls.count,
    safeZones: safeZones.count,
    unsafeZones: unsafeZones.count
  });
});
app.listen(5000, () => console.log("Server running on http://localhost:5000"));
