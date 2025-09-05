function Toolbar(props) {
  return (
    <div className="toolbar">
      <input type="text"></input>
      <label>Category</label>
      <select id="categories" name="category">
        {props.products.map((el) => {
          return <option value={el.category}>{el.category}</option>;
        })}
      </select>
      <div>
        <label>isFeatured</label>
        <input type="checkbox"></input>
      </div>

      <select>
        <option>price-asc</option>
        <option>price-desc</option>
        <option>rating-desc</option>
      </select>

      <button>Add filter</button>
    </div>
  );
}

export default Toolbar;
