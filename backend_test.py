import requests
import sys
import json
from datetime import datetime

class SonaliVarietiesAPITester:
    def __init__(self, base_url="https://modern-satara-shop.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
        
        result = {
            "test_name": name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        self.test_results.append(result)
        
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} - {name}")
        if details:
            print(f"    Details: {details}")

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if self.token:
            test_headers['Authorization'] = f'Bearer {self.token}'
        
        if headers:
            test_headers.update(headers)

        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers)

            success = response.status_code == expected_status
            details = f"Status: {response.status_code}, Expected: {expected_status}"
            
            if not success:
                try:
                    error_data = response.json()
                    details += f", Response: {error_data}"
                except:
                    details += f", Response: {response.text[:200]}"
            
            self.log_test(name, success, details)
            
            if success:
                try:
                    return response.json()
                except:
                    return {}
            return None

        except Exception as e:
            self.log_test(name, False, f"Exception: {str(e)}")
            return None

    def test_categories(self):
        """Test categories endpoint"""
        print("\n🏷️  Testing Categories...")
        result = self.run_test("Get Categories", "GET", "categories", 200)
        if result and isinstance(result, list) and len(result) > 0:
            self.log_test("Categories Data Validation", True, f"Found {len(result)} categories")
        else:
            self.log_test("Categories Data Validation", False, "No categories returned")

    def test_products(self):
        """Test products endpoints"""
        print("\n📦 Testing Products...")
        
        # Get all products
        products = self.run_test("Get All Products", "GET", "products", 200)
        if products and isinstance(products, list):
            self.log_test("Products Data Validation", len(products) > 0, f"Found {len(products)} products")
            
            if len(products) > 0:
                # Test individual product
                product_id = products[0]['id']
                self.run_test("Get Single Product", "GET", f"products/{product_id}", 200)
                
                # Test product filters
                self.run_test("Filter by Category", "GET", "products?category=pens", 200)
                self.run_test("Filter Featured Products", "GET", "products?featured=true", 200)
                self.run_test("Filter New Products", "GET", "products?is_new=true", 200)
                self.run_test("Search Products", "GET", "products?search=pen", 200)
        else:
            self.log_test("Products Data Validation", False, "No products returned")

    def test_auth(self):
        """Test authentication endpoints"""
        print("\n🔐 Testing Authentication...")
        
        # Test registration
        test_user = {
            "email": f"test_{datetime.now().strftime('%H%M%S')}@test.com",
            "password": "TestPass123!",
            "full_name": "Test Admin User"
        }
        
        register_result = self.run_test("Admin Registration", "POST", "auth/register", 200, test_user)
        if register_result and 'access_token' in register_result:
            self.token = register_result['access_token']
            self.log_test("Token Received", True, "JWT token obtained")
            
            # Test protected endpoint
            self.run_test("Get Current User", "GET", "auth/me", 200)
            
            # Test login with same credentials
            login_data = {"email": test_user["email"], "password": test_user["password"]}
            login_result = self.run_test("Admin Login", "POST", "auth/login", 200, login_data)
            
            if login_result and 'access_token' in login_result:
                self.token = login_result['access_token']
        else:
            self.log_test("Token Received", False, "No token in registration response")

    def test_cart_operations(self):
        """Test cart functionality"""
        print("\n🛒 Testing Cart Operations...")
        
        # Get products first
        products = self.run_test("Get Products for Cart Test", "GET", "products", 200)
        if not products or len(products) == 0:
            self.log_test("Cart Test Setup", False, "No products available for cart testing")
            return
        
        session_id = f"test_session_{datetime.now().strftime('%H%M%S')}"
        product_id = products[0]['id']
        
        # Add to cart
        cart_item = {
            "product_id": product_id,
            "quantity": 2,
            "session_id": session_id
        }
        
        add_result = self.run_test("Add to Cart", "POST", "cart", 200, cart_item)
        if add_result:
            cart_item_id = add_result.get('id')
            
            # Get cart
            self.run_test("Get Cart", "GET", f"cart/{session_id}", 200)
            
            # Update cart item
            if cart_item_id:
                self.run_test("Update Cart Item", "PUT", f"cart/{cart_item_id}?quantity=3", 200)
                
                # Remove from cart
                self.run_test("Remove Cart Item", "DELETE", f"cart/{cart_item_id}", 200)
            
            # Clear cart
            self.run_test("Clear Cart", "DELETE", f"cart/session/{session_id}", 200)

    def test_orders(self):
        """Test order functionality"""
        print("\n📋 Testing Orders...")
        
        if not self.token:
            self.log_test("Orders Test Setup", False, "No authentication token available")
            return
        
        # Create test order
        order_data = {
            "customer_name": "Test Customer",
            "customer_email": "test@example.com",
            "customer_phone": "9876543210",
            "customer_address": "Test Address, Satara",
            "items": [
                {
                    "product_id": "test-product-id",
                    "product_name": "Test Product",
                    "quantity": 1,
                    "price": 100.0
                }
            ],
            "total_amount": 100.0,
            "payment_method": "upi"
        }
        
        create_result = self.run_test("Create Order", "POST", "orders", 200, order_data)
        if create_result:
            order_id = create_result.get('id')
            
            # Get orders (admin only)
            self.run_test("Get Orders", "GET", "orders", 200)
            
            # Update order status
            if order_id:
                self.run_test("Update Order Status", "PUT", f"orders/{order_id}/status?status=processing", 200)

    def test_admin_operations(self):
        """Test admin-specific operations"""
        print("\n👨‍💼 Testing Admin Operations...")
        
        if not self.token:
            self.log_test("Admin Test Setup", False, "No authentication token available")
            return
        
        # Get admin stats
        self.run_test("Get Admin Stats", "GET", "admin/stats", 200)
        
        # Test product management
        new_product = {
            "name": "Test Product",
            "category": "pens",
            "price": 50.0,
            "description": "Test product description",
            "image": "https://example.com/test.jpg",
            "stock": 100,
            "featured": False,
            "is_new": True
        }
        
        create_product_result = self.run_test("Create Product", "POST", "products", 200, new_product)
        if create_product_result:
            product_id = create_product_result.get('id')
            
            # Update product
            updated_product = new_product.copy()
            updated_product['price'] = 75.0
            self.run_test("Update Product", "PUT", f"products/{product_id}", 200, updated_product)
            
            # Delete product
            self.run_test("Delete Product", "DELETE", f"products/{product_id}", 200)

    def run_all_tests(self):
        """Run all test suites"""
        print("🚀 Starting Sonali Varieties E-commerce API Tests")
        print(f"Testing against: {self.base_url}")
        print("=" * 60)
        
        # Test public endpoints first
        self.test_categories()
        self.test_products()
        
        # Test authentication
        self.test_auth()
        
        # Test cart operations
        self.test_cart_operations()
        
        # Test orders and admin operations (require auth)
        self.test_orders()
        self.test_admin_operations()
        
        # Print summary
        print("\n" + "=" * 60)
        print(f"📊 Test Summary: {self.tests_passed}/{self.tests_run} tests passed")
        success_rate = (self.tests_passed / self.tests_run * 100) if self.tests_run > 0 else 0
        print(f"Success Rate: {success_rate:.1f}%")
        
        return {
            "total_tests": self.tests_run,
            "passed_tests": self.tests_passed,
            "success_rate": success_rate,
            "test_results": self.test_results
        }

def main():
    tester = SonaliVarietiesAPITester()
    results = tester.run_all_tests()
    
    # Return appropriate exit code
    return 0 if results["success_rate"] >= 80 else 1

if __name__ == "__main__":
    sys.exit(main())