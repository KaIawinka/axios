import React, { useEffect, useState } from 'react'
import axios from 'axios'

const API = 'https://dummyjson.com/products'
const PLACEHOLDER = 'https://via.placeholder.com/400x300?text=No+image'

function Jiko() {
  const [items, setItems] = useState([])

  async function getProducts() {
    try {
      const res = await axios.get(API)
      setItems(res.data.products ?? [])
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getProducts()
  }, [])

  return (
    <div className="page-container">
      <h2 className="page-title">Products</h2>
      <div className="page-grid">
        {items.map((item) => {
          const image = item.images?.[0] || item.thumbnail || PLACEHOLDER
          return (
            <article key={item.id} className="card">
              <img src={image} alt={item.title || 'Product'} />
              <div className="card-body">
                <h3 className="card-title">{item.title}</h3>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export default Jiko