import asyncio
import os
import sys
from pathlib import Path
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime, timezone
import uuid

# Add parent directory to path
sys.path.append(str(Path(__file__).parent.parent / 'backend'))

# MongoDB connection
MONGO_URL = "mongodb://localhost:27017"
DB_NAME = "sonali_varieties"

async def seed_products():
    client = AsyncIOMotorClient(MONGO_URL)
    db = client[DB_NAME]
    
    # Clear existing products
    await db.products.delete_many({})
    
    products = [
        {
            "id": str(uuid.uuid4()),
            "name": "Premium Fountain Pen Set",
            "category": "pens",
            "price": 599.00,
            "original_price": 799.00,
            "description": "Elegant brass fountain pen with smooth ink flow. Perfect for writing enthusiasts and professionals. Includes premium ink cartridges.",
            "image": "https://images.unsplash.com/photo-1518674660708-0e2c0473e68e?w=800",
            "stock": 50,
            "featured": True,
            "is_new": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Spiral Notebook Bundle (5 Pack)",
            "category": "notebooks",
            "price": 299.00,
            "original_price": 399.00,
            "description": "High-quality ruled notebooks with durable spiral binding. Set of 5 notebooks in assorted colors. 200 pages each.",
            "image": "https://images.unsplash.com/photo-1581431886211-6b932f8367f2?w=800",
            "stock": 100,
            "featured": True,
            "is_new": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Professional Watercolor Paint Set",
            "category": "art-supplies",
            "price": 899.00,
            "original_price": None,
            "description": "Complete 24-color watercolor palette with premium brushes. Perfect for artists and hobbyists. Vibrant, long-lasting colors.",
            "image": "https://images.unsplash.com/photo-1586311711600-b149f7702e70?w=800",
            "stock": 30,
            "featured": True,
            "is_new": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Complete School Supplies Kit",
            "category": "school-items",
            "price": 1299.00,
            "original_price": 1599.00,
            "description": "Everything students need: pens, pencils, erasers, sharpener, ruler, compass, protractor, and more. Great value pack!",
            "image": "https://images.unsplash.com/photo-1654931800100-2ecf6eee7c64?w=800",
            "stock": 75,
            "featured": False,
            "is_new": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Colorful Gel Pens Set (12 Colors)",
            "category": "pens",
            "price": 249.00,
            "original_price": None,
            "description": "Smooth-writing gel pens in 12 vibrant colors. Perfect for notes, planners, and creative writing. Comfortable grip.",
            "image": "https://images.unsplash.com/photo-1521669145854-0bd392445939?w=800",
            "stock": 150,
            "featured": False,
            "is_new": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Sticky Notes Rainbow Pack",
            "category": "office-supplies",
            "price": 199.00,
            "original_price": 249.00,
            "description": "Colorful sticky notes in 6 neon colors. 100 sheets per pad, 6 pads total. Perfect for reminders and organization.",
            "image": "https://images.unsplash.com/photo-1580934174026-8142803ebb5b?w=800",
            "stock": 200,
            "featured": False,
            "is_new": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Artist Brush Collection (10 Pieces)",
            "category": "art-supplies",
            "price": 699.00,
            "original_price": 899.00,
            "description": "Professional art brushes in various sizes. Ideal for watercolor, acrylic, and oil painting. Premium synthetic bristles.",
            "image": "https://images.unsplash.com/photo-1595446472613-b18ef68e21bc?w=800",
            "stock": 40,
            "featured": True,
            "is_new": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Wooden Desk Organizer",
            "category": "office-supplies",
            "price": 799.00,
            "original_price": None,
            "description": "Elegant wooden desk organizer with multiple compartments. Keep your workspace tidy and professional. Natural finish.",
            "image": "https://images.unsplash.com/photo-1644463589256-02679b9c0767?w=800",
            "stock": 25,
            "featured": False,
            "is_new": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Leather Hardcover Journal",
            "category": "notebooks",
            "price": 499.00,
            "original_price": 599.00,
            "description": "Premium leather-bound journal with lined pages. Perfect for journaling, sketching, or note-taking. 200 pages.",
            "image": "https://images.unsplash.com/photo-1526280760714-f9e8b26f318f?w=800",
            "stock": 60,
            "featured": False,
            "is_new": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Professional Craft Scissors Set",
            "category": "craft-items",
            "price": 399.00,
            "original_price": None,
            "description": "High-quality scissors for all crafting needs. Set includes 3 sizes. Sharp stainless steel blades. Ergonomic handles.",
            "image": "https://images.unsplash.com/photo-1503792501406-2c40da09e1e2?w=800",
            "stock": 80,
            "featured": False,
            "is_new": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Educational Textbook Collection",
            "category": "books",
            "price": 1499.00,
            "original_price": 1799.00,
            "description": "Essential reference books for students. Includes mathematics, science, and language guides. High-quality print.",
            "image": "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800",
            "stock": 35,
            "featured": False,
            "is_new": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Student Pencil Case with Supplies",
            "category": "school-items",
            "price": 349.00,
            "original_price": 449.00,
            "description": "Spacious pencil case pre-filled with essential supplies. Includes pens, pencils, eraser, sharpener, and ruler. Durable zipper.",
            "image": "https://images.unsplash.com/photo-1632822300275-9867abf24bbe?w=800",
            "stock": 120,
            "featured": False,
            "is_new": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    
    await db.products.insert_many(products)
    print(f"✓ Seeded {len(products)} products successfully!")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(seed_products())
