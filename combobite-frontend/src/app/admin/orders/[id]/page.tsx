

"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { motion } from "framer-motion"
import { ArrowLeft, Clock, MapPin, Phone, User } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/hooks/use-auth"
import { useRouter } from "next/navigation"

type Order = {
  id: string
  orderNumber: string
  customer: {
    id: string
    name: string
    email: string
    phone: string
  }
  date: string
  status: "pending" | "processing" | "delivered" | "cancelled"
  total: number
  items: {
    id: string
    name: string
    quantity: number
    price: number
  }[]
  deliveryAddress: {
    street: string
    city: string
    zipCode: string
  }
  paymentMethod: string
  notes?: string
}

export default function AdminOrderDetailsPage({ params }: { params: { id: string } }) {
  const { user, isAdmin } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [order, setOrder] = useState<Order | null>(null)
  const [status, setStatus] = useState<string>("")
  const [notes, setNotes] = useState("")
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }

    if (!isAdmin) {
      toast({
        title: "Access denied",
        description: "You don't have permission to access this page",
        variant: "destructive",
      })
      router.push("/")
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
          orderNumber: `ORD-2023-${(1000 + Number.parseInt(params.id.replace("order", ""))).toString().padStart(3, "0")}`,
          customer: {
            id: "user1",
            name: "John Doe",
            email: "john.doe@example.com",
            phone: "+1 (555) 123-4567",
          },
          date: new Date(2023, 4, 15).toISOString(),
          status: "processing",
          total: 42.97,
          items: [
            { id: "item1", name: "Classic Burger", quantity: 2, price: 25.98 },
            { id: "item2", name: "Chocolate Brownie", quantity: 2, price: 13.98 },
          ],
          deliveryAddress: {
            street: "123 Main St",
            city: "New York, NY",
            zipCode: "10001",
          },
          paymentMethod: "Credit Card",
          notes: "Customer requested extra napkins.",
        }

        setOrder(mockOrder)
        setStatus(mockOrder.status)
        setNotes(mockOrder.notes || "")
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
  }, [params.id, user, isAdmin, router, toast])

  const updateOrderStatus = async () => {
    setUpdating(true)

    try {
      // In a real app, you would call your API: PATCH /orders/{id}/status
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Update local state
      if (order) {
        setOrder({
          ...order,
          status: status as any,
          notes: notes,
        })
      }

      toast({
        title: "Order updated",
        description: "Order status has been updated successfully",
        variant: "default",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update order status",
        variant: "destructive",
      })
    } finally {
      setUpdating(false)
    }
  }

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

  if (!user || !isAdmin) {
    return null // Redirect handled in useEffect
  }

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin/orders">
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
          <Link href="/admin/orders">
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
          <Link href="/admin/orders">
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

          <Card className="bg-blue-900/20 border-blue-800/40">
            <CardHeader>
              <CardTitle>Customer Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Customer</div>
                    <div className="flex items-center mt-1">
                      <User className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="font-medium">{order.customer.name}</span>
                    </div>
                    <div className="text-sm mt-1">{order.customer.email}</div>
                    <div className="flex items-center mt-1">
                      <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                      {order.customer.phone}
                    </div>
                  </div>

                  <div>
                    <div className="text-sm text-muted-foreground">Payment Method</div>
                    <div className="mt-1">{order.paymentMethod}</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-muted-foreground flex items-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      Delivery Address
                    </div>
                    <div className="mt-1">{order.deliveryAddress.street}</div>
                    <div>
                      {order.deliveryAddress.city}, {order.deliveryAddress.zipCode}
                    </div>
                  </div>

                  <div>
                    <div className="text-sm text-muted-foreground flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      Order Date
                    </div>
                    <div className="mt-1">
                      {new Date(order.date).toLocaleDateString()} at {new Date(order.date).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card className="bg-blue-900/20 border-blue-800/40 sticky top-20">
            <CardHeader>
              <CardTitle>Update Order</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Order Status</div>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger className="w-full bg-blue-950/50 border-blue-800/40">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Admin Notes</div>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add notes about this order"
                  className="min-h-[100px] bg-blue-950/50 border-blue-800/40"
                />
              </div>

              <Button onClick={updateOrderStatus} className="w-full" disabled={updating || status === order.status}>
                {updating ? (
                  <>
                    <div className="animate-spin mr-2 h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
                    Updating...
                  </>
                ) : (
                  "Update Order"
                )}
              </Button>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" asChild>
                  <Link href={`/admin/users/${order.customer.id}`}>View Customer</Link>
                </Button>
                <Button variant="outline" className="flex-1">
                  Print Invoice
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
