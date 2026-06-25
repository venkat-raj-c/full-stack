import React from 'react';
import './bcontent.css';

const Bcontent = () => {
  const products = [
    {
      id: 1,
      name: 'iPhone 16',
      price: '₹79,999',
      image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-16-ultramarine-select-202409?wid=5120&hei=2880&fmt=png-alpha"
    },
    {
      id: 2,
      name: 'Samsung TV',
      price: '₹45,999',
      image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-16-ultramarine-select-202409?wid=5120&hei=2880&fmt=png-alpha"
    },
    {
      id: 3,
      name: 'Laptop',
      price: '₹59,999',
      image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-16-ultramarine-select-202409?wid=5120&hei=2880&fmt=png-alpha"
    },
    {
      id: 4,
      name: 'Headphones',
      price: '₹2,999',
      image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-16-ultramarine-select-202409?wid=5120&hei=2880&fmt=png-alpha"
    }
  ];

  return (
    <div className='bcontent'>
      <h1>Welcome Customer,</h1>
      <p>We are glad to have you here. Please explore our products and services.</p>

      <div className='card-container'>
        {products.map(product => (
          <div className='card' key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bcontent;