import { motion } from "framer-motion";
import LoginComp from "../components/Form/loginComp";
import "../css/form.css";

const Login = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5 }}
      className="centerDiv login-bg"
    >
      <div className="card">
        <h1 className="card-title">Login to SocialConnect</h1>
        <p className="card-subtitle">
          Welcome back! Connect with your friends.
        </p>
        <LoginComp />
      </div>
    </motion.div>
  );
};

export default Login;
