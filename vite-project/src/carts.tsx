import { useSelector } from "react-redux";
import { useEffect } from "react";
import type { RootState } from "./App/store";

interface ProductInterface {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

function Carts(){
    // useSelector - gets data from the redux store
    const products = useSelector((state: RootState) => state.productReducer);

    useEffect(function(){
        
    },[]);
    
    return(
        <div>
            {
                // @ts-ignore
            products.value.map(function(product: ProductInterface){
          return <div>
            <div>{product.title}</div>
            <img src={product.image} alt="" />
          </div>
        })}</div>
    )
}

// save products
// delete product
// update product
// get products

export default Carts;