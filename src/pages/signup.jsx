import { motion } from "framer-motion";
import SignupComp from "../components/Form/signupComp";
import OtpForm from "../components/Form/otpForm";
import "../css/form.css";
import { useState } from "react";

const Signup = () => {
  const [signupStep, setSignupStep] = useState(1);

  const renderSignupFlow = () => {
    switch (signupStep) {
      case 1:
        return <SignupComp setSignupStep={setSignupStep} />;
      case 2:
        return <OtpForm setSignupStep={setSignupStep} />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5 }}
      className="centerDiv signup-bg"
    >
      <div className="card">
        <h1 className="card-title">Create Your Account</h1>
        <p className="card-subtitle">Join SocialConnect and start sharing!</p>
        {renderSignupFlow()}
      </div>
    </motion.div>
  );
};

export default Signup;
