import { Navigate, useNavigate } from "react-router-dom";
import "./homepage.css";
import { loginPath, signupPath } from "../constants/routeUrlConst";
const Homepage = () => {
  const navigate = useNavigate();
  return (
    <div className="centerDiv">
      <div className="btn-group">
        <button
          className="login-btn loginCommonBtn"
          onClick={() => navigate(loginPath)}
        >
          Login
        </button>
        <button
          className="signup-btn loginCommonBtn"
          onClick={() => navigate(signupPath)}
        >
          Signup
        </button>
      </div>
    </div>
  );
};

export default Homepage;
