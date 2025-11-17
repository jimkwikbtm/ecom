'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, ShoppingCart, Star, Filter, Grid, List, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Slider } from '@/components/ui/slider'

interface Product {
  id: string
  name: string
  slug: string
  price: number
  comparePrice?: number
  images?: string
  quantity: number
  status: string
  featured: boolean
  vendor: {
    id: string
    storeName: string
    rating: number
  }
  category: {
    name: string
    slug: string
  }
  avgRating: number
  reviewCount: number
}

interface Category {
  id: string
  name: string
  slug: string
  _count: {
    products: number
  }
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    fetchProducts()
    fetchCategories()
  }, [searchQuery, selectedCategory, sortBy, priceRange])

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
          images: '/api/placeholder/300/300',
          quantity: 50,
          status: 'ACTIVE',
          featured: true,
          vendor: { id: '1', storeName: 'TechStore Pro', rating: 4.8 },
          category: { name: 'Electronics', slug: 'electronics' },
          avgRating: 4.7,
          reviewCount: 234
        },
        {
          id: '2',
          name: 'Organic Coffee Beans 1kg',
          slug: 'organic-coffee-beans-1kg',
          price: 24.99,
          comparePrice: 34.99,
          images: '/api/placeholder/300/300',
          quantity: 100,
          status: 'ACTIVE',
          featured: true,
          vendor: { id: '2', storeName: 'Coffee Masters', rating: 4.9 },
          category: { name: 'Food & Beverage', slug: 'food-beverage' },
          avgRating: 4.9,
          reviewCount: 156
        },
        {
          id: '3',
          name: 'Handmade Leather Wallet',
          slug: 'handmade-leather-wallet',
          price: 89.99,
          images: '/api/placeholder/300/300',
          quantity: 30,
          status: 'ACTIVE',
          featured: false,
          vendor: { id: '3', storeName: 'Craft Leather Co', rating: 4.6 },
          category: { name: 'Fashion', slug: 'fashion' },
          avgRating: 4.8,
          reviewCount: 89
        },
        {
          id: '4',
          name: 'Smart Home Security Camera',
          slug: 'smart-home-security-camera',
          price: 149.99,
          comparePrice: 199.99,
          images: '/api/placeholder/300/300',
          quantity: 75,
          status: 'ACTIVE',
          featured: true,
          vendor: { id: '4', storeName: 'Smart Home Hub', rating: 4.7 },
          category: { name: 'Electronics', slug: 'electronics' },
          avgRating: 4.6,
          reviewCount: 312
        },
        {
          id: '5',
          name: 'Yoga Mat Premium',
          slug: 'yoga-mat-premium',
          price: 39.99,
          images: '/api/placeholder/300/300',
          quantity: 60,
          status: 'ACTIVE',
          featured: false,
          vendor: { id: '5', storeName: 'Fitness Gear Pro', rating: 4.5 },
          category: { name: 'Sports', slug: 'sports' },
          avgRating: 4.4,
          reviewCount: 67
        },
        {
          id: '6',
          name: 'Ceramic Plant Pot Set',
          slug: 'ceramic-plant-pot-set',
          price: 29.99,
          images: '/api/placeholder/300/300',
          quantity: 40,
          status: 'ACTIVE',
          featured: false,
          vendor: { id: '6', storeName: 'Garden Paradise', rating: 4.8 },
          category: { name: 'Home & Garden', slug: 'home-garden' },
          avgRating: 4.7,
          reviewCount: 45
        }
      ]

      // Apply filters
      let filteredProducts = mockProducts

      if (searchQuery) {
        filteredProducts = filteredProducts.filter(product =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description?.toLowerCase().includes(searchQuery.toLowerCase())
        )
      }

      if (selectedCategory !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category.slug === selectedCategory)
      }

      // Filter by price range
      filteredProducts = filteredProducts.filter(product => 
        product.price >= priceRange[0] && product.price <= priceRange[1]
      )

      // Sort products
      filteredProducts.sort((a, b) => {
        switch (sortBy) {
          case 'price-low':
            return a.price - b.price
          case 'price-high':
            return b.price - a.price
          case 'rating':
            return b.avgRating - a.avgRating
          case 'reviews':
            return b.reviewCount - a.reviewCount
          case 'newest':
          default:
            return 0
        }
      })

      setProducts(filteredProducts)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const mockCategories: Category[] = [
        { id: '1', name: 'Electronics', slug: 'electronics', _count: { products: 234 } },
        { id: '2', name: 'Fashion', slug: 'fashion', _count: { products: 156 } },
        { id: '3', name: 'Home & Garden', slug: 'home-garden', _count: { products: 89 } },
        { id: '4', name: 'Sports', slug: 'sports', _count: { products: 67 } },
        { id: '5', name: 'Food & Beverage', slug: 'food-beverage', _count: { products: 45 } }
      ]
      setCategories(mockCategories)
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const addToCart = async (productId: string) => {
    try {
      // API call to add to cart
      console.log('Adding to cart:', productId)
      setCartCount(prev => prev + 1)
    } catch (error) {
      console.error('Error adding to cart:', error)
    }
  }

  const addToWishlist = async (productId: string) => {
    try {
      // API call to add to wishlist
      console.log('Adding to wishlist:', productId)
    } catch (error) {
      console.error('Error adding to wishlist:', error)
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
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary rounded" />
              <span className="text-xl font-bold">MarketHub</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/products" className="text-sm font-medium text-primary">
                Products
              </Link>
              <Link href="/vendors" className="text-sm font-medium hover:text-primary">
                Vendors
              </Link>
              <Link href="/categories" className="text-sm font-medium hover:text-primary">
                Categories
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
              />
            </div>

            <Button variant="ghost" size="icon" className="relative">
              <Heart className="w-5 h-5" />
            </Button>

            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                  {cartCount}
                </Badge>
              )}
            </Button>

            <Button variant="ghost" size="icon">
              <div className="w-8 h-8 bg-muted rounded-full" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search Bar (Mobile) */}
        <div className="md:hidden mb-6">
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

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Products</h1>
            <p className="text-muted-foreground">
              Discover amazing products from trusted vendors
            </p>
          </div>
          
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="reviews">Most Reviews</SelectItem>
              </SelectContent>
            </Select>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                  <SheetDescription>
                    Refine your product search
                  </SheetDescription>
                </SheetHeader>
                
                <div className="mt-6 space-y-6">
                  <div>
                    <h3 className="font-medium mb-3">Category</h3>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.slug}>
                            {category.name} ({category._count.products})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <h3 className="font-medium mb-3">Price Range</h3>
                    <div className="space-y-3">
                      <Slider
                        value={priceRange}
                        onValueChange={setPriceRange}
                        max={1000}
                        step={10}
                        className="w-full"
                      />
                      <div className="flex items-center justify-between text-sm">
                        <span>${priceRange[0]}</span>
                        <span>${priceRange[1]}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Filters (Desktop) */}
        <div className="hidden lg:block">
          <div className="flex gap-8">
            <aside className="w-64 flex-shrink-0">
              <Card>
                <CardHeader>
                  <CardTitle>Filters</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-3">Category</h3>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.slug}>
                            {category.name} ({category._count.products})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <h3 className="font-medium mb-3">Price Range</h3>
                    <div className="space-y-3">
                      <Slider
                        value={priceRange}
                        onValueChange={setPriceRange}
                        max={1000}
                        step={10}
                        className="w-full"
                      />
                      <div className="flex items-center justify-between text-sm">
                        <span>${priceRange[0]}</span>
                        <span>${priceRange[1]}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </aside>

            {/* Products Grid/List */}
            <div className="flex-1">
              <div className="mb-4">
                <p className="text-muted-foreground">
                  {products.length} product{products.length !== 1 ? 's' : ''} found
                </p>
              </div>

              {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <Card key={product.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader className="p-0">
                        <div className="aspect-square bg-muted rounded-t-lg flex items-center justify-center">
                          <div className="w-16 h-16 bg-muted-foreground/20 rounded" />
                        </div>
                      </CardHeader>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary" className="text-xs">
                            {product.vendor.storeName}
                          </Badge>
                          {product.featured && (
                            <Badge variant="outline" className="text-xs">Featured</Badge>
                          )}
                        </div>
                        
                        <h3 className="font-semibold mb-2 line-clamp-2">
                          <Link href={`/products/${product.slug}`} className="hover:text-primary">
                            {product.name}
                          </Link>
                        </h3>
                        
                        <div className="flex items-center gap-2 mb-3">
                          <div className="flex items-center gap-1 text-sm">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span>{product.avgRating}</span>
                            <span className="text-muted-foreground">({product.reviewCount})</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-lg font-bold">${product.price}</span>
                          {product.comparePrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              ${product.comparePrice}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <Button 
                            size="sm" 
                            className="flex-1"
                            onClick={() => addToCart(product.id)}
                          >
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            Add to Cart
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => addToWishlist(product.id)}
                          >
                            <Heart className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {products.map((product) => (
                    <Card key={product.id}>
                      <CardContent className="p-6">
                        <div className="flex gap-6">
                          <div className="w-24 h-24 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                            <div className="w-12 h-12 bg-muted-foreground/20 rounded" />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <div className="flex items-center gap-2 mb-2">
                                  <Badge variant="secondary" className="text-xs">
                                    {product.vendor.storeName}
                                  </Badge>
                                  {product.featured && (
                                    <Badge variant="outline" className="text-xs">Featured</Badge>
                                  )}
                                </div>
                                
                                <h3 className="text-lg font-semibold mb-2">
                                  <Link href={`/products/${product.slug}`} className="hover:text-primary">
                                    {product.name}
                                  </Link>
                                </h3>
                                
                                <div className="flex items-center gap-4 mb-3">
                                  <div className="flex items-center gap-1 text-sm">
                                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    <span>{product.avgRating}</span>
                                    <span className="text-muted-foreground">({product.reviewCount})</span>
                                  </div>
                                  <span className="text-sm text-muted-foreground">
                                    {product.category.name}
                                  </span>
                                  <span className="text-sm text-muted-foreground">
                                    {product.quantity} in stock
                                  </span>
                                </div>
                              </div>
                              
                              <div className="text-right">
                                <div className="flex items-center gap-2 mb-3">
                                  <span className="text-xl font-bold">${product.price}</span>
                                  {product.comparePrice && (
                                    <span className="text-sm text-muted-foreground line-through">
                                      ${product.comparePrice}
                                    </span>
                                  )}
                                </div>
                                
                                <div className="flex items-center gap-2">
                                  <Button 
                                    size="sm"
                                    onClick={() => addToCart(product.id)}
                                  >
                                    <ShoppingCart className="w-4 h-4 mr-2" />
                                    Add to Cart
                                  </Button>
                                  <Button 
                                    variant="outline" 
                                    size="sm"
                                    onClick={() => addToWishlist(product.id)}
                                  >
                                    <Heart className="w-4 h-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {products.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-muted rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Search className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium mb-2">No products found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your filters or search terms
                  </p>
                  <Button onClick={() => {
                    setSearchQuery('')
                    setSelectedCategory('all')
                    setPriceRange([0, 1000])
                  }}>
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Products */}
        <div className="lg:hidden">
          <div className="mb-4">
            <p className="text-muted-foreground">
              {products.length} product{products.length !== 1 ? 's' : ''} found
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {products.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="p-0">
                  <div className="aspect-square bg-muted rounded-t-lg flex items-center justify-center">
                    <div className="w-16 h-16 bg-muted-foreground/20 rounded" />
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {product.vendor.storeName}
                    </Badge>
                    {product.featured && (
                      <Badge variant="outline" className="text-xs">Featured</Badge>
                    )}
                  </div>
                  
                  <h3 className="font-semibold mb-2 line-clamp-2">
                    <Link href={`/products/${product.slug}`} className="hover:text-primary">
                      {product.name}
                    </Link>
                  </h3>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{product.avgRating}</span>
                      <span className="text-muted-foreground">({product.reviewCount})</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg font-bold">${product.price}</span>
                    {product.comparePrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        ${product.comparePrice}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Button 
                      size="sm" 
                      className="flex-1"
                      onClick={() => addToCart(product.id)}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => addToWishlist(product.id)}
                    >
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {products.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted rounded-full mx-auto mb-4 flex items-center justify-center">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-2">No products found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your filters or search terms
              </p>
              <Button onClick={() => {
                setSearchQuery('')
                setSelectedCategory('all')
                setPriceRange([0, 1000])
              }}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}