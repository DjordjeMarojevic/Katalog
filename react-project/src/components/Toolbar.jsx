function Toolbar(props) {
  return (
    <div className="toolbar">
      <input
        type="text"
        className="queryinput"
        value={props.query}
        onChange={(e) => {
          props.setQuery(e.target.value);
          console.log(e.target.value);
        }}
      />
      <label>Category</label>
      <select
        id="categories"
        name="category"
        value={props.category}
        onChange={(e) => props.setCategory(e.target.value)}
      >
        <option value="All">All</option>
        {props.products.map((el) => {
          return (
            <option value={el.category} key={el.category}>
              {el.category}
            </option>
          );
        })}
      </select>
      <div>
        <label>
          <input
            type="checkbox"
            checked={props.featuredOnly}
            onChange={(e) => {
              props.setFeaturedOnly(e.target.checked);
              console.log(e.target.checked);
            }}
          />
          Featured only
        </label>
      </div>

      <select
        value={props.sortOrder}
        onChange={(e) => props.setSortOrder(e.target.value)}
      >
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating-desc">Rating: High to Low</option>
      </select>

      <button onClick={props.onFilter}>Add filter</button>
    </div>
  );
}

export default Toolbar;
