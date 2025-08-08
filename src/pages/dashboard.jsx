import Footer from "../components/dashboard/footer";
import Navbar from "../components/dashboard/navbar";
import ShoppingItems from "../components/dashboard/shoppingItems";
import TopSection from "../components/dashboard/topSection";
import "./dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboardContainer">
      <TopSection />
      <Navbar />
      <ShoppingItems />
      <Footer />
    </div>
  );
};

export default Dashboard;
