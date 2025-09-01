import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div
      style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}
    >
      <Link
        to="/tasks"
        style={{
          padding: "12px 20px",
          backgroundColor: "#4a90e2",
          color: "#fff",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "500",
        }}
      >
        Get started
      </Link>
    </div>
  );
};

export default Home;
