import Logo from "../../assets/images/logo.webp";
import "./topSection.css";

const TopSection = () => {
  return (
    <>
      <div className="topSectionContainer">
        <div className="logoContainer">
          <img src={Logo} className="logoImage" alt="shopping cart logo" />
        </div>
        <div className="sideProfile">
          <p className="sideMyAccount">My Account</p>
          <p className="sideRegisterLogin">Register / Login</p>
        </div>
      </div>
    </>
  );
};

export default TopSection;
