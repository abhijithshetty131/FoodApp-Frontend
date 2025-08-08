import { useState } from "react";
import LoginFrame from "../components/Form/loginFrame";
import SignupComp from "../components/Form/signupComp";
import OtpForm from "../components/Form/otpForm";
import { motion } from "framer-motion";

const Signup = () => {
  const [signupStep, setSignupStep] = useState(1);
  const renderSignupFlow = () => {
    switch (signupStep) {
      case 1:
        return <SignupComp setSignupStep={setSignupStep} />;
      case 2:
        return <OtpForm setSignupStep={setSignupStep} />;
    }
  };
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className="centerDiv"
      // className="form-container"
    >
      <LoginFrame>{renderSignupFlow()}</LoginFrame>
    </motion.div>
  );
};

export default Signup;
