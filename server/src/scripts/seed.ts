import dotenv from "dotenv"
import { connectDatabase, disconnectDatabase } from "../config/database"
import User from "../models/User"
import Product from "../models/Product"
import Artisan from "../models/Artisan"

dotenv.config()

async function seedDatabase() {
  try {
    await connectDatabase()
    console.log("🌱 Starting database seeding...")

    // Clear existing data
    await User.deleteMany({})
    await Product.deleteMany({})
    await Artisan.deleteMany({})

    // Create sample customers
    const customers = await User.create([
      {
        name: "Priya Singh",
        email: "priya@example.com",
        password: "SecurePass123!",
        userType: "customer",
        phone: "9876543210",
        location: "Mumbai",
      },
      {
        name: "Rajesh Kumar",
        email: "rajesh@example.com",
        password: "SecurePass123!",
        userType: "customer",
        phone: "9876543211",
        location: "Delhi",
      },
    ])

    console.log(`✅ Created ${customers.length} customers`)

    // Create sample artisans
    const artisanUsers = await User.create([
      {
        name: "Meera Devi",
        email: "meera.artisan@example.com",
        password: "SecurePass123!",
        userType: "artisan",
        phone: "9876543212",
        location: "Jaipur",
        avatar: "/images/artisans/meera-devi.jpg",
      },
      {
        name: "Arjun Patel",
        email: "arjun.artisan@example.com",
        password: "SecurePass123!",
        userType: "artisan",
        phone: "9876543213",
        location: "Varanasi",
        avatar: "/images/artisans/arjun-patel.jpg",
      },
    ])

    console.log(`✅ Created ${artisanUsers.length} artisans`)

    // Create artisan profiles
    const artisanProfiles = await Artisan.create([
      {
        userId: artisanUsers[0]._id,
        speciality: "Traditional Embroidery",
        category: "Textiles",
        experience: "15 years",
        skills: ["hand embroidery", "traditional patterns", "color coordination"],
        rating: 4.8,
        completedOrders: 250,
        totalEarnings: 450000,
        bankDetails: {
          accountNumber: "1234567890",
          ifscCode: "SBIN0001234",
          accountHolderName: "Meera Devi",
        },
        isApproved: true,
      },
      {
        userId: artisanUsers[1]._id,
        speciality: "Woodcarving",
        category: "Woodwork",
        experience: "20 years",
        skills: ["hand carving", "design", "finishing"],
        rating: 4.7,
        completedOrders: 180,
        totalEarnings: 380000,
        bankDetails: {
          accountNumber: "0987654321",
          ifscCode: "SBIN0005678",
          accountHolderName: "Arjun Patel",
        },
        isApproved: true,
      },
    ])

    console.log(`✅ Created ${artisanProfiles.length} artisan profiles`)

    // Create sample products
    const products = await Product.create([
      {
        name: "Hand-Embroidered Silk Saree",
        description: "Beautiful traditional Jaipur embroidery on pure silk",
        price: 8500,
        originalPrice: 10000,
        category: "Textiles",
        artisanId: artisanUsers[0]._id,
        stock: 5,
        sku: "EMB-SAREE-001",
        images: [
          {
            url: "/images/products/product-1.jpg",
            publicId: "craftsy/products/saree-1",
          },
        ],
        rating: 4.9,
        reviewCount: 45,
        featured: true,
        status: "active",
        productionTime: 14,
        tags: ["embroidery", "saree", "traditional"],
      },
      {
        name: "Hand-Carved Wooden Box",
        description: "Intricate woodcarving with traditional patterns",
        price: 3500,
        category: "Woodwork",
        artisanId: artisanUsers[1]._id,
        stock: 10,
        sku: "WOOD-BOX-001",
        images: [
          {
            url: "/images/products/product-2.jpg",
            publicId: "craftsy/products/box-1",
          },
        ],
        rating: 4.7,
        reviewCount: 32,
        featured: true,
        status: "active",
        productionTime: 7,
        tags: ["woodcarving", "box", "handicraft"],
      },
    ])

    console.log(`✅ Created ${products.length} products`)

    console.log("✨ Database seeding completed successfully!")
    await disconnectDatabase()
  } catch (error) {
    console.error("❌ Seeding failed:", error)
    await disconnectDatabase()
    process.exit(1)
  }
}

seedDatabase()
