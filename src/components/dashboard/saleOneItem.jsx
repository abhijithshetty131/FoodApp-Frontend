const SaleOneItem = ({ item }) => {
  const { id, name, saleTag, price, img } = item;
  return (
    <div className="saleContent-item">
      <div className="oneItemContainer">
        <img src={img} alt="item-image" className="itemImage" loading="lazy" />
        One item id- {id}
        name - {name},{saleTag ? "sale tag" : "no sale tag"}
        price - {price}
      </div>
    </div>
  );
};

export default SaleOneItem;
