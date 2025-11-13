import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const products= [
      {
          "id": 101,
          "name": "Smartfon XYZ",
          "category_id": 1,
          "price": 1499.99,
          "stock": 25,
          "description": "Nowoczesny smartfon z 6.5-calowym ekranem i 128GB pamięci.",
          "images": ["smartfon_xyz_front.jpg", "smartfon_xyz_back.jpg"]
      },
      {
          "id": 202,
          "name": "Kurtka zimowa",
          "category_id": 2,
          "price": 399.99,
          "stock": 10,
          "description": "Ciepła i wodoodporna kurtka zimowa.",
          "images": ["kurtka1.jpg", "kurtka2.jpg"]
      },
      {
          "id": 303,
          "name": "Zestaw narzędzi 50 el.",
          "category_id": 3,
          "price": 249.99,
          "stock": 15,
          "description": "Kompletny zestaw narzędzi do domowego majsterkowania.",
          "images": ["zestaw_narzedzi.jpg"]
      }
  ]

    const produktyNaStrone = products.map((e, index) =>
        <p key={index}> {index} - {e.description} {e.price}
            {e.images.map(zdj => <p>
                {zdj}
                <img src={zdj}/>
            </p>)}
        </p>)

    return (
    <>
        <h1>Zadanie</h1>
        {produktyNaStrone}
    </>
  )
}

export default App
