import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Categories.css";

const API = "https://api.escuelajs.co/api/v1/categories";

function Categories() {
  const [categories, setCategories] = useState([]);

  async function getCategories() {
    try {
      const res = await axios.get(API);
      setCategories(res.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getCategories();
  }, []);

  async function deleteCategory(id) {
    try {
      await axios.delete(`${API}/${id}`);
      setCategories(categories.filter((category) => category.id !== id));
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <div className="categories">
        <div className="categories__grid">
          {categories.map((category) => (
            <div className="categories__card" key={category.id}>
              <img
                className="categories__image"
                src={category.image}
                alt={category.name}
              />
              <div className="categories__info">
                <h3 className="categories__title">{category.name}</h3>
                <button
                  className="categories__delete"
                  onClick={() => deleteCategory(category.id)}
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

export default Categories;