import React from 'react';
import { Link } from 'react-router-dom';

function Products() {
  const products = [
    {
      name: 'Alphonso',
      emoji: '🥭',
      description: 'The King of Mangoes',
      route: '/alphonso'
    },
    {
      name: 'Kesar',
      emoji: '🥭',
      description: 'Sweet and aromatic',
      route: '/kesar'
    },
    {
      name: 'Hapus',
      emoji: '🥭',
      description: 'Juicy and flavorful',
      route: '/hapus'
    },
    {
      name: 'Totapuri',
      emoji: '🥭',
      description: 'Tangy and refreshing',
      route: '/totapuri'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Mango Varieties
          </h1>
          <p className="text-xl text-gray-600">
            Choose your favorite mango variety and manage your orders
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <Link
              key={index}
              to={product.route}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-2 border border-gray-100 text-center"
            >
              <div className="text-6xl mb-4">{product.emoji}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {product.name}
              </h3>
              <p className="text-gray-600 mb-4">
                {product.description}
              </p>
              <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold px-6 py-2 rounded-full transition">
                Manage Orders
              </button>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/"
            className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-3 rounded-full transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Products;
