import React from "react";
import { FaStar } from "react-icons/fa";
import { FaStarHalfStroke } from "react-icons/fa6";
import { FaCartArrowDown } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaShare } from "react-icons/fa";

function Product({ item }) {
  return (
    <div className="product">
      <div className="img-product">
        <img src={item.thumbnail} alt={item.title} />
      </div>

      <div className="name-product">
        <h3>{item.title}</h3>
      </div>

      <div className="stars">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStarHalfStroke />
      </div>

      <div className="price">
        <p>
          <span>${item.price}</span>
        </p>
      </div>

      <div className="icons">
        <span>
          <FaCartArrowDown />
        </span>

        <span>
          <FaHeart />
        </span>

        <span>
          <FaShare />
        </span>
      </div>
    </div>
  );
}

export default Product;