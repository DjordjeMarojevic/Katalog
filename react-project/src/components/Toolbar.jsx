function Toolbar(props) {
  return (
    <div className="toolbar">
      <input
        type="text"
        className="queryinput"
        value={props.query}
        onChange={(e) => props.setQuery(e.target.value)}
      />

      <label>Category</label>
      <select
        id="categories"
        name="category"
        value={props.category}
        onChange={(e) => props.setCategory(e.target.value)}
      >
        <option value="All">All</option>

        {[...new Set(props.products.map((el) => el.category))].map((cat) => (
          <option value={cat} key={cat}>
            {cat}
          </option>
        ))}
      </select>

      <div>
        <label>
          <input
            type="checkbox"
            checked={props.featuredOnly}
            onChange={(e) => props.setFeaturedOnly(e.target.checked)}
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
    </div>
  );
}

export default Toolbar;
