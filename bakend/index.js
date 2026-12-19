
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const { Signup, Login } = require("./Controllers/AuthController");
const { userVerification } = require("./Middlewares/AuthMiddleware");

const HoldingsModel = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");

const app = express();
const PORT = process.env.PORT || 3002;

app.use(
  cors({
    origin: [
      "https://zerodha-clone-x9fk.vercel.app",
      "https://zerodha-clone-qa42-five.vercel.app",
      "http://localhost:3000",
      "http://localhost:3001",
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// Health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Zerodha Clone API is running",
  });
});

// Get all holdings
app.get("/allHoldings", async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({});
    res.status(200).json(allHoldings);
  } catch (error) {
    console.error("Holdings error:", error);
    res.status(500).json({ success: false, message: "Unable to fetch holdings" });
  }
});

// Get all positions
app.get("/allPositions", async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({});
    res.status(200).json(allPositions);
  } catch (error) {
    console.error("Positions error:", error);
    res.status(500).json({ success: false, message: "Unable to fetch positions" });
  }
});

// Place a new authenticated order
app.post("/newOrder", userVerification, async (req, res) => {
  try {
    const { name, qty, price, mode } = req.body;

    if (!name || !String(name).trim()) {
      return res.status(400).json({
        success: false,
        message: "Stock name is required",
      });
    }

    if (!Number.isInteger(Number(qty)) || Number(qty) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be a positive integer",
      });
    }

    if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Price must be greater than zero",
      });
    }

    if (!["BUY", "SELL"].includes(mode)) {
      return res.status(400).json({
        success: false,
        message: "Order mode must be BUY or SELL",
      });
    }

    const newOrder = await OrdersModel.create({
      userId: req.user._id,
      name: String(name).trim(),
      qty: Number(qty),
      price: Number(price),
      mode,
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order: newOrder,
    });
  } catch (error) {
    console.error("New order error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to place order",
    });
  }
});

// Get orders belonging to the authenticated user
app.get("/allOrders", userVerification, async (req, res) => {
  try {
    const allOrders = await OrdersModel.find({
      userId: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      orders: allOrders,
    });
  } catch (error) {
    console.error("Fetch orders error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to fetch orders",
    });
  }
});

// Authentication routes
app.post("/signup", Signup);
app.post("/login", Login);

const startServer = async () => {
  try {
    if (!process.env.MONGO_URL) {
      throw new Error("MONGO_URL is not configured");
    }

    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`App started on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();

