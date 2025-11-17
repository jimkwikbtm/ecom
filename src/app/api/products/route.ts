import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const featured = searchParams.get('featured')
    const vendorId = searchParams.get('vendorId')
    
    const skip = (page - 1) * limit
    
    const where: any = {
      status: 'ACTIVE'
    }
    
    if (category) {
      where.category = {
        slug: category
      }
    }
    
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { description: { contains: search } }
      ]
    }
    
    if (featured === 'true') {
      where.featured = true
    }
    
    if (vendorId) {
      where.vendorId = vendorId
    }
    
    const [products, total] = await Promise.all([
      db.product.findMany({
        where,
        include: {
          vendor: {
            select: {
              id: true,
              storeName: true,
              rating: true,
              logo: true
            }
          },
          category: {
            select: {
              id: true,
              name: true,
              slug: true
            }
          },
          _count: {
            select: {
              reviews: true
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        },
        skip,
        take: limit
      }),
      db.product.count({ where })
    ])
    
    // Calculate average rating for each product
    const productsWithRatings = await Promise.all(
      products.map(async (product) => {
        const reviews = await db.review.aggregate({
          where: { productId: product.id },
          _avg: { rating: true },
          _count: true
        })
        
        return {
          ...product,
          avgRating: reviews._avg.rating || 0,
          reviewCount: reviews._count
        }
      })
    )
    
    return NextResponse.json({
      products: productsWithRatings,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      description,
      price,
      comparePrice,
      sku,
      quantity,
      categoryId,
      vendorId,
      images,
      tags,
      weight,
      dimensions
    } = body
    
    // Generate slug from name
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    
    const product = await db.product.create({
      data: {
        name,
        slug,
        description,
        price: parseFloat(price),
        comparePrice: comparePrice ? parseFloat(comparePrice) : null,
        sku,
        quantity: parseInt(quantity),
        categoryId,
        vendorId,
        images: images || '',
        tags: tags || '',
        weight: weight ? parseFloat(weight) : null,
        dimensions,
        status: 'DRAFT'
      },
      include: {
        vendor: {
          select: {
            id: true,
            storeName: true,
            rating: true
          }
        },
        category: {
          select: {
            id: true,
            name: true,
            slug: true
          }
        }
      }
    })
    
    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    console.error('Error creating product:', error)
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    )
  }
}