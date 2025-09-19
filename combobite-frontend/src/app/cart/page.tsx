"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { motion } from "framer-motion"
import { ArrowRight, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/hooks/use-auth"
import { useRouter } from "next/navigation"

type CartItem = {
  id: string
  menuItemId: string
  name: string
  price: number
  quantity: number
  image: string
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }

    // Simulate API call to fetch cart items
    const fetchCartItems = async () => {
      try {
        // In a real app, you would call your API: GET /cart
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Mock data
        const mockCartItems: CartItem[] = [
          {
            id: "cart1",
            menuItemId: "1",
            name: "Classic Burger",
            price: 12.99,
            quantity: 2,
            image: "/placeholder.svg?height=200&width=200",
          },
          {
            id: "cart2",
            menuItemId: "2",
            name: "Margherita Pizza",
            price: 14.99,
            quantity: 1,
            image: "/placeholder.svg?height=200&width=200",
          },
          {
            id: "cart3",
            menuItemId: "6",
            name: "Chocolate Brownie",
            price: 6.99,
            quantity: 3,
            image: "/placeholder.svg?height=200&width=200",
          },
        ]

        setCartItems(mockCartItems)
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load cart items",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchCartItems()
  }, [toast, user, router])

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return

    // In a real app, you would call your API: PUT /cart/{id}
    setCartItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
  }

  const removeItem = (id: string) => {
    // In a real app, you would call your API: DELETE /cart/{id}
    setCartItems((prev) => prev.filter((item) => item.id !== id))

    toast({
      title: "Item removed",
      description: "Item has been removed from your cart",
      variant: "default",
    })
  }

  const clearCart = () => {
    // In a real app, you would call your API: DELETE /cart
    setCartItems([])

    toast({
      title: "Cart cleared",
      description: "All items have been removed from your cart",
      variant: "default",
    })
  }

  const checkout = () => {
    // In a real app, you would redirect to checkout page or process
    router.push("/orders/new")
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const deliveryFee = 3.99
  const tax = subtotal * 0.08
  const total = subtotal + deliveryFee + tax

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  if (!user) {
    return null // Redirect handled in useEffect
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Your Cart</h1>
        {cartItems.length > 0 && (
          <Button variant="outline" size="sm" onClick={clearCart}>
            <Trash2 className="h-4 w-4 mr-2" />
            Clear Cart
          </Button>
        )}
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="bg-blue-900/20 border-blue-800/40 animate-pulse">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="h-24 w-24 rounded-md bg-blue-800/20" />
                  <div className="flex-1 space-y-2">
                    <div className="h-6 bg-blue-800/20 rounded w-1/3" />
                    <div className="h-4 bg-blue-800/20 rounded w-1/4" />
                    <div className="h-8 bg-blue-800/20 rounded w-1/2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div variants={container} initial="hidden" animate="show" className="lg:col-span-2 space-y-4">
            {cartItems.map((cartItem) => (
              <motion.div key={cartItem.id} variants={item}>
                <Card className="bg-blue-900/20 border-blue-800/40 overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <div className="relative h-24 w-24 rounded-md overflow-hidden">
                        <Image
                          src={cartItem.image || "/placeholder.svg"}
                          alt={cartItem.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <Link
                            href={`/menu/${cartItem.menuItemId}`}
                            className="font-medium hover:text-blue-400 transition-colors"
                          >
                            {cartItem.name}
                          </Link>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeItem(cartItem.id)}
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="text-muted-foreground text-sm">${cartItem.price.toFixed(2)} each</div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center">
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => updateQuantity(cartItem.id, cartItem.quantity - 1)}
                              disabled={cartItem.quantity <= 1}
                              className="h-8 w-8"
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <div className="w-10 text-center font-medium">{cartItem.quantity}</div>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => updateQuantity(cartItem.id, cartItem.quantity + 1)}
                              className="h-8 w-8"
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <div className="font-bold">${(cartItem.price * cartItem.quantity).toFixed(2)}</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Card className="bg-blue-900/20 border-blue-800/40 sticky top-20">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery Fee</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <Separator className="my-2 bg-blue-800/40" />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={checkout} className="w-full">
                  Checkout
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center py-12 text-center"
        >
          <ShoppingCart className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">Looks like you haven't added any items to your cart yet.</p>
          <Button asChild>
            <Link href="/menu">Browse Menu</Link>
          </Button>
        </motion.div>
      )}
    </div>
  )
}
