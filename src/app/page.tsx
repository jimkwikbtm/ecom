'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, ShoppingCart, User, Store, Star, TrendingUp, Package, Truck, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

interface Product {
  id: string
  name: string
  price: number
  comparePrice?: number
  images?: string
  vendor: {
    storeName: string
    rating: number
  }
  rating: number
  reviewCount: number
}

interface Vendor {
  id: string
  storeName: string
  logo?: string
  rating: number
  description?: string
  productCount: number
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const [topVendors, setTopVendors] = useState<Vendor[]>([])
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    // Mock data for now - will be replaced with API calls
    setFeaturedProducts([
      {
        id: '1',
        name: 'Premium Wireless Headphones',
        price: 199.99,
        comparePrice: 299.99,
        images: '/api/placeholder/300/300',
        vendor: { storeName: 'TechStore Pro', rating: 4.8 },
        rating: 4.7,
        reviewCount: 234
      },
      {
        id: '2',
        name: 'Organic Coffee Beans 1kg',
        price: 24.99,
        comparePrice: 34.99,
        images: '/api/placeholder/300/300',
        vendor: { storeName: 'Coffee Masters', rating: 4.9 },
        rating: 4.9,
        reviewCount: 156
      },
      {
        id: '3',
        name: 'Handmade Leather Wallet',
        price: 89.99,
        images: '/api/placeholder/300/300',
        vendor: { storeName: 'Craft Leather Co', rating: 4.6 },
        rating: 4.8,
        reviewCount: 89
      },
      {
        id: '4',
        name: 'Smart Home Security Camera',
        price: 149.99,
        comparePrice: 199.99,
        images: '/api/placeholder/300/300',
        vendor: { storeName: 'Smart Home Hub', rating: 4.7 },
        rating: 4.6,
        reviewCount: 312
      }
    ])

    setTopVendors([
      {
        id: '1',
        storeName: 'TechStore Pro',
        rating: 4.8,
        description: 'Latest electronics and gadgets',
        productCount: 156
      },
      {
        id: '2',
        storeName: 'Coffee Masters',
        rating: 4.9,
        description: 'Premium coffee and accessories',
        productCount: 89
      },
      {
        id: '3',
        storeName: 'Craft Leather Co',
        rating: 4.6,
        description: 'Handcrafted leather goods',
        productCount: 67
      },
      {
        id: '4',
        storeName: 'Smart Home Hub',
        rating: 4.7,
        description: 'Smart home solutions',
        productCount: 234
      }
    ])

    setCartCount(3)
  }, [])

  const features = [
    {
      icon: <Package className="w-6 h-6" />,
      title: 'Wide Product Selection',
      description: 'Thousands of products from trusted vendors'
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: 'Fast Delivery',
      description: 'Quick and reliable shipping options'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Secure Payments',
      description: 'Safe and encrypted payment processing'
    },
    {
      icon: <Store className="w-6 h-6" />,
      title: 'Vendor Verified',
      description: 'All vendors are verified and rated'
    }
  ]

  const categories = [
    { name: 'Electronics', slug: 'electronics', count: 1234 },
    { name: 'Fashion', slug: 'fashion', count: 856 },
    { name: 'Home & Garden', slug: 'home-garden', count: 642 },
    { name: 'Sports', slug: 'sports', count: 423 },
    { name: 'Books', slug: 'books', count: 789 },
    { name: 'Toys', slug: 'toys', count: 312 }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <Store className="w-6 h-6" />
              <span className="text-xl font-bold">MarketHub</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/products" className="text-sm font-medium hover:text-primary">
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
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                  {cartCount}
                </Badge>
              )}
            </Button>

            <Button variant="ghost" size="icon">
              <User className="w-5 h-5" />
            </Button>

            <Button asChild>
              <Link href="/vendor/register">Become a Vendor</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-primary/10 to-primary/5">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Discover Amazing Products from
            <span className="text-primary"> Trusted Vendors</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Shop thousands of quality products from verified vendors. Fast shipping, secure payments, and excellent customer service.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button>Search</Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link key={category.slug} href={`/categories/${category.slug}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <h3 className="font-semibold mb-1">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">{category.count} products</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold">Featured Products</h2>
            <Button variant="outline" asChild>
              <Link href="/products">View All Products</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="p-0">
                  <div className="aspect-square bg-muted rounded-t-lg flex items-center justify-center">
                    <Package className="w-12 h-12 text-muted-foreground" />
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {product.vendor.storeName}
                    </Badge>
                    <div className="flex items-center gap-1 text-xs">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span>{product.vendor.rating}</span>
                    </div>
                  </div>
                  
                  <h3 className="font-semibold mb-2 line-clamp-2">{product.name}</h3>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg font-bold">${product.price}</span>
                    {product.comparePrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        ${product.comparePrice}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{product.rating}</span>
                      <span className="text-muted-foreground">({product.reviewCount})</span>
                    </div>
                    <Button size="sm">Add to Cart</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Top Vendors */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold">Top Vendors</h2>
            <Button variant="outline" asChild>
              <Link href="/vendors">View All Vendors</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topVendors.map((vendor) => (
              <Card key={vendor.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Store className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{vendor.storeName}</h3>
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{vendor.rating}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-4">{vendor.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {vendor.productCount} products
                    </span>
                    <Button variant="outline" size="sm">Visit Store</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Selling?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of vendors already selling on MarketHub
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/vendor/register">Become a Vendor Today</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Store className="w-6 h-6" />
                <span className="text-xl font-bold">MarketHub</span>
              </div>
              <p className="text-muted-foreground">
                Your trusted marketplace for quality products and verified vendors.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">For Customers</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/products" className="hover:text-foreground">Browse Products</Link></li>
                <li><Link href="/vendors" className="hover:text-foreground">Find Vendors</Link></li>
                <li><Link href="/categories" className="hover:text-foreground">Categories</Link></li>
                <li><Link href="/support" className="hover:text-foreground">Help Center</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">For Vendors</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/vendor/register" className="hover:text-foreground">Start Selling</Link></li>
                <li><Link href="/vendor/dashboard" className="hover:text-foreground">Vendor Dashboard</Link></li>
                <li><Link href="/vendor/resources" className="hover:text-foreground">Resources</Link></li>
                <li><Link href="/vendor/support" className="hover:text-foreground">Vendor Support</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/about" className="hover:text-foreground">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-foreground">Contact</Link></li>
                <li><Link href="/careers" className="hover:text-foreground">Careers</Link></li>
                <li><Link href="/blog" className="hover:text-foreground">Blog</Link></li>
              </ul>
            </div>
          </div>
          
          <Separator className="my-8" />
          
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-muted-foreground text-sm">
              © 2024 MarketHub. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-muted-foreground hover:text-foreground text-sm">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-muted-foreground hover:text-foreground text-sm">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-muted-foreground hover:text-foreground text-sm">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}