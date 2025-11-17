import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const search = searchParams.get('search')
    
    const skip = (page - 1) * limit
    
    const where: any = {
      isActive: true
    }
    
    if (search) {
      where.OR = [
        { storeName: { contains: search } },
        { description: { contains: search } }
      ]
    }
    
    const [vendors, total] = await Promise.all([
      db.vendor.findMany({
        where,
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true
            }
          },
          _count: {
            select: {
              products: {
                where: {
                  status: 'ACTIVE'
                }
              }
            }
          }
        },
        orderBy: {
          rating: 'desc'
        },
        skip,
        take: limit
      }),
      db.vendor.count({ where })
    ])
    
    return NextResponse.json({
      vendors,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching vendors:', error)
    return NextResponse.json(
      { error: 'Failed to fetch vendors' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      userId,
      storeName,
      description,
      logo,
      banner,
      address,
      phone,
      email,
      website
    } = body
    
    // Check if user already has a vendor account
    const existingVendor = await db.vendor.findUnique({
      where: { userId }
    })
    
    if (existingVendor) {
      return NextResponse.json(
        { error: 'User already has a vendor account' },
        { status: 400 }
      )
    }
    
    const vendor = await db.vendor.create({
      data: {
        userId,
        storeName,
        description,
        logo,
        banner,
        address,
        phone,
        email,
        website
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    })
    
    // Update user role to VENDOR
    await db.user.update({
      where: { id: userId },
      data: { role: 'VENDOR' }
    })
    
    return NextResponse.json(vendor, { status: 201 })
  } catch (error) {
    console.error('Error creating vendor:', error)
    return NextResponse.json(
      { error: 'Failed to create vendor' },
      { status: 500 }
    )
  }
}