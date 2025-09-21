import z from "zod";

// Tourist schemas
export const TouristSchema = z.object({
  id: z.number(),
  blockchain_id: z.string().nullable(),
  name: z.string(),
  nationality: z.string().nullable(),
  current_location_lat: z.number().nullable(),
  current_location_lng: z.number().nullable(),
  current_location_address: z.string().nullable(),
  risk_score: z.number().default(0),
  status: z.enum(['safe', 'alert', 'emergency']).default('safe'),
  health_info: z.string().nullable(),
  emergency_contact_name: z.string().nullable(),
  emergency_contact_phone: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const CreateTouristSchema = TouristSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

// Alert schemas
export const AlertSchema = z.object({
  id: z.number(),
  tourist_id: z.number().nullable(),
  alert_type: z.enum(['geo_fence_breach', 'sos_button', 'missing_tourist', 'medical_emergency']),
  description: z.string().nullable(),
  location_lat: z.number().nullable(),
  location_lng: z.number().nullable(),
  location_address: z.string().nullable(),
  status: z.enum(['open', 'resolved', 'dismissed']).default('open'),
  severity: z.enum(['low', 'medium', 'high', 'critical']).default('medium'),
  created_at: z.string(),
  updated_at: z.string(),
});

export const CreateAlertSchema = AlertSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

// Emergency case schemas
export const EmergencyCaseSchema = z.object({
  id: z.number(),
  tourist_id: z.number().nullable(),
  case_type: z.enum(['medical', 'missing_person', 'accident', 'crime', 'natural_disaster']),
  description: z.string().nullable(),
  last_known_location_lat: z.number().nullable(),
  last_known_location_lng: z.number().nullable(),
  last_known_location_address: z.string().nullable(),
  status: z.enum(['active', 'resolved', 'dispatched']).default('active'),
  assigned_officer_id: z.string().nullable(),
  medical_info: z.string().nullable(),
  priority: z.enum(['low', 'medium', 'high', 'critical']).default('high'),
  created_at: z.string(),
  updated_at: z.string(),
});

export const CreateEmergencyCaseSchema = EmergencyCaseSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

// Geo-fence schemas
export const GeoFenceSchema = z.object({
  id: z.number(),
  name: z.string(),
  zone_type: z.enum(['tourist_area', 'restricted_zone', 'emergency_zone', 'safe_zone']),
  boundary_coords: z.string(), // JSON string of coordinate array
  is_safe_zone: z.boolean().default(true),
  created_at: z.string(),
  updated_at: z.string(),
});

// Dashboard stats type
export const DashboardStatsSchema = z.object({
  activeTourists: z.number(),
  alertsToday: z.number(),
  emergencyCalls: z.number(),
  safeZones: z.number(),
  unsafeZones: z.number(),
});

// Type exports
export type Tourist = z.infer<typeof TouristSchema>;
export type CreateTourist = z.infer<typeof CreateTouristSchema>;
export type Alert = z.infer<typeof AlertSchema>;
export type CreateAlert = z.infer<typeof CreateAlertSchema>;
export type EmergencyCase = z.infer<typeof EmergencyCaseSchema>;
export type CreateEmergencyCase = z.infer<typeof CreateEmergencyCaseSchema>;
export type GeoFence = z.infer<typeof GeoFenceSchema>;
export type DashboardStats = z.infer<typeof DashboardStatsSchema>;
