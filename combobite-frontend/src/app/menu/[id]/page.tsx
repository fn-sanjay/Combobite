"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { motion } from "framer-motion"
import { ArrowLeft, Heart, Plus, Minus, Star, ShoppingCart } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/hooks/use-auth"

type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  rating: number
  isPopular: boolean
  ingredients: string[]
  nutritionalInfo: {
    calories: number
    protein: number
    carbs: number
    fat: number
  }
  relatedItems: string[]
}

export default function MenuItemPage({ params }: { params: { id: string } }) {
  const [menuItem, setMenuItem] = useState<MenuItem | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const { toast } = useToast()
  const { user } = useAuth()

  useEffect(() => {
    // Simulate API call to fetch menu item details
    const fetchMenuItem = async () => {
      try {
        // In a real app, you would call your API: GET /menu/{id}
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Mock data
        const mockMenuItem: MenuItem = {
          id: params.id,
          name: "Classic Burger",
          description:
            "Juicy beef patty with lettuce, tomato, and our special sauce on a toasted brioche bun. Served with a side of crispy fries.",
          price: 12.99,
          image: "/placeholder.svg?height=600&width=600",
          category: "burgers",
          rating: 4.8,
          isPopular: true,
          ingredients: ["Beef patty", "Lettuce", "Tomato", "Onion", "Cheese", "Special sauce", "Brioche bun"],
          nutritionalInfo: {
            calories: 650,
            protein: 35,
            carbs: 40,
            fat: 25,
          },
          relatedItems: ["2", "4", "5"],
        }

        setMenuItem(mockMenuItem)
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load menu item details",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchMenuItem()
  }, [params.id, toast])

  const addToCart = () => {
    if (!user) {
      toast({
        title: "Login required",
        description: "Please login to add items to your cart",
        variant: "destructive",
      })
      return
    }

    if (!menuItem) return

    // In a real app, you would call your API: POST /cart
    toast({
      title: "Added to cart",
      description: `${quantity} x ${menuItem.name} has been added to your cart`,
      variant: "default",
    })
  }

  const incrementQuantity = () => setQuantity((prev) => prev + 1)
  const decrementQuantity = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/menu">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <Skeleton className="h-8 w-40" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Skeleton className="aspect-square rounded-lg" />
          <div className="space-y-6">
            <div className="space-y-2">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-6 w-1/4" />
            </div>
            <Skeleton className="h-24 w-full" />
            <div className="space-y-2">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!menuItem) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <h2 className="text-2xl font-bold mb-4">Menu item not found</h2>
        <p className="text-muted-foreground mb-6">
          The menu item you're looking for doesn't exist or has been removed.
        </p>
        <Button asChild>
          <Link href="/menu">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Menu
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/menu">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold">{menuItem.name}</h1>
        {menuItem.isPopular && <Badge className="bg-amber-500 hover:bg-amber-600">Popular</Badge>}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        <div className="relative aspect-square rounded-lg overflow-hidden">
          <Image src={menuItem.image || "/placeholder.svg"} alt={menuItem.name} fill className="object-cover" />
        </div>

        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold">${menuItem.price.toFixed(2)}</div>
            <div className="flex items-center">
              <Star className="h-5 w-5 text-amber-400 mr-1" />
              <span className="font-medium">{menuItem.rating}</span>
              <span className="text-muted-foreground ml-1">(120 reviews)</span>
            </div>
          </div>

          <p className="text-slate-300">{menuItem.description}</p>

          <div className="space-y-4">
            <h3 className="font-semibold">Ingredients</h3>
            <div className="flex flex-wrap gap-2">
              {menuItem.ingredients.map((ingredient, index) => (
                <Badge key={index} variant="outline" className="bg-blue-900/30">
                  {ingredient}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Nutritional Information</h3>
            <div className="grid grid-cols-4 gap-2">
              {Object.entries(menuItem.nutritionalInfo).map(([key, value]) => (
                <div key={key} className="bg-blue-900/30 p-3 rounded-lg text-center">
                  <div className="text-lg font-medium">{value}</div>
                  <div className="text-xs text-muted-foreground capitalize">{key}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-blue-800/40 space-y-4">
            <div className="flex items-center">
              <Button
                variant="outline"
                size="icon"
                onClick={decrementQuantity}
                disabled={quantity <= 1}
                className="h-10 w-10"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <div className="w-12 text-center font-medium text-lg">{quantity}</div>
              <Button variant="outline" size="icon" onClick={incrementQuantity} className="h-10 w-10">
                <Plus className="h-4 w-4" />
              </Button>
              <div className="ml-4 text-lg font-bold">Total: ${(menuItem.price * quantity).toFixed(2)}</div>
            </div>

            <div className="flex gap-4">
              <Button onClick={addToCart} className="flex-1">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add to Cart
              </Button>
              <Button variant="outline" size="icon">
                <Heart className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="pt-8 border-t border-blue-800/40">
        <h2 className="text-xl font-bold mb-6">You might also like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="bg-blue-900/20 border-blue-800/40 overflow-hidden">
              <div className="relative h-40 w-full">
                <Image src="/placeholder.svg?height=300&width=300" alt="Related item" fill className="object-cover" />
              </div>
              <CardContent className="p-4">
                <h3 className="font-medium">Related Item {i}</h3>
                <div className="flex justify-between items-center mt-2">
                  <div className="font-bold">${(9.99 + i).toFixed(2)}</div>
                  <Button size="sm" variant="ghost">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
