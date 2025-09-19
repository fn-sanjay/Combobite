"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, UtensilsCrossed } from "lucide-react"

export default function Home() {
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
    <div className="flex flex-col gap-12">
      <section className="py-12 md:py-20">
        <motion.div
          className="flex flex-col items-center text-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block p-2 bg-blue-900/30 rounded-full mb-4">
            <UtensilsCrossed className="h-8 w-8 text-blue-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Premium Food Delivery
            </span>
          </h1>
          <p className="text-xl text-slate-300 max-w-[700px]">
            Delicious meals delivered to your doorstep with just a few clicks
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <Link href="/menu">
              <Button size="lg" className="w-full sm:w-auto">
                Browse Menu
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Create Account
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      <section>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            {
              title: "Diverse Menu",
              description: "Explore our wide range of delicious dishes from various cuisines",
              icon: "🍔",
            },
            {
              title: "Fast Delivery",
              description: "Get your food delivered quickly and efficiently to your location",
              icon: "🚚",
            },
            {
              title: "Premium Quality",
              description: "We ensure the highest quality ingredients for all our dishes",
              icon: "⭐",
            },
          ].map((feature, index) => (
            <motion.div key={index} variants={item}>
              <Card className="bg-blue-900/20 border-blue-800/40 overflow-hidden">
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-slate-300">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="py-12">
        <div className="flex flex-col md:flex-row gap-10 items-center">
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Why Choose ComboBite?
              </span>
            </h2>
            <p className="text-slate-300 mb-6">
              We're committed to providing the best food delivery experience with premium quality meals, fast delivery,
              and exceptional customer service.
            </p>
            <ul className="space-y-3">
              {[
                "Carefully selected ingredients",
                "Professional chefs",
                "Eco-friendly packaging",
                "Flexible payment options",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-blue-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <div className="relative h-[300px] w-full rounded-lg overflow-hidden">
              <Image src="/placeholder.svg?height=600&width=800" alt="Food delivery" fill className="object-cover" />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
