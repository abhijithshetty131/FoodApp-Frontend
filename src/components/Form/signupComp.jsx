import { useEffect, useState } from "react";
import { baseUrl } from "../../constants/mainUrlConst";
import { loginPath } from "../../constants/routeUrlConst";
import { useNavigate } from "react-router-dom";
import { SignupApi } from "../../constants/apiEndpoints";
import { api } from "../../services/api";

const SignupComp = ({ setSignupStep }) => {
  useEffect(() => {
    setSignupStep(2);
  }, [setSignupStep]);
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const handleUserChange = (e) => {
    setUserDetails({ ...userDetails, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setSignupStep(2);

    const data = await fetch(`${baseUrl}user/signup`, {
      body: JSON.stringify(userDetails),
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      method: "post",
    });
    api
      .post(SignupApi, userDetails)
      .then((res) => console.log(res.data))
      .catch((err) => console.log(err));
  };
  return (
    <>
      <form>
        <div className="loginFormContainer loginSignup">
          <h3 className="formMainText">Create an account</h3>
          <p className="prompt-text">
            Already have an account?{" "}
            <span className="prompt-link" onClick={() => navigate(loginPath)}>
              Login
            </span>
          </p>
          <div className="separator" />
          <div className="form-group">
            <label className="form-label" htmlFor="fullName">
              Full Name
            </label>
            <input
              type="text"
              id="fullName"
              placeholder="Enter Full Name"
              name="fullName"
              onChange={handleUserChange}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter Email"
              name="email"
              onChange={handleUserChange}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter Password"
              name="password"
              onChange={handleUserChange}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="repeatPassword">
              Repeat Password
            </label>
            <input
              type="password"
              id="repeatPassword"
              placeholder="Repeat Password"
              name="psw-repeat"
            />
          </div>
          <p className="formSubText">
            By creating an account you agree to our{" "}
            <a href="#" style={{ color: "dodgerblue" }}>
              Terms & Privacy
            </a>
            .
          </p>

          <div className="form-actions">
            <button type="button" className="cancelbtn formSubmitBtn">
              Cancel
            </button>
            <button
              type="submit"
              className="signupbtn formSubmitBtn"
              onClick={submitHandler}
            >
              Sign Up
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default SignupComp;
