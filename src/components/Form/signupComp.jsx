import { useState } from "react";
import { baseUrl } from "../../constants/mainUrlConst";
import { loginPath } from "../../constants/routeUrlConst";
import { useNavigate } from "react-router-dom";
import { SignupApi } from "../../constants/apiEndpoints";
import { api } from "../../services/api";

const SignupComp = ({ setSignupStep }) => {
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
          <div className="formMainText">Create an account</div>
          <p className="formSubText">
            Already have an account?{" "}
            <span
              style={{
                color: "dodgerblue",
                textDecoration: "underline",
                cursor: "pointer",
              }}
              onClick={() => navigate(loginPath)}
            >
              Login
            </span>
          </p>
          <div className="separator" />
          <label htmlFor="fullname">
            <b>Full name</b>
          </label>
          <input
            type="text"
            placeholder="Enter Fullname"
            name="fullName"
            onChange={handleUserChange}
          />

          <label htmlFor="email">
            <b>Email</b>
          </label>
          <input
            type="text"
            placeholder="Enter Email"
            name="email"
            onChange={handleUserChange}
          />

          <label htmlFor="psw">
            <b>Password</b>
          </label>
          <input
            type="password"
            placeholder="Enter Password"
            name="password"
            onChange={handleUserChange}
          />

          <label htmlFor="psw-repeat">
            <b>Repeat Password</b>
          </label>
          <input
            type="password"
            placeholder="Repeat Password"
            name="psw-repeat"
          />

          <p className="formSubText">
            By creating an account you agree to our{" "}
            <a href="#" style={{ color: "dodgerblue" }}>
              Terms & Privacy
            </a>
            .
          </p>

          <div className="clearfix">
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
