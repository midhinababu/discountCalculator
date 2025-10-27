import React, { useState } from "react";
import { Button, TextField } from "@mui/material";
import InputField from "./InputField";

function DiscountCalculator() {
  const [amount, setAmount] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [result, setResult] = useState(0);
  const onAmountChange = (e) => {
    setAmount(e.target.value);
  };

  const onDiscountChange = (e) => {
    setDiscount(e.target.value);
  };

  const calculateDiscount = (amount, discount) => {
    const result = (amount - amount * (discount / 100)).toFixed(2);
    console.log(result);
    setResult(result);
  };

  const resetAmount = () => {
    setAmount(0);
    setDiscount(0);
    setResult(0)
  };
  return (
    <div
      style={{
        width: "50%",
        border: "1px solid grey",
        padding: "20px",
        borderRadius: 10,
        backgroundColor: "white",
        paddingTop: "50px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
        }}
      >
        <div>
          <img
            src="https://cdn-icons-png.flaticon.com/256/4660/4660423.png"
            alt=""
          />
        </div>
        <div>
          <InputField
            type="number"
            value={amount}
            onChange={onAmountChange}
            label="Amount(₹)"
          />
          <InputField
            type="number"
            value={discount}
            onChange={onDiscountChange}
            label="Discount(%)"
          />
      

      <div
        style={{
          marginTop: "50px",
          display: "flex",
          justifyContent: "space-around",
        }}
      >
        <Button
          variant="contained"
          onClick={() => calculateDiscount(amount, discount)}
        >
          Calculate Discount
        </Button>

        <Button variant="contained" onClick={() => resetAmount()}>
          Reset
        </Button>
      </div>
  </div>

      </div>
      <div
        style={{
          marginBottom: "20px",
          display: "flex",
          justifyContent: "center",
          fontSize: "70px",
        }}
      >
        <span>{result}</span>
      </div>
    </div>
  );
}

export default DiscountCalculator;
