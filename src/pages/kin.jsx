import React, { useEffect, useState } from 'react'
import axios from 'axios'

const API = 'https://thecocktaildb.com/api/json/v1/1/search.php?s=m'
const PLACEHOLDER = 'https://via.placeholder.com/400x300?text=No+image'

function Kin() {
  const [drinks, setDrinks] = useState([])

  async function getDrinks() {
    try {
      const res = await axios.get(API)
      setDrinks(res.data.drinks ?? [])
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getDrinks()
  }, [])

  return (
    <div className="page-container">
      <h2 className="page-title">Cocktails</h2>
      <div className="page-grid">
        {drinks.map((drink) => (
          <article key={drink.idDrink} className="card">
            <img src={drink.strDrinkThumb || PLACEHOLDER} alt={drink.strDrink} />
            <div className="card-body">
              <h3 className="card-title">{drink.strDrink}</h3>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Kin