import "./App.css";
import { use } from "react";
import { useState } from "react";
import { useEffect } from "react";
function App() {
  const [products, setProducts] = useState([]);
  // usestate is used to handle state
  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, []);
  return (
    <>
      {/* <div>
        <button onClick={handlecount}>Count{count}</button>
      </div */}
      <h1>Ecommerce</h1>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {products.map(function (p) {
          return (
            <div key={p.id}>
              <img src={p.image} alt="" />
              <p>{p.title}</p>
              <p>{p.price}</p>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default App;
