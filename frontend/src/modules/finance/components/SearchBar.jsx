import React from "react";

const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search by Invoice Number or Customer Name"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        width: "320px",
        padding: "10px",
        border: "1px solid #ccc",
        borderRadius: "5px",
      }}
    />
  );
};

export default SearchBar;