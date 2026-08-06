import React, { useEffect, useState } from 'react'
import axios from 'axios'

const API = 'https://api.escuelajs.co/api/v1/products'
const PLACEHOLDER = 'https://via.placeholder.com/400x300?text=No+image'

function About() {
  const [items, setItems] = useState([])

  async function getProducts() {
    try {
      const res = await axios.get(API)
      setItems(res.data ?? [])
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
          const image = item.images?.[0] || item.thumbnail || item.category?.image || PLACEHOLDER
          return (
            <article key={item.id} className="card">
              <img src={image} alt={item.title || item.name || 'Product'} />
              <div className="card-body">
                <h3 className="card-title">{item.title || item.name}</h3>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export default About