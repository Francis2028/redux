import { useState, useEffect } from "react";
import { useDispatch } from 'react-redux'
import { save_product } from   "./features/products/productSlice";


interface ProductInterface {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

function App() {
  const [products, setProducts] = useState<ProductInterface[]>([]);
    const dispatch = useDispatch();

  useEffect(() => {
    fetch(" https://api.escuelajs.co/api/v1/products")
      .then((response) => response.json())
      .then((data) => {
        console.log("All products fetched:", data);
        setProducts(data);
        dispatch(save_product(data));
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  }, []); // dependency array should be here, not inside .then()

  console.log(products);

  return (
    <div>
      <h2 className="shops">Shop Products</h2>
      {products.length === 0 ? (
        <p>Loading...</p>
      ) : (
        <ul>
          <div className="product-container">
            {products.map((product) => (
              
              <div key={product.id} className="product-card">
                  <img src={product.image} alt={product.title} width="100" />
                  <h4 className="title">{product.title}</h4>
                  <div className="product-price">
                    <p> ${product.price}</p> 
                  </div>
                  <button className="add-to-cart-btn">Add to cart</button>
                  
              </div>

            ))}
          </div>
        </ul>
      )}
    </div>
  );
}

export default App;