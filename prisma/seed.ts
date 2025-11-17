import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create categories
  const electronics = await prisma.category.create({
    data: {
      name: 'Electronics',
      slug: 'electronics',
      description: 'Electronic devices and gadgets'
    }
  })

  const fashion = await prisma.category.create({
    data: {
      name: 'Fashion',
      slug: 'fashion',
      description: 'Clothing and accessories'
    }
  })

  const home = await prisma.category.create({
    data: {
      name: 'Home & Garden',
      slug: 'home-garden',
      description: 'Home improvement and garden supplies'
    }
  })

  // Create users
  const vendorUser1 = await prisma.user.create({
    data: {
      email: 'techstore@example.com',
      name: 'Tech Store Owner',
      role: 'VENDOR'
    }
  })

  const vendorUser2 = await prisma.user.create({
    data: {
      email: 'coffee@example.com',
      name: 'Coffee Master',
      role: 'VENDOR'
    }
  })

  const customerUser = await prisma.user.create({
    data: {
      email: 'customer@example.com',
      name: 'John Doe',
      role: 'CUSTOMER'
    }
  })

  // Create vendors
  const techStore = await prisma.vendor.create({
    data: {
      userId: vendorUser1.id,
      storeName: 'TechStore Pro',
      description: 'Latest electronics and gadgets',
      rating: 4.8
    }
  })

  const coffeeMasters = await prisma.vendor.create({
    data: {
      userId: vendorUser2.id,
      storeName: 'Coffee Masters',
      description: 'Premium coffee and accessories',
      rating: 4.9
    }
  })

  // Create products
  await prisma.product.createMany({
    data: [
      {
        name: 'Premium Wireless Headphones',
        slug: 'premium-wireless-headphones',
        description: 'High-quality wireless headphones with noise cancellation',
        price: 199.99,
        comparePrice: 299.99,
        sku: 'WH-001',
        quantity: 50,
        vendorId: techStore.id,
        categoryId: electronics.id,
        status: 'ACTIVE',
        featured: true
      },
      {
        name: 'Smartphone Pro Max',
        slug: 'smartphone-pro-max',
        description: 'Latest flagship smartphone with advanced features',
        price: 999.99,
        comparePrice: 1299.99,
        sku: 'SP-002',
        quantity: 25,
        vendorId: techStore.id,
        categoryId: electronics.id,
        status: 'ACTIVE',
        featured: true
      },
      {
        name: 'Organic Coffee Beans 1kg',
        slug: 'organic-coffee-beans-1kg',
        description: 'Premium organic coffee beans from sustainable farms',
        price: 24.99,
        comparePrice: 34.99,
        sku: 'CB-003',
        quantity: 100,
        vendorId: coffeeMasters.id,
        categoryId: home.id,
        status: 'ACTIVE',
        featured: true
      },
      {
        name: 'Coffee Maker Deluxe',
        slug: 'coffee-maker-deluxe',
        description: 'Professional-grade coffee maker for home use',
        price: 149.99,
        sku: 'CM-004',
        quantity: 30,
        vendorId: coffeeMasters.id,
        categoryId: home.id,
        status: 'ACTIVE'
      }
    ]
  })

  // Create reviews
  const products = await prisma.product.findMany()
  
  for (const product of products.slice(0, 2)) {
    await prisma.review.create({
      data: {
        productId: product.id,
        userId: customerUser.id,
        rating: 5,
        title: 'Excellent product!',
        content: 'Really happy with this purchase. Highly recommended!',
        verified: true
      }
    })
  }

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })