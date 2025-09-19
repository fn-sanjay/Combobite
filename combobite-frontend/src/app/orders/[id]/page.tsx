"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { motion } from "framer-motion"
import { ArrowLeft, Clock, MapPin, Package, Phone, User } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/hooks/use-auth"
import { useRouter } from "next/navigation"

type Order = {
  id: string
  orderNumber: string
  date: string
  status: "pending" | "processing" | "delivered" | "cancelled"
  total: number
  items: {
    name: string
    quantity: number
    price: number
  }[]
  deliveryAddress: {
    name: string
    street: string
    city: string
    zipCode: string
    phone: string
  }
  paymentMethod: string
  estimatedDelivery?: string
  trackingInfo?: {
    status: string
    location: string
    timestamp: string
  }[]
}

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }

    // Simulate API call to fetch order details
    const fetchOrderDetails = async () => {
      try {
        // In a real app, you would call your API: GET /orders/{id}
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Mock data
        const mockOrder: Order = {
          id: params.id,
          orderNumber: "ORD-2023-002",
          date: "2023-05-12T18:45:00Z",
          status: "processing",
          total: 29.98,
          items: [
            { name: "Margherita Pizza", quantity: 1, price: 14.99 },
            { name: "Caesar Salad", quantity: 1, price: 9.99 },
            { name: "Chocolate Brownie", quantity: 1, price: 6.99 },
          ],
          deliveryAddress: {
            name: "John Doe",
            street: "123 Main St",
            city: "New York, NY",
            zipCode: "10001",
            phone: "+1 (555) 123-4567",
          },
          paymentMethod: "Credit Card",
          estimatedDelivery: "2023-05-12T19:45:00Z",
          trackingInfo: [
            {
              status: "Order Placed",
              location: "Online",
              timestamp: "2023-05-12T18:45:00Z",
            },
            {
              status: "Order Confirmed",
              location: "Restaurant",
              timestamp: "2023-05-12T18:50:00Z",
            },
            {
              status: "Preparing",
              location: "Kitchen",
              timestamp: "2023-05-12T19:00:00Z",
            },
          ],
        }

        setOrder(mockOrder)
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load order details",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchOrderDetails()
  }, [params.id, toast, user, router])

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return "bg-amber-500 hover:bg-amber-600"
      case "processing":
        return "bg-blue-500 hover:bg-blue-600"
      case "delivered":
        return "bg-green-500 hover:bg-green-600"
      case "cancelled":
        return "bg-red-500 hover:bg-red-600"
      default:
        return "bg-slate-500 hover:bg-slate-600"
    }
  }

  if (!user) {
    return null // Redirect handled in useEffect
  }

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/orders">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div className="h-8 w-48 bg-blue-800/20 rounded animate-pulse" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            <Card className="bg-blue-900/20 border-blue-800/40 animate-pulse">
              <CardHeader>
                <div className="h-6 w-32 bg-blue-800/20 rounded" />
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-8 bg-blue-800/20 rounded" />
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-900/20 border-blue-800/40 animate-pulse">
              <CardHeader>
                <div className="h-6 w-32 bg-blue-800/20 rounded" />
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-8 bg-blue-800/20 rounded" />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="bg-blue-900/20 border-blue-800/40 animate-pulse">
              <CardHeader>
                <div className="h-6 w-32 bg-blue-800/20 rounded" />
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-6 bg-blue-800/20 rounded" />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <h2 className="text-2xl font-bold mb-4">Order not found</h2>
        <p className="text-muted-foreground mb-6">The order you're looking for doesn't exist or has been removed.</p>
        <Button asChild>
          <Link href="/orders">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Orders
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/orders">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold">Order #{order.orderNumber}</h1>
        <Badge className={getStatusColor(order.status)}>
          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="md:col-span-2 space-y-6"
        >
          <Card className="bg-blue-900/20 border-blue-800/40">
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-sm text-muted-foreground">Quantity: {item.quantity}</div>
                    </div>
                    <div className="font-bold">${item.price.toFixed(2)}</div>
                  </div>
                ))}

                <Separator className="my-4 bg-blue-800/40" />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${(order.total - 3.99 - order.total * 0.08).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery Fee</span>
                    <span>$3.99</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax</span>
                    <span>${(order.total * 0.08).toFixed(2)}</span>
                  </div>
                  <Separator className="my-2 bg-blue-800/40" />
                  <div className="flex justify-between font-bold">
                    <span>Total</span>
                    <span>${order.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {order.trackingInfo && (
            <Card className="bg-blue-900/20 border-blue-800/40">
              <CardHeader>
                <CardTitle>Order Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  {order.trackingInfo.map((track, index) => (
                    <div key={index} className="flex mb-8 last:mb-0">
                      <div className="mr-4 relative">
                        <div className="h-10 w-10 rounded-full bg-blue-800 flex items-center justify-center">
                          <Package className="h-5 w-5" />
                        </div>
                        {index < order.trackingInfo!.length - 1 && (
                          <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-blue-800/40" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{track.status}</div>
                        <div className="text-sm text-muted-foreground">
                          {track.location} • {new Date(track.timestamp).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card className="bg-blue-900/20 border-blue-800/40 sticky top-20">
            <CardHeader>
              <CardTitle>Order Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  Order Date
                </div>
                <div>
                  {new Date(order.date).toLocaleDateString()} at {new Date(order.date).toLocaleTimeString()}
                </div>
              </div>

              {order.estimatedDelivery && (
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    Estimated Delivery
                  </div>
                  <div>
                    {new Date(order.estimatedDelivery).toLocaleDateString()} at{" "}
                    {new Date(order.estimatedDelivery).toLocaleTimeString()}
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <div className="text-sm text-muted-foreground flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  Delivery Address
                </div>
                <div className="space-y-1">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-2 text-muted-foreground" />
                    {order.deliveryAddress.name}
                  </div>
                  <div>{order.deliveryAddress.street}</div>
                  <div>
                    {order.deliveryAddress.city}, {order.deliveryAddress.zipCode}
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                    {order.deliveryAddress.phone}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Payment Method</div>
                <div>{order.paymentMethod}</div>
              </div>

              <Button className="w-full">Contact Support</Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
