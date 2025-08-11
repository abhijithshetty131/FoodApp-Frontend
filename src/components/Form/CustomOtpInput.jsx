// You can place this in a new file, e.g., src/components/Form/CustomOtpInput.jsx
import React, { useRef } from "react";

const CustomOtpInput = ({ length = 6, value, onChange }) => {
  const inputs = useRef([]);

  const handleChange = (e, idx) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    let otpArr = [...value];
    otpArr[idx] = val;
    onChange(otpArr);
    // Move to next input if value entered and not last
    if (val && idx < length - 1) {
      inputs.current[idx + 1].focus();
    }
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace" || e.key === "Delete") {
      let otpArr = [...value];
      if (otpArr[idx]) {
        otpArr[idx] = "";
        onChange(otpArr);
      } else if (idx > 0) {
        inputs.current[idx - 1].focus();
      }
      e.preventDefault();
    }
  };

  return (
    <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
      {Array.from({ length }).map((_, idx) => (
        <input
          key={idx}
          ref={(el) => (inputs.current[idx] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={value[idx] || ""}
          onChange={(e) => handleChange(e, idx)}
          onKeyDown={(e) => handleKeyDown(e, idx)}
          style={{
            width: "50px",
            height: "48px",
            fontSize: "1.2rem",
            textAlign: "center",
            border: "2px solid #1da1f2",
            borderRadius: "8px",
            background: "#fff",
            color: "#222e50",
          }}
        />
      ))}
    </div>
  );
};

export default CustomOtpInput;
