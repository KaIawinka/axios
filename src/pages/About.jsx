import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Home.css";

const API = "https://api.escuelajs.co/api/v1/products";

function About() {
  const [products, setProducts] = useState([]);

  async function getProducts() {
    try {
      const res = await axios.get(API);
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  async function deleteProduct(id) {
    try {
      await axios.delete(`${API}/${id}`);
      setProducts(products.filter((product) => product.id !== id));
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <div className="products">
        <div className="products__grid">
          {products.map((product) => (
            <div className="products__card" key={product.id}>
              <img
                className="products__image"
                src={product.images?.[0]}
                alt={product.title}
              />
              <div className="products__info">
                <h3 className="products__title">{product.title}</h3>
                <p className="products__brand">{product.category?.name}</p>
                <p className="products__price">{product.price}</p>
                <button
                  className="products__delete"
                  onClick={() => deleteProduct(product.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default About;