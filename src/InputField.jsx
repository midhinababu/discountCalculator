import { TextField } from "@mui/material";
import React from "react";

function InputField({ type, value, onChange,label }) {
  return (
    <div style={{ marginBottom: "20px", width: "400px" }}>
      <TextField
        fullWidth={true}
        id="standard-basic"
        label={label}
        variant="outlined"
        value={value}
        type={type}
        onChange={(e) => onChange(e)}
      />
    </div>
  );
}

export default InputField;
