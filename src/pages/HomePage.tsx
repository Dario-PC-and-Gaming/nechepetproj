import React from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface House {
  id: number
  title: string
  price: number
  location: string
  bedrooms: number
  bathrooms: number
  sqft: number
  image: string
  description?: string
}

const featuredHouses: House[] = [
  {
    id: 1,
    title: "Modern Family Home",
    price: 450000,
    location: "Downtown District",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2800,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop",
    description: "This is a modern family home with a spacious living area, modern kitchen, and a large backyard."
  },
  {
    id: 2,
    title: "Cozy Townhouse",
    price: 320000,
    location: "Suburban Heights",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1800,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Luxury Penthouse",
    price: 750000,
    location: "City Center",
    bedrooms: 3,
    bathrooms: 4,
    sqft: 3200,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop"
  }
]

const HomePage: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Find Your Dream Home</h1>
          <p className="text-xl mb-8 text-primary-foreground/90">Discover the perfect property in your favorite neighborhood</p>
          <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
            Browse Properties
          </Button>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Search Properties</h2>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4">
            <Input 
              type="text" 
              placeholder="Location" 
              className="h-12"
            />
            <Select>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Price Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="100-200">$100k - $200k</SelectItem>
                <SelectItem value="200-400">$200k - $400k</SelectItem>
                <SelectItem value="400-600">$400k - $600k</SelectItem>
                <SelectItem value="600+">$600k+</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Bedrooms" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1</SelectItem>
                <SelectItem value="2">2</SelectItem>
                <SelectItem value="3">3</SelectItem>
                <SelectItem value="4+">4+</SelectItem>
              </SelectContent>
            </Select>
            <Button className="h-12">
              Search
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Properties</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredHouses.map((house) => (
              <Card key={house.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img src={house.image} alt={house.title} className="w-full h-48 object-cover" />
                  <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-md font-semibold">
                    ${house.price.toLocaleString()}
                  </div>
                </div>
                <CardHeader>
                  <CardTitle>{house.title}</CardTitle>
                  <CardDescription>{house.location}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between text-sm text-muted-foreground mb-4">
                    <span>{house.bedrooms} beds</span>
                    <span>{house.bathrooms} baths</span>
                    <span>{house.sqft.toLocaleString()} sqft</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    View Details
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="stat-item">
              <h3 className="text-4xl font-bold text-primary mb-2">500+</h3>
              <p className="text-muted-foreground">Properties Sold</p>
            </div>
            <div className="stat-item">
              <h3 className="text-4xl font-bold text-primary mb-2">50+</h3>
              <p className="text-muted-foreground">Happy Clients</p>
            </div>
            <div className="stat-item">
              <h3 className="text-4xl font-bold text-primary mb-2">10+</h3>
              <p className="text-muted-foreground">Years Experience</p>
            </div>
            <div className="stat-item">
              <h3 className="text-4xl font-bold text-primary mb-2">24/7</h3>
              <p className="text-muted-foreground">Support Available</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage 