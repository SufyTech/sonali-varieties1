import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { LayoutDashboard, Package, ShoppingCart, LogOut, Store } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', testId: 'nav-dashboard' },
    { path: '/admin/products', icon: Package, label: 'Products', testId: 'nav-products' },
    { path: '/admin/orders', icon: ShoppingCart, label: 'Orders', testId: 'nav-orders' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-64 admin-sidebar text-white">
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
            Sonali Varieties
          </h1>
          <p className="text-sm opacity-90">Admin Panel</p>
        </div>

        <nav className="px-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} data-testid={item.testId}>
                <div
                  className={`flex items-center px-4 py-3 rounded-lg transition ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {item.label}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
          <Link to="/">
            <Button variant="outline" className="w-full bg-white/10 text-white hover:bg-white/20 border-white/30" data-testid="view-store-button">
              <Store className="h-4 w-4 mr-2" />
              View Store
            </Button>
          </Link>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full bg-white/10 text-white hover:bg-white/20 border-white/30"
            data-testid="logout-button"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64">
        <div className="bg-white border-b">
          <div className="px-8 py-4">
            <p className="text-sm text-gray-600">Welcome back, <span className="font-semibold">{user?.full_name}</span></p>
          </div>
        </div>
        <div className="p-8">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
