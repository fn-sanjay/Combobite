"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { ArrowRight, Clock, Package } from "lucide-react"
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
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("all")
  const { toast } = useToast()
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }

    // Simulate API call to fetch orders
    const fetchOrders = async () => {
      try {
        // In a real app, you would call your API: GET /orders
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Mock data
        const mockOrders: Order[] = [
          {
            id: "order1",
            orderNumber: "ORD-2023-001",
            date: "2023-05-10T14:30:00Z",
            status: "delivered",
            total: 42.97,
            items: [
              { name: "Classic Burger", quantity: 2, price: 25.98 },
              { name: "Chocolate Brownie", quantity: 2, price: 13.98 },
            ],
          },
          {
            id: "order2",
            orderNumber: "ORD-2023-002",
            date: "2023-05-12T18:45:00Z",
            status: "processing",
            total: 29.98,
            items: [
              { name: "Margherita Pizza", quantity: 1, price: 14.99 },
              { name: "Caesar Salad", quantity: 1, price: 9.99 },
              { name: "Chocolate Brownie", quantity: 1, price: 6.99 },
            ],
          },
          {
            id: "order3",
            orderNumber: "ORD-2023-003",
            date: "2023-05-15T12:15:00Z",
            status: "pending",
            total: 35.97,
            items: [
              { name: "Chicken Wings", quantity: 2, price: 23.98 },
              { name: "Veggie Wrap", quantity: 1, price: 8.99 },
            ],
          },
        ]

        setOrders(mockOrders)
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load orders",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [toast, user, router])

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

  const filteredOrders = activeTab === "all" ? orders : orders.filter((order) => order.status === activeTab)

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
        <h1 className="text-3xl font-bold">Your Orders</h1>
      </div>

      <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-blue-900/20 border border-blue-800/40 p-1">
          <TabsTrigger value="all" className="data-[state=active]:bg-blue-800 data-[state=active]:text-white">
            All Orders
          </TabsTrigger>
          <TabsTrigger value="pending" className="data-[state=active]:bg-blue-800 data-[state=active]:text-white">
            Pending
          </TabsTrigger>
          <TabsTrigger value="processing" className="data-[state=active]:bg-blue-800 data-[state=active]:text-white">
            Processing
          </TabsTrigger>
          <TabsTrigger value="delivered" className="data-[state=active]:bg-blue-800 data-[state=active]:text-white">
            Delivered
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="pt-4">
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="bg-blue-900/20 border-blue-800/40 animate-pulse">
                  <CardHeader className="pb-2">
                    <div className="h-6 bg-blue-800/20 rounded w-1/3" />
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="h-4 bg-blue-800/20 rounded" />
                      <div className="h-4 bg-blue-800/20 rounded" />
                      <div className="h-4 bg-blue-800/20 rounded w-1/2" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredOrders.length > 0 ? (
            <motion.div variants={container} initial="hidden" animate="show" className="space-y-4">
              {filteredOrders.map((order) => (
                <motion.div key={order.id} variants={item}>
                  <Card className="bg-blue-900/20 border-blue-800/40 overflow-hidden">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-lg">Order #{order.orderNumber}</CardTitle>
                        <Badge className={getStatusColor(order.status)}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between text-sm">
                          <div className="flex items-center text-muted-foreground">
                            <Clock className="h-4 w-4 mr-1" />
                            {new Date(order.date).toLocaleDateString()} at {new Date(order.date).toLocaleTimeString()}
                          </div>
                          <div className="font-bold">${order.total.toFixed(2)}</div>
                        </div>

                        <div className="space-y-1">
                          {order.items.map((item, index) => (
                            <div key={index} className="flex justify-between text-sm">
                              <span>
                                {item.quantity} x {item.name}
                              </span>
                              <span>${item.price.toFixed(2)}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex justify-between items-center pt-2">
                          <div className="flex items-center text-sm">
                            <Package className="h-4 w-4 mr-1" />
                            <span className="text-muted-foreground">
                              {order.items.reduce((sum, item) => sum + item.quantity, 0)} items
                            </span>
                          </div>
                          <Button size="sm" asChild>
                            <Link href={`/orders/${order.id}`}>
                              View Details
                              <ArrowRight className="ml-1 h-3 w-3" />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No orders found</p>
              <Button asChild>
                <Link href="/menu">Browse Menu</Link>
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
