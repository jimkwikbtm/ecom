'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, Store, Upload, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Separator } from '@/components/ui/separator'
import { Progress } from '@/components/ui/progress'

interface VendorForm {
  // Store Information
  storeName: string
  storeDescription: string
  storeEmail: string
  storePhone: string
  storeWebsite: string
  storeAddress: string
  
  // Business Information
  businessType: string
  taxId: string
  businessRegistration: string
  
  // Owner Information
  ownerName: string
  ownerEmail: string
  ownerPhone: string
  
  // Policies
  returnPolicy: string
  shippingPolicy: string
  
  // Agreement
  termsAccepted: boolean
  privacyAccepted: boolean
}

export default function VendorRegisterPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [formData, setFormData] = useState<VendorForm>({
    storeName: '',
    storeDescription: '',
    storeEmail: '',
    storePhone: '',
    storeWebsite: '',
    storeAddress: '',
    businessType: '',
    taxId: '',
    businessRegistration: '',
    ownerName: '',
    ownerEmail: '',
    ownerPhone: '',
    returnPolicy: '',
    shippingPolicy: '',
    termsAccepted: false,
    privacyAccepted: false
  })

  const steps = [
    { id: 1, title: 'Store Information', description: 'Basic store details' },
    { id: 2, title: 'Business Information', description: 'Business verification' },
    { id: 3, title: 'Policies', description: 'Store policies' },
    { id: 4, title: 'Review & Submit', description: 'Review and submit' }
  ]

  const handleInputChange = (field: keyof VendorForm, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setIsComplete(true)
    } catch (error) {
      console.error('Error submitting vendor application:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const progress = (currentStep / steps.length) * 100

  if (isComplete) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-16">
          <Card className="max-w-2xl mx-auto text-center">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h1 className="text-3xl font-bold mb-4">Application Submitted!</h1>
              <p className="text-muted-foreground mb-6">
                Thank you for your interest in becoming a vendor. Your application has been submitted and is currently under review.
              </p>
              <div className="bg-muted p-4 rounded-lg mb-6">
                <p className="text-sm text-muted-foreground">Application Reference</p>
                <p className="text-xl font-semibold">VEN-{Date.now().toString().slice(-8)}</p>
              </div>
              <p className="text-sm text-muted-foreground mb-6">
                We'll review your application within 2-3 business days and send you an email with the next steps.
              </p>
              <div className="flex gap-4 justify-center">
                <Button asChild>
                  <Link href="/vendor/dashboard">Go to Dashboard</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/">Back to Home</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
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
              <Store className="w-6 h-6" />
              <span className="text-xl font-bold">MarketHub</span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <div className="w-8 h-8 bg-muted rounded-full" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      currentStep > step.id
                        ? 'bg-primary text-primary-foreground'
                        : currentStep === step.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {currentStep > step.id ? <Check className="w-4 h-4" /> : step.id}
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`w-full h-1 mx-2 ${
                        currentStep > step.id ? 'bg-primary' : 'bg-muted'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-sm">
              {steps.map((step) => (
                <div key={step.id} className="text-center">
                  <div className={`font-medium ${
                    currentStep >= step.id ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {step.title}
                  </div>
                  <div className="text-xs text-muted-foreground">{step.description}</div>
                </div>
              ))}
            </div>
            <Progress value={progress} className="mt-4" />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="w-5 h-5" />
                Become a Vendor
              </CardTitle>
              <CardDescription>
                Join thousands of vendors selling on MarketHub
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit}>
                {/* Step 1: Store Information */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Store Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="storeName">Store Name *</Label>
                          <Input
                            id="storeName"
                            value={formData.storeName}
                            onChange={(e) => handleInputChange('storeName', e.target.value)}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="storeEmail">Store Email *</Label>
                          <Input
                            id="storeEmail"
                            type="email"
                            value={formData.storeEmail}
                            onChange={(e) => handleInputChange('storeEmail', e.target.value)}
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <Label htmlFor="storeDescription">Store Description *</Label>
                        <Textarea
                          id="storeDescription"
                          placeholder="Tell customers about your store..."
                          value={formData.storeDescription}
                          onChange={(e) => handleInputChange('storeDescription', e.target.value)}
                          rows={4}
                          required
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <div>
                          <Label htmlFor="storePhone">Store Phone *</Label>
                          <Input
                            id="storePhone"
                            type="tel"
                            value={formData.storePhone}
                            onChange={(e) => handleInputChange('storePhone', e.target.value)}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="storeWebsite">Store Website</Label>
                          <Input
                            id="storeWebsite"
                            type="url"
                            placeholder="https://yourstore.com"
                            value={formData.storeWebsite}
                            onChange={(e) => handleInputChange('storeWebsite', e.target.value)}
                          />
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <Label htmlFor="storeAddress">Store Address *</Label>
                        <Input
                          id="storeAddress"
                          value={formData.storeAddress}
                          onChange={(e) => handleInputChange('storeAddress', e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Business Information */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Business Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="businessType">Business Type *</Label>
                          <Input
                            id="businessType"
                            placeholder="e.g., LLC, Sole Proprietorship"
                            value={formData.businessType}
                            onChange={(e) => handleInputChange('businessType', e.target.value)}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="taxId">Tax ID *</Label>
                          <Input
                            id="taxId"
                            placeholder="Tax identification number"
                            value={formData.taxId}
                            onChange={(e) => handleInputChange('taxId', e.target.value)}
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <Label htmlFor="businessRegistration">Business Registration Number *</Label>
                        <Input
                          id="businessRegistration"
                          placeholder="Business registration number"
                          value={formData.businessRegistration}
                          onChange={(e) => handleInputChange('businessRegistration', e.target.value)}
                          required
                        />
                      </div>
                      
                      <Separator className="my-6" />
                      
                      <h4 className="font-semibold mb-4">Owner Information</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="ownerName">Owner Name *</Label>
                          <Input
                            id="ownerName"
                            value={formData.ownerName}
                            onChange={(e) => handleInputChange('ownerName', e.target.value)}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="ownerEmail">Owner Email *</Label>
                          <Input
                            id="ownerEmail"
                            type="email"
                            value={formData.ownerEmail}
                            onChange={(e) => handleInputChange('ownerEmail', e.target.value)}
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <Label htmlFor="ownerPhone">Owner Phone *</Label>
                        <Input
                          id="ownerPhone"
                          type="tel"
                          value={formData.ownerPhone}
                          onChange={(e) => handleInputChange('ownerPhone', e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Policies */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Store Policies</h3>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="returnPolicy">Return Policy *</Label>
                          <Textarea
                            id="returnPolicy"
                            placeholder="Describe your return policy..."
                            value={formData.returnPolicy}
                            onChange={(e) => handleInputChange('returnPolicy', e.target.value)}
                            rows={4}
                            required
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="shippingPolicy">Shipping Policy *</Label>
                          <Textarea
                            id="shippingPolicy"
                            placeholder="Describe your shipping policy..."
                            value={formData.shippingPolicy}
                            onChange={(e) => handleInputChange('shippingPolicy', e.target.value)}
                            rows={4}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Review & Submit */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Review Your Application</h3>
                      <div className="bg-muted p-6 rounded-lg space-y-4">
                        <div>
                          <h4 className="font-medium mb-2">Store Information</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                            <div><span className="font-medium">Store Name:</span> {formData.storeName}</div>
                            <div><span className="font-medium">Email:</span> {formData.storeEmail}</div>
                            <div><span className="font-medium">Phone:</span> {formData.storePhone}</div>
                            <div><span className="font-medium">Website:</span> {formData.storeWebsite || 'Not provided'}</div>
                          </div>
                        </div>
                        
                        <Separator />
                        
                        <div>
                          <h4 className="font-medium mb-2">Business Information</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                            <div><span className="font-medium">Business Type:</span> {formData.businessType}</div>
                            <div><span className="font-medium">Tax ID:</span> {formData.taxId}</div>
                            <div><span className="font-medium">Owner:</span> {formData.ownerName}</div>
                            <div><span className="font-medium">Owner Email:</span> {formData.ownerEmail}</div>
                          </div>
                        </div>
                        
                        <Separator />
                        
                        <div>
                          <h4 className="font-medium mb-2">Policies</h4>
                          <div className="text-sm">
                            <div className="mb-2">
                              <span className="font-medium">Return Policy:</span>
                              <p className="text-muted-foreground mt-1">{formData.returnPolicy}</p>
                            </div>
                            <div>
                              <span className="font-medium">Shipping Policy:</span>
                              <p className="text-muted-foreground mt-1">{formData.shippingPolicy}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-3 mt-6">
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="terms"
                            checked={formData.termsAccepted}
                            onCheckedChange={(checked) => handleInputChange('termsAccepted', checked as boolean)}
                            required
                          />
                          <Label htmlFor="terms">
                            I agree to the Vendor Terms of Service *
                          </Label>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="privacy"
                            checked={formData.privacyAccepted}
                            onCheckedChange={(checked) => handleInputChange('privacyAccepted', checked as boolean)}
                            required
                          />
                          <Label htmlFor="privacy">
                            I agree to the Privacy Policy *
                          </Label>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 1}
                  >
                    Previous
                  </Button>
                  
                  {currentStep < steps.length ? (
                    <Button type="button" onClick={handleNext}>
                      Next
                    </Button>
                  ) : (
                    <Button type="submit" disabled={isSubmitting || !formData.termsAccepted || !formData.privacyAccepted}>
                      {isSubmitting ? 'Submitting...' : 'Submit Application'}
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}