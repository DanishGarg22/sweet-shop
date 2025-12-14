"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SweetCard } from "@/components/sweet-card"
import { PurchaseDialog } from "@/components/purchase-dialog"
import type { Category, Sweet, Purchase } from "@/lib/types"
import { Search, Filter, History, ShoppingBag } from "lucide-react"

interface DashboardContentProps {
  categories: Category[]
  sweets: Sweet[]
  purchases: Purchase[]
  userId: string
}

export function DashboardContent({ categories, sweets, purchases: initialPurchases, userId }: DashboardContentProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedSweet, setSelectedSweet] = useState<Sweet | null>(null)
  const [isPurchasing, setIsPurchasing] = useState(false)
  const [purchases, setPurchases] = useState(initialPurchases)
  const router = useRouter()
  const supabase = createClient()

  const filteredSweets = sweets.filter((sweet) => {
    const matchesSearch =
      sweet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sweet.description?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || sweet.category_id === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handlePurchase = async (quantity: number) => {
    if (!selectedSweet) return

    setIsPurchasing(true)
    try {
      const totalPrice = selectedSweet.price * quantity

      // Create purchase record
      const { data: newPurchase, error: purchaseError } = await supabase
        .from("purchases")
        .insert({
          user_id: userId,
          sweet_id: selectedSweet.id,
          quantity,
          total_price: totalPrice,
        })
        .select("*, sweet:sweets(*)")
        .single()

      if (purchaseError) throw purchaseError

      // Update stock quantity
      const { error: updateError } = await supabase
        .from("sweets")
        .update({ stock_quantity: selectedSweet.stock_quantity - quantity })
        .eq("id", selectedSweet.id)

      if (updateError) throw updateError

      // Update local state
      setPurchases([newPurchase, ...purchases])
      setSelectedSweet(null)
      router.refresh()
    } catch (error) {
      console.error("Purchase error:", error)
      alert("Failed to complete purchase. Please try again.")
    } finally {
      setIsPurchasing(false)
    }
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Welcome to Sweet Shop</h1>
        <p className="text-muted-foreground">Browse our delicious collection and satisfy your sweet cravings</p>
      </div>

      <Tabs defaultValue="browse" className="space-y-6">
        <TabsList>
          <TabsTrigger value="browse" className="gap-2">
            <ShoppingBag className="h-4 w-4" />
            Browse Sweets
          </TabsTrigger>
          <TabsTrigger value="history" className="gap-2">
            <History className="h-4 w-4" />
            Purchase History
          </TabsTrigger>
        </TabsList>

        <TabsContent value="browse" className="space-y-6">
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search sweets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("all")}
            >
              All
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </Button>
            ))}
          </div>

          {/* Sweets Grid */}
          {filteredSweets.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredSweets.map((sweet) => (
                <SweetCard key={sweet.id} sweet={sweet} onPurchase={() => setSelectedSweet(sweet)} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">No sweets found matching your criteria.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Purchases</CardTitle>
              <CardDescription>Your recent orders and purchase history</CardDescription>
            </CardHeader>
            <CardContent>
              {purchases.length > 0 ? (
                <div className="space-y-4">
                  {purchases.map((purchase) => (
                    <div key={purchase.id} className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <ShoppingBag className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{purchase.sweet?.name || "Unknown Item"}</p>
                          <p className="text-sm text-muted-foreground">
                            Qty: {purchase.quantity} &middot; {new Date(purchase.purchased_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <Badge variant="secondary" className="text-base">
                        ${purchase.total_price.toFixed(2)}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  No purchases yet. Start shopping to see your history here!
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <PurchaseDialog
        sweet={selectedSweet}
        open={!!selectedSweet}
        onOpenChange={(open) => !open && setSelectedSweet(null)}
        onConfirm={handlePurchase}
        isLoading={isPurchasing}
      />
    </main>
  )
}
