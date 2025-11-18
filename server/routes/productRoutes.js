import express from 'express';
// Import the specific functions from the controller
import { getProducts, getProductById } from '../controllers/productController.js';

const router = express.Router();

// Assign the controller functions to the routes
router.get("/", getProducts);

// Assign the controller function to the dynamic ID route
router.get("/:id", getProductById);

export default router;
