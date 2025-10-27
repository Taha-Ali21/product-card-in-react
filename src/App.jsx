import React from "react";
import ProductCard from "./ProductCard";


function App() {
  return (
    
    <div> 
      <h1 style={{ textAlign: "center", marginBottom: '30px' }}>The Product</h1>
      
      
      <div style={{ display: 'flex', justifyContent: 'center' }}>
          <ProductCard />
      </div>
    </div>
  );
}

export default App;
