const OneItem = ({ item }) => {
  const { id, name, saleTag, price, img } = item;
  return (
    <div className="content-item">
      <div className="oneItemContainer">
        <img src={img} alt="item-image" className="itemImage" loading="lazy" />
        {/* One item id- {id} */}
        {name} <br />
        {saleTag ? "sale tag" : "no sale tag"} <br />
        price - {price}
      </div>
    </div>
  );
};

export default OneItem;
