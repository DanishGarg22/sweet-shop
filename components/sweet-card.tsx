"use client"

import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Sweet } from "@/lib/types"
import { ShoppingCart } from "lucide-react"

interface SweetCardProps {
  sweet: Sweet
  onPurchase: (sweet: Sweet) => void
  isPurchasing?: boolean
}

export function SweetCard({ sweet, onPurchase, isPurchasing }: SweetCardProps) {
  const isOutOfStock = sweet.stock_quantity === 0

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative aspect-square bg-secondary">
        <Image
          src={sweet.image_url || "/placeholder.svg?height=200&width=200&query=candy"}
          alt={sweet.name}
          fill
          className="object-cover"
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
            <Badge variant="destructive" className="text-sm">
              Out of Stock
            </Badge>
          </div>
        )}
        {sweet.stock_quantity > 0 && sweet.stock_quantity <= 10 && (
          <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground">
            Only {sweet.stock_quantity} left
          </Badge>
        )}
      </div>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-foreground line-clamp-1">{sweet.name}</h3>
          <span className="font-bold text-primary whitespace-nowrap">${sweet.price.toFixed(2)}</span>
        </div>
        {sweet.description && <p className="text-sm text-muted-foreground line-clamp-2">{sweet.description}</p>}
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full" onClick={() => onPurchase(sweet)} disabled={isOutOfStock || isPurchasing}>
          <ShoppingCart className="mr-2 h-4 w-4" />
          {isPurchasing ? "Processing..." : isOutOfStock ? "Out of Stock" : "Add to Cart"}
        </Button>
      </CardFooter>
    </Card>
  )
}
