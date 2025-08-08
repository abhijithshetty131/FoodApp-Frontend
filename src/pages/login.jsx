import LoginComp from "../components/Form/loginComp";
import LoginFrame from "../components/Form/loginFrame";
import { motion } from "framer-motion";

const Login = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className="centerDiv"
    >
      <LoginFrame>
        <LoginComp />
      </LoginFrame>
    </motion.div>
  );
};

export default Login;
