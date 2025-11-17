'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Plus, 
  Package, 
  ShoppingCart, 
  Users, 
  TrendingUp, 
  Star,
  Edit,
  Trash2,
  Eye,
  MoreHorizontal
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

interface Product {
  id: string
  name: string
  price: number
  quantity: number
  status: string
  featured: boolean
  category: {
    name: string
  }
  _count: {
    reviews: number
    orderItems: number
  }
}

interface DashboardStats {
  totalProducts: number
  totalOrders: number
  totalRevenue: number
  averageRating: number
  recentOrders: any[]
  topProducts: any[]
}

export default function VendorDashboard() {
  const [products, setProducts] = useState<Product[]>([])
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    averageRating: 0,
    recentOrders: [],
    topProducts: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      // Mock data for now - will be replaced with API calls
      setProducts([
        {
          id: '1',
          name: 'Premium Wireless Headphones',
          price: 199.99,
          quantity: 50,
          status: 'ACTIVE',
          featured: true,
          category: { name: 'Electronics' },
          _count: { reviews: 234, orderItems: 156 }
        },
        {
          id: '2',
          name: 'Smartphone Pro Max',
          price: 999.99,
          quantity: 25,
          status: 'ACTIVE',
          featured: true,
          category: { name: 'Electronics' },
          _count: { reviews: 89, orderItems: 67 }
        },
        {
          id: '3',
          name: 'Laptop Stand Adjustable',
          price: 49.99,
          quantity: 0,
          status: 'OUT_OF_STOCK',
          featured: false,
          category: { name: 'Electronics' },
          _count: { reviews: 45, orderItems: 23 }
        }
      ])

      setStats({
        totalProducts: 12,
        totalOrders: 234,
        totalRevenue: 45678.90,
        averageRating: 4.7,
        recentOrders: [
          { id: 'ORD-001', customer: 'John Doe', total: 299.99, status: 'CONFIRMED' },
          { id: 'ORD-002', customer: 'Jane Smith', total: 199.99, status: 'PROCESSING' },
          { id: 'ORD-003', customer: 'Bob Johnson', total: 599.99, status: 'SHIPPED' }
        ],
        topProducts: [
          { name: 'Premium Wireless Headphones', sales: 156, revenue: 31198.44 },
          { name: 'Smartphone Pro Max', sales: 67, revenue: 66999.33 },
          { name: 'Laptop Stand Adjustable', sales: 23, revenue: 1149.77 }
        ]
      })
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
      'ACTIVE': 'default',
      'DRAFT': 'secondary',
      'OUT_OF_STOCK': 'destructive',
      'ARCHIVED': 'outline'
    }
    return <Badge variant={variants[status] || 'secondary'}>{status}</Badge>
  }

  const statCards = [
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: <Package className="w-5 h-5" />,
      description: 'Active products in store'
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: <ShoppingCart className="w-5 h-5" />,
      description: 'Orders received'
    },
    {
      title: 'Total Revenue',
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: <TrendingUp className="w-5 h-5" />,
      description: 'Lifetime revenue'
    },
    {
      title: 'Average Rating',
      value: stats.averageRating.toFixed(1),
      icon: <Star className="w-5 h-5" />,
      description: 'Customer satisfaction'
    }
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <Package className="w-6 h-6" />
              <span className="text-xl font-bold">MarketHub</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/vendor/dashboard" className="text-sm font-medium text-primary">
                Dashboard
              </Link>
              <Link href="/vendor/products" className="text-sm font-medium hover:text-primary">
                Products
              </Link>
              <Link href="/vendor/orders" className="text-sm font-medium hover:text-primary">
                Orders
              </Link>
              <Link href="/vendor/analytics" className="text-sm font-medium hover:text-primary">
                Analytics
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="outline" asChild>
              <Link href="/vendor/profile">Store Profile</Link>
            </Button>
            <Button asChild>
              <Link href="/vendor/products/new">
                <Plus className="w-4 h-4 mr-2" />
                Add Product
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Vendor Dashboard</h1>
            <p className="text-muted-foreground">Manage your store and track performance</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <Link href="/vendor">View Store</Link>
            </Button>
            <Button asChild>
              <Link href="/vendor/products/new">
                <Plus className="w-4 h-4 mr-2" />
                Add Product
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <div className="text-muted-foreground">{stat.icon}</div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Products */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Products</CardTitle>
                    <CardDescription>Your latest product listings</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/vendor/products">View All</Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{product.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {product.category.name}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>${product.price}</TableCell>
                        <TableCell>
                          <span className={product.quantity === 0 ? 'text-red-600' : ''}>
                            {product.quantity}
                          </span>
                        </TableCell>
                        <TableCell>{getStatusBadge(product.status)}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem asChild>
                                <Link href={`/vendor/products/${product.id}`}>
                                  <Eye className="w-4 h-4 mr-2" />
                                  View
                                </Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem asChild>
                                <Link href={`/vendor/products/${product.id}/edit`}>
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit
                                </Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          {/* Recent Orders */}
          <div>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Orders</CardTitle>
                    <CardDescription>Latest customer orders</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/vendor/orders">View All</Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stats.recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{order.id}</div>
                        <div className="text-sm text-muted-foreground">{order.customer}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">${order.total}</div>
                        <Badge variant="outline" className="text-xs">
                          {order.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Products */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Top Products</CardTitle>
                <CardDescription>Best performing products</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stats.topProducts.map((product, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {product.sales} sales
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">${product.revenue}</div>
                        <div className="text-sm text-muted-foreground">revenue</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}