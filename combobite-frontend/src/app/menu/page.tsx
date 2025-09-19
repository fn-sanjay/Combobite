"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Search, Plus, Star } from "lucide-react"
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
}

export default function MenuPage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()
  const { user } = useAuth()

  useEffect(() => {
    // Simulate API call to fetch menu items
    const fetchMenuItems = async () => {
      try {
        // In a real app, you would call your API: GET /menu
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Mock data
        const mockMenuItems: MenuItem[] = [
          {
            id: "1",
            name: "Classic Burger",
            description: "Juicy beef patty with lettuce, tomato, and special sauce",
            price: 12.99,
            image: "/assets/burger.jpeg",
            category: "burgers",
            rating: 4.8,
            isPopular: true,
          },
          {
            id: "2",
            name: "Margherita Pizza",
            description: "Traditional pizza with tomato sauce, mozzarella, and basil",
            price: 14.99,
            image: "/assets/Margherita-Pizza.jpeg",
            category: "pizza",
            rating: 4.5,
            isPopular: true,
          },
          {
            id: "3",
            name: "Caesar Salad",
            description: "Fresh romaine lettuce with Caesar dressing, croutons, and parmesan",
            price: 9.99,
            image: "/assets/Caesar-Salad.jpeg",
            category: "salads",
            rating: 4.2,
            isPopular: false,
          },
          {
            id: "4",
            name: "Chicken Wings",
            description: "Crispy wings tossed in your choice of sauce",
            price: 11.99,
            image: "/assets/chicken-wings.jpg",
            category: "appetizers",
            rating: 4.7,
            isPopular: true,
          },
          {
            id: "5",
            name: "Veggie Wrap",
            description: "Grilled vegetables with hummus in a whole wheat wrap",
            price: 8.99,
            image: "/assets/Veggie-Wrap.jpeg",
            category: "wraps",
            rating: 4.3,
            isPopular: false,
          },
          {
            id: "6",
            name: "Chocolate Brownie",
            description: "Rich chocolate brownie with vanilla ice cream",
            price: 6.99,
            image: "/assets/Chocolate-Brownie.jpeg",
            category: "desserts",
            rating: 4.9,
            isPopular: true,
          },
        ]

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
  }, [toast])

  const addToCart = (item: MenuItem) => {
    if (!user) {
      toast({
        title: "Login required",
        description: "Please login to add items to your cart",
        variant: "destructive",
      })
      return
    }

    // In a real app, you would call your API: POST /cart
    toast({
      title: "Added to cart",
      description: `${item.name} has been added to your cart`,
      variant: "default",
    })
  }

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory === "all" || item.category === activeCategory
    return matchesSearch && matchesCategory
  })

  const categories = ["all", ...Array.from(new Set(menuItems.map((item) => item.category)))]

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

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Our Menu</h1>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-blue-950/50 border-blue-800/40"
            />
          </div>
        </div>
      </div>

      <Tabs defaultValue="all" value={activeCategory} onValueChange={setActiveCategory}>
        <TabsList className="bg-blue-900/20 border border-blue-800/40 p-1">
          {categories.map((category) => (
            <TabsTrigger
              key={category}
              value={category}
              className="data-[state=active]:bg-blue-800 data-[state=active]:text-white"
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((category) => (
          <TabsContent key={category} value={category} className="pt-4">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Card key={i} className="bg-blue-900/20 border-blue-800/40 overflow-hidden animate-pulse">
                    <div className="h-48 bg-blue-800/20" />
                    <CardContent className="p-6">
                      <div className="h-6 bg-blue-800/20 rounded mb-2" />
                      <div className="h-4 bg-blue-800/20 rounded mb-2" />
                      <div className="h-4 bg-blue-800/20 rounded w-2/3" />
                    </CardContent>
                    <CardFooter className="flex justify-between p-6 pt-0">
                      <div className="h-8 bg-blue-800/20 rounded w-20" />
                      <div className="h-8 bg-blue-800/20 rounded w-24" />
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : filteredItems.length > 0 ? (
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredItems.map((menuItem) => (
                  <motion.div key={menuItem.id} variants={item}>
                    <Card className="bg-blue-900/20 border-blue-800/40 overflow-hidden h-full flex flex-col">
                      <div className="relative h-48 w-full">
                        <Image
                          src={menuItem.image || "/placeholder.svg"}
                          alt={menuItem.name}
                          fill
                          className="object-cover"
                        />
                        {menuItem.isPopular && (
                          <Badge className="absolute top-2 right-2 bg-amber-500 hover:bg-amber-600">Popular</Badge>
                        )}
                      </div>
                      <CardContent className="p-6 flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <Link href={`/menu/${menuItem.id}`} className="hover:text-blue-400 transition-colors">
                            <h3 className="font-bold text-lg">{menuItem.name}</h3>
                          </Link>
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-amber-400 mr-1" />
                            <span className="text-sm">{menuItem.rating}</span>
                          </div>
                        </div>
                        <p className="text-slate-300 text-sm">{menuItem.description}</p>
                      </CardContent>
                      <CardFooter className="flex justify-between p-6 pt-0">
                        <div className="text-lg font-bold">${menuItem.price.toFixed(2)}</div>
                        <Button size="sm" onClick={() => addToCart(menuItem)}>
                          <Plus className="h-4 w-4 mr-1" />
                          Add to Cart
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No menu items found. Try a different search.</p>
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
