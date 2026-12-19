
import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const SellActionWindow = ({ uid }) => {
  const { closeSellWindow } = useContext(GeneralContext);

  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSellClick = async () => {
    setError("");

    const quantity = Number(stockQuantity);
    const price = Number(stockPrice);

    if (!Number.isInteger(quantity) || quantity <= 0) {
      setError("Please enter a valid quantity.");
      return;
    }

    if (!Number.isFinite(price) || price <= 0) {
      setError("Please enter a valid stock price.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Authentication required. Please log in again.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "https://zerodha-clone-2-p3wc.onrender.com/newOrder",
        {
          name: uid,
          qty: quantity,
          price: price,
          mode: "SELL",
        },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      console.log("Sell order response:", response.data);
      closeSellWindow();
      alert("Sell order placed successfully!");

    } catch (err) {
      console.error("Sell order error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to place sell order. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  const handleCancelClick = () => {
    closeSellWindow();
  };

  return (
    <div className="container" id="sell-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              min="1"
              step="1"
              value={stockQuantity}
              onChange={(e) => setStockQuantity(e.target.value)}
            />
          </fieldset>

          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              min="0.01"
              step="0.05"
              value={stockPrice}
              onChange={(e) => setStockPrice(e.target.value)}
            />
          </fieldset>
        </div>
      </div>

      {error && (
        <p style={{ color: "red", margin: "10px 0" }}>
          {error}
        </p>
      )}

      <div className="buttons">
        <span>Margin required ₹140.65</span>

        <div>
          <Link
            to="#"
            className="btn btn-red"
            onClick={(e) => {
              e.preventDefault();
              if (!loading) handleSellClick();
            }}
          >
            {loading ? "Processing..." : "Sell"}
          </Link>

          <Link
            to="#"
            className="btn btn-grey"
            onClick={(e) => {
              e.preventDefault();
              handleCancelClick();
            }}
          >
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SellActionWindow;
