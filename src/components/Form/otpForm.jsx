import React, { useState, useEffect } from "react";
import CustomOtpInput from "./CustomOtpInput";

const OTP_LENGTH = 6;

const OtpForm = ({ setSignupStep }) => {
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [submitStatus, setSubmitStatus] = useState(false);

  useEffect(() => {
    // When all digits are entered
    if (otp.every((digit) => digit !== "")) {
      const otpValue = otp.join("");
      console.log("OTP entered:", otpValue);
      // Add validation logic here
      setSubmitStatus(true);
    }
    console.log("Current OTP:", otp.join(""));
  }, [otp]);

  const signupSubmitHandler = (e) => {
    e.preventDefault();
    console.log("submitted");
  };

  return (
    <>
      {" "}
      <form>
        <div className="loginFormContainer otpForm">
          <div className="formMainText">Enter Otp Code</div>

          <div className="separator" />
          <div className="otpContainer">
            <CustomOtpInput length={OTP_LENGTH} value={otp} onChange={setOtp} />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="cancelbtn formSubmitBtn"
              onClick={() => setSignupStep(1)}
            >
              Back
            </button>
            <button
              type="submit"
              className="signupbtn formSubmitBtn"
              onClick={signupSubmitHandler}
              disabled={submitStatus}
            >
              Sign Up
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default OtpForm;
