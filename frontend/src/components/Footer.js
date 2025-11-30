import { Link } from 'react-router-dom';
import { Facebook, Instagram, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Sonali Varieties
            </h3>
            <p className="text-gray-400 text-sm">
              Serving Satara for 40 years with quality stationery, art supplies, and office essentials.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white text-sm">Home</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-white text-sm">Shop</Link></li>
              <li><Link to="/cart" className="text-gray-400 hover:text-white text-sm">Cart</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li><Link to="/products?category=pens" className="text-gray-400 hover:text-white text-sm">Pens</Link></li>
              <li><Link to="/products?category=notebooks" className="text-gray-400 hover:text-white text-sm">Notebooks</Link></li>
              <li><Link to="/products?category=art-supplies" className="text-gray-400 hover:text-white text-sm">Art Supplies</Link></li>
              <li><Link to="/products?category=books" className="text-gray-400 hover:text-white text-sm">Books</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2">
              <li className="flex items-center text-gray-400 text-sm">
                <MapPin className="h-4 w-4 mr-2" />
                Satara, Maharashtra
              </li>
              <li className="flex items-center text-gray-400 text-sm">
                <Phone className="h-4 w-4 mr-2" />
                +91 98765 43210
              </li>
              <li className="flex items-center text-gray-400 text-sm">
                <Mail className="h-4 w-4 mr-2" />
                info@sonalivarieties.com
              </li>
            </ul>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-white"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white"><Instagram className="h-5 w-5" /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2024 Sonali Varieties. All rights reserved. | Serving Satara since 1984</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
