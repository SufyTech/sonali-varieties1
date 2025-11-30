import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowRight, Pen, Book, Palette, Backpack, Briefcase, Scissors, BookOpen, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { toast } from 'sonner';
import { useCart } from '@/context/CartContext';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const iconMap = {
  'Pen': Pen,
  'Book': Book,
  'Palette': Palette,
  'Backpack': Backpack,
  'Briefcase': Briefcase,
  'Scissors': Scissors,
  'BookOpen': BookOpen
};

const HomePage = () => {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newProducts, setNewProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [categoriesRes, featuredRes, newRes] = await Promise.all([
        axios.get(`${API}/categories`),
        axios.get(`${API}/products?featured=true`),
        axios.get(`${API}/products?is_new=true`)
      ]);
      setCategories(categoriesRes.data);
      setFeaturedProducts(featuredRes.data);
      setNewProducts(newRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      await addToCart(productId, 1);
      toast.success('Added to cart!');
    } catch (error) {
      toast.error('Failed to add to cart');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20" data-testid="hero-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="hero-title">
              Sonali Varieties
            </h1>
            <p className="text-lg sm:text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Your trusted stationery shop in Satara for over 40 years. Quality products, exceptional service.
            </p>
            <Link to="/products">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white px-8 py-6 text-lg rounded-full" data-testid="hero-shop-now-button">
                Shop Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16" data-testid="categories-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12" style={{ fontFamily: 'Playfair Display, serif' }}>
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
            {categories.map((category) => {
              const Icon = iconMap[category.icon];
              return (
                <Link key={category.id} to={`/products?category=${category.id}`} data-testid={`category-${category.id}`}>
                  <Card className="category-card hover:shadow-lg">
                    <CardContent className="p-6 text-center">
                      <div className="bg-primary/10 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                        {Icon && <Icon className="h-8 w-8 text-primary" />}
                      </div>
                      <h3 className="font-semibold text-sm">{category.name}</h3>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50" data-testid="featured-products-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
              Featured Products
            </h2>
            <Link to="/products?featured=true">
              <Button variant="outline" data-testid="view-all-featured">View All</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 4).map((product) => (
              <Card key={product.id} className="product-card" data-testid={`featured-product-${product.id}`}>
                <CardContent className="p-0">
                  <Link to={`/products/${product.id}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="product-image rounded-t-lg"
                    />
                  </Link>
                  <div className="p-4">
                    <Link to={`/products/${product.id}`}>
                      <h3 className="font-semibold mb-2 hover:text-primary">{product.name}</h3>
                    </Link>
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <span className="text-lg font-bold text-primary">₹{product.price}</span>
                        {product.original_price && (
                          <span className="text-sm text-gray-500 line-through ml-2">₹{product.original_price}</span>
                        )}
                      </div>
                    </div>
                    <Button
                      onClick={() => handleAddToCart(product.id)}
                      className="w-full btn-primary text-white"
                      data-testid={`add-to-cart-${product.id}`}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16" data-testid="new-arrivals-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold flex items-center" style={{ fontFamily: 'Playfair Display, serif' }}>
                New Arrivals <Sparkles className="ml-3 h-8 w-8 text-accent" />
              </h2>
            </div>
            <Link to="/products">
              <Button variant="outline" data-testid="view-all-new">View All</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newProducts.slice(0, 4).map((product) => (
              <Card key={product.id} className="product-card" data-testid={`new-product-${product.id}`}>
                <CardContent className="p-0">
                  <Link to={`/products/${product.id}`}>
                    <div className="relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="product-image rounded-t-lg"
                      />
                      <span className="absolute top-2 right-2 bg-accent text-white text-xs px-2 py-1 rounded-full">NEW</span>
                    </div>
                  </Link>
                  <div className="p-4">
                    <Link to={`/products/${product.id}`}>
                      <h3 className="font-semibold mb-2 hover:text-primary">{product.name}</h3>
                    </Link>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-lg font-bold text-primary">₹{product.price}</span>
                    </div>
                    <Button
                      onClick={() => handleAddToCart(product.id)}
                      className="w-full btn-primary text-white"
                      data-testid={`add-to-cart-new-${product.id}`}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              40 Years of Trust & Quality
            </h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Since 1984, Sonali Varieties has been Satara's premier destination for stationery, art supplies, and office essentials.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
