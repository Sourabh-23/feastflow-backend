const { z } = require("zod");

const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().toLowerCase(),
  phone: z.string().trim().min(10).max(15).optional(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(72),
  role: z.enum(["CUSTOMER", "RESTAURANT_OWNER", "DELIVERY_PARTNER"]).default("CUSTOMER"),
});

const loginSchema = z.object({
  email: z.email().toLowerCase(),
  password: z.string().min(1),
});

module.exports = { registerSchema, loginSchema };