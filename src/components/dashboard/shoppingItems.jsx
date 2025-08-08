import OneItem from "./oneItem";
import SaleOneItem from "./saleOneItem";
import "./shoppingItems.css";

const ShoppingItems = () => {
  const shoppingItems = [
    {
      id: 1,
      name: "pant",
      saleTag: false,
      price: 999,
      img: "https://picsum.photos/id/237/536/354",
    },
    {
      id: 2,
      name: "shirt",
      saleTag: true,
      price: 350,
      img: "https://picsum.photos/id/237/536/354",
    },
    {
      id: 3,
      name: "shoe",
      saleTag: false,
      price: 715,
      img: "https://picsum.photos/id/237/536/354",
    },
    {
      id: 4,
      name: "towel",
      saleTag: true,
      price: 100,
      img: "https://picsum.photos/id/237/536/354",
    },
  ];
  return (
    <div className="shoppingDashboardContainer">
      <div className="dashboardItems">
        <div className="sortBtn">sort by popularity</div>

        <div className="content-row">
          {shoppingItems.map((item) => {
            return <OneItem key={item.id} item={item} />;
          })}
        </div>
      </div>
      <div className="saleItemsContainer">
        <p className="mediumHeader" style={{ textAlign: "center" }}>
          Special Items
        </p>
        {shoppingItems.map((item) => {
          return item.saleTag && <SaleOneItem key={item.id} item={item} />;
        })}
      </div>
    </div>
  );
};

export default ShoppingItems;
