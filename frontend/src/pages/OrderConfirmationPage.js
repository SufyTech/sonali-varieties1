import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Package } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const OrderConfirmationPage = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      const response = await axios.get(`${API}/orders`);
      const foundOrder = response.data.find(o => o.id === orderId);
      setOrder(foundOrder);
    } catch (error) {
      console.error('Error fetching order:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <CheckCircle className="h-20 w-20 text-green-600 mx-auto mb-4" data-testid="success-icon" />
          <h1 className="text-3xl sm:text-4xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="confirmation-title">
            Order Confirmed!
          </h1>
          <p className="text-gray-600 text-lg">
            Thank you for your order. We'll send you a confirmation email shortly.
          </p>
        </div>

        {order && (
          <Card data-testid="order-details-card">
            <CardContent className="p-6">
              <div className="space-y-6">
                {/* Order ID */}
                <div className="flex items-center justify-between pb-4 border-b">
                  <div>
                    <p className="text-sm text-gray-600">Order ID</p>
                    <p className="font-semibold" data-testid="order-id">#{order.id.substring(0, 8)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Status</p>
                    <span className="inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium" data-testid="order-status">
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Customer Details */}
                <div>
                  <h3 className="font-semibold mb-3">Delivery Details</h3>
                  <div className="bg-gray-50 p-4 rounded space-y-2">
                    <p data-testid="customer-name"><strong>Name:</strong> {order.customer_name}</p>
                    <p data-testid="customer-email"><strong>Email:</strong> {order.customer_email}</p>
                    <p data-testid="customer-phone"><strong>Phone:</strong> {order.customer_phone}</p>
                    <p data-testid="customer-address"><strong>Address:</strong> {order.customer_address}</p>
                  </div>
                </div>

                {/* Order Items */}
                <div>
                  <h3 className="font-semibold mb-3">Order Items</h3>
                  <div className="space-y-3">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex justify-between items-center bg-gray-50 p-3 rounded" data-testid={`order-item-${index}`}>
                        <div>
                          <p className="font-medium">{item.product_name}</p>
                          <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                        </div>
                        <p className="font-semibold">₹{(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Total */}
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold">Total Amount</span>
                    <span className="text-2xl font-bold text-primary" data-testid="order-total">
                      ₹{order.total_amount.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">Payment Method: {order.payment_method.toUpperCase()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/products">
            <Button className="btn-primary text-white" data-testid="continue-shopping-button">
              <Package className="mr-2 h-5 w-5" />
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default OrderConfirmationPage;
