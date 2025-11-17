'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye,
  MoreHorizontal,
  Package
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface Product {
  id: string
  name: string
  slug: string
  price: number
  comparePrice?: number
  quantity: number
  status: string
  featured: boolean
  sku?: string
  category: {
    name: string
    slug: string
  }
  _count: {
    reviews: number
    orderItems: number
  }
  createdAt: string
}

export default function VendorProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')

  useEffect(() => {
    fetchProducts()
  }, [searchQuery, statusFilter, categoryFilter])

  const fetchProducts = async () => {
    try {
      // Mock data for now - will be replaced with API calls
      const mockProducts: Product[] = [
        {
          id: '1',
          name: 'Premium Wireless Headphones',
          slug: 'premium-wireless-headphones',
          price: 199.99,
          comparePrice: 299.99,
          quantity: 50,
          status: 'ACTIVE',
          featured: true,
          sku: 'WH-001',
          category: { name: 'Electronics', slug: 'electronics' },
          _count: { reviews: 234, orderItems: 156 },
          createdAt: '2024-01-15T10:30:00Z'
        },
        {
          id: '2',
          name: 'Smartphone Pro Max',
          slug: 'smartphone-pro-max',
          price: 999.99,
          comparePrice: 1299.99,
          quantity: 25,
          status: 'ACTIVE',
          featured: true,
          sku: 'SP-002',
          category: { name: 'Electronics', slug: 'electronics' },
          _count: { reviews: 89, orderItems: 67 },
          createdAt: '2024-01-10T14:20:00Z'
        },
        {
          id: '3',
          name: 'Laptop Stand Adjustable',
          slug: 'laptop-stand-adjustable',
          price: 49.99,
          quantity: 0,
          status: 'OUT_OF_STOCK',
          featured: false,
          sku: 'LS-003',
          category: { name: 'Electronics', slug: 'electronics' },
          _count: { reviews: 45, orderItems: 23 },
          createdAt: '2024-01-05T09:15:00Z'
        },
        {
          id: '4',
          name: 'USB-C Hub Multiport',
          slug: 'usb-c-hub-multiport',
          price: 79.99,
          quantity: 100,
          status: 'DRAFT',
          featured: false,
          sku: 'UH-004',
          category: { name: 'Electronics', slug: 'electronics' },
          _count: { reviews: 0, orderItems: 0 },
          createdAt: '2024-01-20T16:45:00Z'
        }
      ]

      // Apply filters
      let filteredProducts = mockProducts

      if (searchQuery) {
        filteredProducts = filteredProducts.filter(product =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.sku?.toLowerCase().includes(searchQuery.toLowerCase())
        )
      }

      if (statusFilter !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.status === statusFilter)
      }

      if (categoryFilter !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category.slug === categoryFilter)
      }

      setProducts(filteredProducts)
    } catch (error) {
      console.error('Error fetching products:', error)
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

  const handleDeleteProduct = async (productId: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      try {
        // API call to delete product
        console.log('Deleting product:', productId)
        fetchProducts()
      } catch (error) {
        console.error('Error deleting product:', error)
      }
    }
  }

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
              <Link href="/vendor/dashboard" className="text-sm font-medium hover:text-primary">
                Dashboard
              </Link>
              <Link href="/vendor/products" className="text-sm font-medium text-primary">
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
            <h1 className="text-3xl font-bold">Products</h1>
            <p className="text-muted-foreground">Manage your product listings</p>
          </div>
          <Button asChild>
            <Link href="/vendor/products/new">
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Link>
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="DRAFT">Draft</SelectItem>
                  <SelectItem value="OUT_OF_STOCK">Out of Stock</SelectItem>
                  <SelectItem value="ARCHIVED">Archived</SelectItem>
                </SelectContent>
              </Select>

              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="electronics">Electronics</SelectItem>
                  <SelectItem value="fashion">Fashion</SelectItem>
                  <SelectItem value="home-garden">Home & Garden</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Products Table */}
        <Card>
          <CardHeader>
            <CardTitle>Product Listings</CardTitle>
            <CardDescription>
              {products.length} product{products.length !== 1 ? 's' : ''} found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Sales</TableHead>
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
                        {product.featured && (
                          <Badge variant="secondary" className="mt-1">Featured</Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{product.sku || 'N/A'}</span>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">${product.price}</div>
                        {product.comparePrice && (
                          <div className="text-sm text-muted-foreground line-through">
                            ${product.comparePrice}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={product.quantity === 0 ? 'text-red-600' : ''}>
                        {product.quantity}
                      </span>
                    </TableCell>
                    <TableCell>{getStatusBadge(product.status)}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{product._count.orderItems} sales</div>
                        <div className="text-muted-foreground">
                          {product._count.reviews} reviews
                        </div>
                      </div>
                    </TableCell>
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
                          <DropdownMenuItem 
                            className="text-red-600"
                            onClick={() => handleDeleteProduct(product.id)}
                          >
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

            {products.length === 0 && (
              <div className="text-center py-12">
                <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No products found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchQuery || statusFilter !== 'all' || categoryFilter !== 'all'
                    ? 'Try adjusting your filters'
                    : 'Get started by adding your first product'
                  }
                </p>
                <Button asChild>
                  <Link href="/vendor/products/new">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Product
                  </Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}