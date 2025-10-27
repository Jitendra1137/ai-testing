// routes/adminRoutes.js
import express from "express";
import { authenticateToken, requireRole } from "../middleware/auth.js";
import {
  getAdminStats,
  getAllUsers,
  updateUser,
  deleteUser,
  activateUser,
  deactivateUser,
  getAllReviews,
  getAllPayments,
  getAllBusinesses,
  updateSettings,
  getSettings,
} from "../controllers/adminController.js";

const router = express.Router();
router.use(authenticateToken);
router.use(requireRole(["admin"]));

// Dashboard stats
router.get("/stats", getAdminStats);

// User management
router.get("/users", getAllUsers);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);
router.post("/users/:id/activate", activateUser);
router.post("/users/:id/deactivate", deactivateUser);

// Other resources
router.get("/reviews", getAllReviews);
router.get("/payments", getAllPayments);
router.get("/businesses", getAllBusinesses);

// Settings
router.get("/settings", getSettings);
router.put("/settings", updateSettings);

export default router;