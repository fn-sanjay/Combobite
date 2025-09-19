"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { motion } from "framer-motion"
import { ArrowLeft, Loader2, Upload } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/hooks/use-auth"
import { useRouter } from "next/navigation"

export default function AddMenuItemPage() {
  const { user, isAdmin } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  // Form state
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("")
  const [isPopular, setIsPopular] = useState(false)
  const [isAvailable, setIsAvailable] = useState(true)
  const [image, setImage] = useState<string | null>(null)

  if (!user || !isAdmin) {
    router.push("/login")
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name || !description || !price || !category) {
      toast({
        title: "Missing fields",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    setLoading(true)

    try {
      // In a real app, you would call your API: POST /menu
      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast({
        title: "Menu item created",
        description: "The menu item has been created successfully",
        variant: "default",
      })

      router.push("/admin/menu")
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create menu item",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // In a real app, you would upload the file to a storage service
      // For now, we'll just create a local URL
      const imageUrl = URL.createObjectURL(file)
      setImage(imageUrl)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/admin/menu">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">Add Menu Item</h1>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-blue-900/20 border-blue-800/40">
                <CardHeader>
                  <CardTitle>Item Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Item Name</Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Classic Burger"
                      required
                      className="bg-blue-950/50 border-blue-800/40"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe the menu item..."
                      required
                      className="min-h-[100px] bg-blue-950/50 border-blue-800/40"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="price">Price ($)</Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        min="0"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="0.00"
                        required
                        className="bg-blue-950/50 border-blue-800/40"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Select value={category} onValueChange={setCategory} required>
                        <SelectTrigger id="category" className="bg-blue-950/50 border-blue-800/40">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="burgers">Burgers</SelectItem>
                          <SelectItem value="pizza">Pizza</SelectItem>
                          <SelectItem value="salads">Salads</SelectItem>
                          <SelectItem value="appetizers">Appetizers</SelectItem>
                          <SelectItem value="wraps">Wraps</SelectItem>
                          <SelectItem value="desserts">Desserts</SelectItem>
                          <SelectItem value="drinks">Drinks</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <div className="flex items-center space-x-2">
                      <Switch id="popular" checked={isPopular} onCheckedChange={setIsPopular} />
                      <Label htmlFor="popular">Mark as Popular</Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Switch id="available" checked={isAvailable} onCheckedChange={setIsAvailable} />
                      <Label htmlFor="available">Available for Order</Label>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-blue-900/20 border-blue-800/40">
                <CardHeader>
                  <CardTitle>Additional Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="ingredients">Ingredients (comma separated)</Label>
                    <Input
                      id="ingredients"
                      placeholder="e.g., Beef patty, Lettuce, Tomato, Cheese"
                      className="bg-blue-950/50 border-blue-800/40"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="allergens">Allergens (comma separated)</Label>
                    <Input
                      id="allergens"
                      placeholder="e.g., Gluten, Dairy, Nuts"
                      className="bg-blue-950/50 border-blue-800/40"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="calories">Calories</Label>
                      <Input
                        id="calories"
                        type="number"
                        placeholder="0"
                        className="bg-blue-950/50 border-blue-800/40"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="protein">Protein (g)</Label>
                      <Input id="protein" type="number" placeholder="0" className="bg-blue-950/50 border-blue-800/40" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="carbs">Carbs (g)</Label>
                      <Input id="carbs" type="number" placeholder="0" className="bg-blue-950/50 border-blue-800/40" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fat">Fat (g)</Label>
                      <Input id="fat" type="number" placeholder="0" className="bg-blue-950/50 border-blue-800/40" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="bg-blue-900/20 border-blue-800/40">
                <CardHeader>
                  <CardTitle>Item Image</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-blue-800/40 rounded-lg p-4 text-center">
                    {image ? (
                      <div className="relative h-[200px] w-full mb-4">
                        <Image
                          src={image || "/placeholder.svg"}
                          alt="Menu item preview"
                          fill
                          className="object-cover rounded-lg"
                        />
                      </div>
                    ) : (
                      <div className="py-8">
                        <Upload className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
                        <p className="text-sm text-muted-foreground mb-2">Drag and drop an image, or click to browse</p>
                        <p className="text-xs text-muted-foreground">Recommended: 800x600px, max 2MB</p>
                      </div>
                    )}

                    <Input id="image" type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => document.getElementById("image")?.click()}
                      className="mt-2"
                    >
                      {image ? "Change Image" : "Upload Image"}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-blue-900/20 border-blue-800/40">
                <CardHeader>
                  <CardTitle>Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Button type="submit" className="w-full" disabled={loading}>
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Creating...
                        </>
                      ) : (
                        "Create Menu Item"
                      )}
                    </Button>
                    <Button type="button" variant="outline" className="w-full" asChild>
                      <Link href="/admin/menu">Cancel</Link>
                    </Button>
                  </div>
                </CardContent>
                <CardFooter className="text-xs text-muted-foreground">
                  New items will be immediately available for ordering if marked as available.
                </CardFooter>
              </Card>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
