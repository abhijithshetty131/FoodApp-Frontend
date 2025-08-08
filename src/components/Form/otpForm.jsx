import { useState } from "react";
import OtpInput from "react-otp-input";

const OtpForm = ({ setSignupStep }) => {
  const [otp, setOtp] = useState("");

  return (
    <>
      {" "}
      <form>
        <div className="loginFormContainer otpForm">
          <div className="formMainText">Enter Otp Code</div>

          <div className="separator" />
          <div className="otpContainer">
            <OtpInput
              value={otp}
              onChange={setOtp}
              numInputs={6}
              renderSeparator={<span>-</span>}
              inputStyle="otp-input"
              renderInput={(props) => <input {...props} />}
            />
          </div>

          <div className="clearfix">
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
              onClick={(e) => e.preventDefault()}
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
