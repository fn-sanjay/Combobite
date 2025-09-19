"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motion } from "framer-motion"
import { ArrowRight, BarChart3, ShoppingBag, Users, Utensils } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/hooks/use-auth"
import { useRouter } from "next/navigation"

export default function AdminDashboardPage() {
  const { user, isAdmin } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
    menuItems: 0
  })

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

    // Simulate API call to fetch admin dashboard stats
    const fetchStats = async () => {
      try {
        // In a real app, you would call your API for admin stats
        await new Promise(resolve => setTimeout(resolve, 1000))

        // Mock data
        setStats({
          totalOrders: 156,
          pendingOrders: 23,
          totalUsers: 87,
          totalRevenue: 4289.75,
          menuItems: 42
        })
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load dashboard data",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [user, isAdmin, router, toast])

  if (!user || !isAdmin) {
    return null // Redirect handled in useEffect
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <div className="text-sm text-muted-foreground">
          Last updated: {new Date().toLocaleDateString()}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {[
          {
            title: "Total Orders",
            value: stats.totalOrders,
            icon: ShoppingBag,
            color: "bg-blue-500/20 text-blue-400"
          },
          {
            title: "Pending Orders",
            value: stats.pendingOrders,
            icon: ShoppingBag,
            color: "bg-amber-500/20 text-amber-400"
          },
          {
            title: "Total Users",
            value: stats.totalUsers,
            icon: Users,
            color: "bg-green-500/20 text-green-400"
          },
          {
            title: "Total Revenue",
            value: `$${stats.totalRevenue.toFixed(2)}`,
            icon: BarChart3,
            color: "bg-purple-500/20 text-purple-400"
          }
        ].map((stat, index) => (
          <Card key={index} className="bg-blue-900/20 border-blue-800/40">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  {loading ? (
                    <div className="h-8 w-20 bg-blue-800/20 rounded animate-pulse mt-1" />
                  ) : (
                    <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                  )}
                </div>
                <div className={`p-3 rounded-full ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      <Tabs defaultValue="orders" className="w-full">
        <TabsList className="bg-blue-900/20 border border-blue-800/40 p-1">
          <TabsTrigger
            value="orders"
            className="data-[state=active]:bg-blue-800 data-[state=active]:text-white"
          >
            Recent Orders
          </TabsTrigger>
          <TabsTrigger
            value="users"
            className="data-[state=active]:bg-blue-800 data-[state=active]:text-white"
          >
            Users
          </TabsTrigger>
          <TabsTrigger
            value="menu"
            className="data-[state=active]:bg-blue-800 data-[state=active]:text-white"
          >
            Menu Items
          </TabsTrigger>
        </TabsList>

        <TabsContent value="orders" className="pt-6">
          <Card className="bg-blue-900/20 border-blue-800/40">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Recent Orders</CardTitle>
                  <CardDescription>
                    Manage and track customer orders
                  </CardDescription>
                </div>
                <Button asChild>
                  <Link href="/admin/orders">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex justify-between items-center p-4 border border-blue-800/40 rounded-lg animate-pulse">
                      <div className="space-y-2">
                        <div className="h-4 w-24 bg-blue-800/20 rounded" />
                        <div className="h-3 w-32 bg-blue-800/20 rounded" />
                      </div>
                      <div className="h-8 w-20 bg-blue-800/20 rounded" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {[
                    { id: "ORD-2023-005", customer: "John Doe", date: "2023-05-15", status: "pending", total: 42.99 },
                    { id: "ORD-2023-004", customer: "Jane Smith", date: "2023-05-14", status: "processing", total: 35.50 },
                    { id: "ORD-2023-003", customer: "Bob Johnson", date: "2023-05-14", status: "delivered", total: 29.99 },
                    { id: "ORD-2023-002", customer: "Alice Brown", date: "2023-05-13", status: "delivered", total: 53.25 },
                    { id: "ORD-2023-001", customer: "Charlie Davis", date: "2023-05-12", status: "delivered", total: 18.75 }
                  ].map((order, index) => (
                    <div key={index} className="flex justify-between items-center p-4 border border-blue-800/40 rounded-lg hover:bg-blue-900/30 transition-colors">
                      <div>
                        <div className="font-medium">{order.id}</div>
                        <div className="text-sm text-muted-foreground">
                          {order.customer} • {new Date(order.date).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="font-medium">${order.total}</div>
                          <div className={`text-xs ${order.status === "delivered" ? "text-green-400" :
                              order.status === "processing" ? "text-blue-400" :
                                "text-amber-400"
                            }`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/admin/orders/${order.id}`}>
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="pt-6">
          <Card className="bg-blue-900/20 border-blue-800/40">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Recent Users</CardTitle>
                  <CardDescription>
                    Manage customer accounts
                  </CardDescription>
                </div>
                <Button asChild>
                  <Link href="/admin/users">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex justify-between items-center p-4 border border-blue-800/40 rounded-lg animate-pulse">
                      <div className="space-y-2">
                        <div className="h-4 w-24 bg-blue-800/20 rounded" />
                        <div className="h-3 w-32 bg-blue-800/20 rounded" />
                      </div>
                      <div className="h-8 w-20 bg-blue-800/20 rounded" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {[
                    { id: "USR-001", name: "John Doe", email: "john@example.com", joined: "2023-05-10", orders: 12 },
                    { id: "USR-002", name: "Jane Smith", email: "jane@example.com", joined: "2023-05-08", orders: 8 },
                    { id: "USR-003", name: "Bob Johnson", email: "bob@example.com", joined: "2023-05-05", orders: 5 },
                    { id: "USR-004", name: "Alice Brown", email: "alice@example.com", joined: "2023-05-03", orders: 3 },
                    { id: "USR-005", name: "Charlie Davis", email: "charlie@example.com", joined: "2023-05-01", orders: 1 }
                  ].map((user, index) => (
                    <div key={index} className="flex justify-between items-center p-4 border border-blue-800/40 rounded-lg hover:bg-blue-900/30 transition-colors">
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {user.email} • Joined {new Date(user.joined).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="font-medium">{user.orders} orders</div>
                          <div className="text-xs text-blue-400">
                            Active customer
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/admin/users/${user.id}`}>
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="menu" className="pt-6">
          <Card className="bg-blue-900/20 border-blue-800/40">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Menu Items</CardTitle>
                  <CardDescription>
                    Manage your restaurant's menu
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" asChild>
                    <Link href="/admin/menu/categories">
                      Categories
                    </Link>
                  </Button>
                  <Button asChild>
                    <Link href="/admin/menu/new">
                      Add Item
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex justify-between items-center p-4 border border-blue-800/40 rounded-lg animate-pulse">
                      <div className="space-y-2">
                        <div className="h-4 w-24 bg-blue-800/20 rounded" />
                        <div className="h-3 w-32 bg-blue-800/20 rounded" />
                      </div>
                      <div className="h-8 w-20 bg-blue-800/20 rounded" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {[
                    { id: "MEN-001", name: "Veg Burger", category: "Burgers", price: 120, stock: 42 },
                    { id: "MEN-002", name: "French Fries", category: "Sides", price: 80, stock: 56 },
                    { id: "MEN-003", name: "Coca-Cola", category: "Drinks", price: 50, stock: 120 },
                    { id: "MEN-004", name: "Veg Pizza", category: "Pizzas", price: 180, stock: 24 },
                    { id: "MEN-005", name: "Garlic Bread", category: "Sides", price: 90, stock: 32 }
                  ].map((item, index) => (
                    <div key={index} className="flex justify-between items-center p-4 border border-blue-800/40 rounded-lg hover:bg-blue-900/30 transition-colors">
                      <div>
                        <div className="font-medium">{item.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {item.category} • ₹{item.price}
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="font-medium">{item.stock} in stock</div>
                          <div className={`text-xs ${item.stock > 30 ? "text-green-400" :
                              item.stock > 10 ? "text-amber-400" :
                                "text-red-400"
                            }`}>
                            {item.stock > 30 ? "In stock" : item.stock > 10 ? "Low stock" : "Out of stock"}
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/admin/menu/${item.id}`}>
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}