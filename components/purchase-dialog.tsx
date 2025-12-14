"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Sweet } from "@/lib/types"
import { Minus, Plus } from "lucide-react"

interface PurchaseDialogProps {
  sweet: Sweet | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (quantity: number) => void
  isLoading?: boolean
}

export function PurchaseDialog({ sweet, open, onOpenChange, onConfirm, isLoading }: PurchaseDialogProps) {
  const [quantity, setQuantity] = useState(1)

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta
    if (newQuantity >= 1 && newQuantity <= (sweet?.stock_quantity || 1)) {
      setQuantity(newQuantity)
    }
  }

  const totalPrice = sweet ? (sweet.price * quantity).toFixed(2) : "0.00"

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Purchase {sweet?.name}</DialogTitle>
          <DialogDescription>Select the quantity you&apos;d like to purchase.</DialogDescription>
        </DialogHeader>
        {sweet && (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
              <div>
                <p className="font-medium text-foreground">{sweet.name}</p>
                <p className="text-sm text-muted-foreground">${sweet.price.toFixed(2)} each</p>
              </div>
              <p className="text-sm text-muted-foreground">{sweet.stock_quantity} in stock</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <Input
                  id="quantity"
                  type="number"
                  min={1}
                  max={sweet.stock_quantity}
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Math.min(Math.max(1, Number.parseInt(e.target.value) || 1), sweet.stock_quantity))
                  }
                  className="w-20 text-center"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= sweet.stock_quantity}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-primary/10 rounded-lg">
              <span className="font-medium text-foreground">Total</span>
              <span className="text-xl font-bold text-primary">${totalPrice}</span>
            </div>
          </div>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={() => onConfirm(quantity)} disabled={isLoading}>
            {isLoading ? "Processing..." : "Confirm Purchase"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
