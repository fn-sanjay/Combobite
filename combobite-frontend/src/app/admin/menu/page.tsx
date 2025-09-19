"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { ArrowRight, PlusCircle, Search } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/hooks/use-auth"
import { useRouter } from "next/navigation"

type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  isPopular: boolean
  isAvailable: boolean
}

export default function AdminMenuPage() {
  const { user, isAdmin } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [availabilityFilter, setAvailabilityFilter] = useState("all")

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

    // Simulate API call to fetch menu items
    const fetchMenuItems = async () => {
      try {
        // In a real app, you would call your API: GET /menu
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Mock data
        const categories = ["burgers", "pizza", "salads", "appetizers", "wraps", "desserts"]

        const mockMenuItems: MenuItem[] = Array.from({ length: 20 }, (_, i) => ({
          id: `item${i + 1}`,
          name: [
            "Classic Burger",
            "Margherita Pizza",
            "Caesar Salad",
            "Chicken Wings",
            "Veggie Wrap",
            "Chocolate Brownie",
            "Cheese Fries",
            "Grilled Chicken",
            "Mushroom Risotto",
            "Beef Tacos",
            "Vanilla Ice Cream",
            "Greek Salad",
          ][Math.floor(Math.random() * 12)],
          description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
          price: Number.parseFloat((5 + Math.random() * 15).toFixed(2)),
          image: "/placeholder.svg?height=200&width=200",
          category: categories[Math.floor(Math.random() * categories.length)],
          isPopular: Math.random() > 0.7,
          isAvailable: Math.random() > 0.2,
        }))

        setMenuItems(mockMenuItems)
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load menu items",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchMenuItems()
  }, [user, isAdmin, router, toast])

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter
    const matchesAvailability =
      availabilityFilter === "all" ||
      (availabilityFilter === "available" && item.isAvailable) ||
      (availabilityFilter === "unavailable" && !item.isAvailable)

    return matchesSearch && matchesCategory && matchesAvailability
  })

  const categories = ["all", ...Array.from(new Set(menuItems.map((item) => item.category)))]

  if (!user || !isAdmin) {
    return null // Redirect handled in useEffect
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Manage Menu</h1>
        <Button asChild>
          <Link href="/admin/menu/new">
            <PlusCircle className="h-4 w-4 mr-2" />
            Add Item
          </Link>
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search menu items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-blue-950/50 border-blue-800/40"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full sm:w-[180px] bg-blue-950/50 border-blue-800/40">
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
          <SelectTrigger className="w-full sm:w-[180px] bg-blue-950/50 border-blue-800/40">
            <SelectValue placeholder="Filter by availability" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Items</SelectItem>
            <SelectItem value="available">Available</SelectItem>
            <SelectItem value="unavailable">Unavailable</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <Card className="bg-blue-900/20 border-blue-800/40">
          <CardHeader>
            <CardTitle>Menu Items</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className="border border-blue-800/40 rounded-lg animate-pulse">
                    <div className="h-40 bg-blue-800/20" />
                    <div className="p-4 space-y-2">
                      <div className="h-5 w-32 bg-blue-800/20 rounded" />
                      <div className="h-4 w-40 bg-blue-800/20 rounded" />
                      <div className="h-8 w-full bg-blue-800/20 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className="border border-blue-800/40 rounded-lg overflow-hidden hover:bg-blue-900/30 transition-colors"
                  >
                    <div className="relative h-40 w-full">
                      <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                      <div className="absolute top-2 right-2 flex gap-2">
                        {item.isPopular && <Badge className="bg-amber-500">Popular</Badge>}
                        <Badge className={item.isAvailable ? "bg-green-500" : "bg-red-500"}>
                          {item.isAvailable ? "Available" : "Unavailable"}
                        </Badge>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-medium">{item.name}</h3>
                          <div className="text-xs text-muted-foreground capitalize">{item.category}</div>
                        </div>
                        <div className="font-bold">${item.price.toFixed(2)}</div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{item.description}</p>
                      <Button size="sm" className="w-full" asChild>
                        <Link href={`/admin/menu/${item.id}`}>
                          Edit Item
                          <ArrowRight className="ml-1 h-3 w-3" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No menu items found matching your criteria.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
