import { useNavigate } from "react-router-dom";
import "./homepage.css";
import { loginPath, signupPath } from "../constants/routeUrlConst";
import { motion } from "framer-motion";

const Homepage = () => {
  const navigate = useNavigate();
  return (
    <div className="centerDiv homepage-bg">
      <motion.div
        className="homepage-card"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
      >
        <h1 className="homepage-title">Welcome to SocialConnect</h1>
        <p className="homepage-subtitle">
          Connect, share, and discover with friends!
        </p>
        <div className="btn-group">
          <motion.button
            className="login-btn homepage-btn"
            whileHover={{ scale: 1.08, backgroundColor: "#1da1f2" }}
            onClick={() => navigate(loginPath)}
          >
            Login
          </motion.button>
          <motion.button
            className="signup-btn homepage-btn"
            whileHover={{ scale: 1.08, backgroundColor: "#3b5998" }}
            onClick={() => navigate(signupPath)}
          >
            Signup
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default Homepage;
