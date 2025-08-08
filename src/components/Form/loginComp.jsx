import { useNavigate } from "react-router-dom";
import { dashboardPath, signupPath } from "../../constants/routeUrlConst";
import { useState } from "react";
import { api } from "../../services/api";
import { LoginApi } from "../../constants/apiEndpoints";

const LoginComp = () => {
  const navigate = useNavigate();
  const [loginDetails, setLoginDetails] = useState({ email: "", password: "" });

  const handleLoginChange = (e) => {
    setLoginDetails({ ...loginDetails, [e.target.name]: e.target.value });
  };

  const submitLoginHandler = (e) => {
    e.preventDefault();
    api
      .post(LoginApi, loginDetails)
      .then((res) => {
        console.log(res.data.token);
        localStorage.setItem("authToken", res.data.token);
        // navigate(dashboardPath)
      })
      .catch((err) => console.log(err));
  };

  return (
    <>
      <form>
        <div className="loginFormContainer loginSignup">
          <div className="formMainText">Login</div>
          <p className="formSubText">
            Don&apos;t have an account?{" "}
            <span
              style={{
                color: "dodgerblue",
                textDecoration: "underline",
                cursor: "pointer",
              }}
              onClick={() => navigate(signupPath)}
            >
              Signup
            </span>
          </p>
          <div className="separator" />

          <label htmlFor="email">
            <b>Email</b>
          </label>
          <input
            type="text"
            placeholder="Enter Email"
            name="email"
            onChange={handleLoginChange}
            required
          />

          <label htmlFor="psw">
            <b>Password</b>
          </label>
          <input
            type="password"
            placeholder="Enter Password"
            name="password"
            onChange={handleLoginChange}
            required
          />

          <div className="clearfix">
            <button type="button" className="cancelbtn formSubmitBtn">
              Cancel
            </button>
            <button
              type="submit"
              className="signupbtn formSubmitBtn"
              onClick={submitLoginHandler}
            >
              Login
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default LoginComp;
