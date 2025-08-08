import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./footer.css";
import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
// import { visa } from "../../assets/images";
const Footer = () => {
  const socialLinks = [
    { href: "https://facebook.com", icon: faFacebookF, className: "facebook" },
    { href: "https://twitter.com", icon: faTwitter, className: "twitter" },
    {
      href: "https://instagram.com",
      icon: faInstagram,
      className: "instagram",
    },
    { href: "https://linkedin.com", icon: faLinkedinIn, className: "linkedin" },
  ];

  return (
    <>
      <div className="footerContainer">
        <div className="footerLeft">
          <p className="mediumHeader">Follow us</p>
          <div className="social-icons">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`icon ${social.className}`}
              >
                <FontAwesomeIcon icon={social.icon} />
              </a>
            ))}
          </div>
          <div className="footerLeftCategory">
            <ul>
              <li className="footerLeftCategoryLi">Autumn</li>
              <li className="footerLeftCategoryLi">Winter</li>
              <li className="footerLeftCategoryLi">Spring</li>
              <li className="footerLeftCategoryLi">Summer</li>
            </ul>
            <ul className="footerLeftSecondUl">
              <li className="footerLeftCategoryLi">Casual</li>
              <li className="footerLeftCategoryLi">Classic</li>
              <li className="footerLeftCategoryLi">Urban</li>
              <li className="footerLeftCategoryLi">Sport</li>
            </ul>
          </div>
        </div>
        <div className="footerRight">
          <div className="footerRightCategory">
            <ul className="footerCategoryUl">
              <li className="footerRightCategoryLi">New Arrivals</li>
              <li className="footerRightCategoryLi">Discounts</li>
              <li className="footerRightCategoryLi">Contact Us</li>
            </ul>
          </div>
          <div className="subscribeSection">
            <p className="SubscribeText">
              Subscribe to get the latest on sales, new releases and more ...
            </p>
            <div className="subscribeFlex">
              <input type="email" className="subscribeInput" />
              <button type="submit" className="subscribeBtn" />
            </div>

            <p className="SubscribeText">
              Subscribe to get the latest on sales, new releases and more ...
            </p>
            <div className="supportedPayment">
              <p className="SubscribeText">
                Subscribe to get the latest on sales, new releases and more ...
              </p>
              <div className="paymentIcons">
                {/* <img src={`${visa}.png`} className="paymentIconimg" /> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
