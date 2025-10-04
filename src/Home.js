import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Truck, Award, Heart, ShoppingBag, Sprout, Users } from 'lucide-react';

function Home() {
  const navigate = useNavigate();

  const features = [
    { icon: Sprout, title: 'Farm Fresh', desc: 'Straight from our orchards to you' },
    { icon: Leaf, title: 'Organic & Chemical-Free', desc: '100% natural and healthy' },
    { icon: Users, title: 'Direct from Farm', desc: 'No middlemen, pure quality' },
    { icon: ShoppingBag, title: 'Multiple Varieties', desc: 'Alphonso, Kesar, Hapus & more' },
    { icon: Truck, title: 'Home Delivery', desc: 'Delivered fresh to your doorstep' },
    { icon: Award, title: 'Premium Quality', desc: 'Handpicked with care' },
    { icon: Heart, title: 'Traditional Farming', desc: 'Generations of expertise' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-4xl">🥭</div>
            <span className="text-2xl font-bold text-gray-800">Bhavani Mangoes</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-yellow-600 transition">Home</a>
            <a href="#about" className="text-gray-700 hover:text-yellow-600 transition">About</a>
            <a href="#features" className="text-gray-700 hover:text-yellow-600 transition">Features</a>
            <a href="#products" className="text-gray-700 hover:text-yellow-600 transition">Products</a>
          </div>
          
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 bg-gradient-to-b from-yellow-300 via-yellow-400 to-yellow-300 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              Keep Calm, and eat Aam
            </h1>
            <p className="text-2xl md:text-3xl text-gray-800 mb-4">
              <span className="font-semibold">Mango:</span> The food of Gods.
            </p>
            
            {/* Mango Image Placeholder */}
            <div className="my-12 flex justify-center">
              <div className="relative">
                <div className="text-9xl animate-bounce-slow">🥭</div>
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 text-6xl opacity-50">🥭</div>
              </div>
            </div>
            
            <p className="text-lg text-gray-700 mb-8 italic">
              Mango is called Aam in India. Really. ✓
            </p>
            
            <button className="bg-gray-900 hover:bg-gray-800 text-white font-bold px-10 py-4 rounded-full text-xl transition transform hover:scale-105 shadow-lg">
              Explore Our Mangoes
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Various Tastes, One Promise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              At Bhavani Mangoes, we bring you the finest selection of farm-fresh mangoes and authentic mango products. 
              From our orchards to your home, experience the true taste of nature's golden fruit.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6 rounded-xl bg-yellow-50 hover:bg-yellow-100 transition">
              <div className="text-5xl mb-4">🌱</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Fresh Mangoes</h3>
              <p className="text-gray-600">Premium Alphonso, Kesar, Hapus and more varieties</p>
            </div>
            <div className="p-6 rounded-xl bg-yellow-50 hover:bg-yellow-100 transition">
              <div className="text-5xl mb-4">🥤</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Mango Products</h3>
              <p className="text-gray-600">Pure pulp, juice, pickles, and traditional delicacies</p>
            </div>
            <div className="p-6 rounded-xl bg-yellow-50 hover:bg-yellow-100 transition">
              <div className="text-5xl mb-4">🚚</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Online Delivery</h3>
              <p className="text-gray-600">Fast and fresh delivery across India</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Bhavani Mangoes?
            </h2>
            <p className="text-xl text-gray-600">
              Quality, tradition, and care in every bite
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index} 
                  className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2 border border-gray-100"
                >
                  <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <Icon className="w-8 h-8 text-yellow-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-center text-sm">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Ready to Taste the Divine?
          </h2>
          <p className="text-xl text-gray-800 mb-8">
            Order now and experience the authentic flavor of farm-fresh mangoes
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/products')}
              className="bg-gray-900 hover:bg-gray-800 text-white font-bold px-10 py-4 rounded-full text-lg transition transform hover:scale-105 shadow-lg"
            >
              View Products
            </button>
            <button className="bg-white hover:bg-gray-100 text-gray-900 font-bold px-10 py-4 rounded-full text-lg transition transform hover:scale-105 shadow-lg">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-3xl">🥭</span>
                <span className="text-xl font-bold">Bhavani Mangoes</span>
              </div>
              <p className="text-gray-400 text-sm">
                The food of Gods, delivered to your doorstep
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#home" className="hover:text-yellow-400 transition">Home</a></li>
                <li><a href="#about" className="hover:text-yellow-400 transition">About</a></li>
                <li><a href="#features" className="hover:text-yellow-400 transition">Features</a></li>
                <li><a href="#products" className="hover:text-yellow-400 transition">Products</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Products</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Fresh Mangoes</li>
                <li>Mango Pulp</li>
                <li>Mango Juice</li>
                <li>Pickles & More</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>📧 info@bhavanimangoes.com</li>
                <li>📱 +91 XXXXX XXXXX</li>
                <li>📍 Maharashtra, India</li>
                <li>
                  <a
                    href="https://github.com/Sakshi-paradkar/website.git"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-yellow-400 transition flex items-center space-x-2"
                  >
                    <span>🐙</span>
                    <span>GitHub Repository</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>© 2025 Bhavani Mangoes. All rights reserved. Made with ❤️ for mango lovers.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default Home;
