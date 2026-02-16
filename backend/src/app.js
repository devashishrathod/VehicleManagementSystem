import express from "express";
import cors from "cors";
import { authMiddleware } from "./middlewares/authMiddleware.js";

import authRoutes from "./routes/authRoutes.js";
import vehicleRoutes from "./routes/vehicleRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import maintenanceRoutes from "./routes/maintenanceRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import billRoutes from "./routes/billRoutes.js";
import invoiceRoutes from "./routes/invoiceRoutes.js";
import partRoutes from "./routes/partRoutes.js";

import "./models/index.js";

const app = express();

// Middleware
// CORS: allow any frontend origin
const corsOptions = {
  origin(origin, callback) {
    // Allow server-to-server tools (no origin) like Postman/curl
    if (!origin) return callback(null, true);
    // Reflect the requesting origin so credentials can still be used
    return callback(null, true);
  },
  credentials: true, // allow cookies/Authorization header
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));

// Handle preflight requests quickly
app.options(/.*/, cors(corsOptions));

// Parse JSON bodies
app.use(express.json());

app.use(express.json());

//Routes without authentication
app.use("/api/auth", authRoutes);

// Routes with authentication
app.use("/api", authMiddleware);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/maintenance", maintenanceRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/bills", billRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/parts", partRoutes);

// Redirect root to the Vercel frontend
app.get("/", (req, res) => {
  res.redirect(302, "https://vehicle-management-system-vms.vercel.app/");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

export default app;
