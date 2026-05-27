"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "@/contexts/CartContext"
import { useAuth } from "@/contexts/AuthContext"
import type { Address } from "@/types/order"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/hooks/use-toast"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, subtotal, tax, shipping, totalPrice, clearCart } = useCart()
  const { user, isAuthenticated } = useAuth()
  const [billingSame, setBillingSame] = useState(true)
  const [isPlacing, setIsPlacing] = useState(false)
  const [shippingAddress, setShippingAddress] = useState<Address>({
    name: user?.name || "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
    phone: "",
  })
  const [billingAddress, setBillingAddress] = useState<Address>({
    name: user?.name || "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
    phone: "",
  })

  const canSubmit =
    isAuthenticated &&
    items.length > 0 &&
    shippingAddress.name &&
    shippingAddress.line1 &&
    shippingAddress.city &&
    shippingAddress.state &&
    shippingAddress.postalCode &&
    shippingAddress.phone

  async function placeOrder() {
    try {
      if (!user) {
        toast({ title: "Sign in required", description: "Please sign in to place an order." })
        return
      }
      setIsPlacing(true)
      const resp = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          items: items.map((i) => ({
            productId: i.productId,
            sku: undefined,
            title: i.name,
            unitPrice: i.price,
            qty: i.quantity,
            image: i.image,
            customization: i.customization,
            artisan: i.artisan,
          })),
          shippingAddress,
          billingSameAsShipping: billingSame,
          billingAddress: billingSame ? undefined : billingAddress,
          currency: "INR",
          pricing: {
            subtotal,
            tax,
            shippingCost: shipping,
            total: totalPrice,
          },
          paymentMethod: "card",
        }),
      })
      const data = await resp.json()
      if (!resp.ok) {
        throw new Error(data?.error || "Failed to place order")
      }
      clearCart()
      toast({ title: "Order placed", description: `Order #${data.orderNumber} confirmed.` })
      router.push(`/orders/${data.orderId}`)
    } catch (e: any) {
      toast({ title: "Checkout failed", description: e.message, variant: "destructive" })
    } finally {
      setIsPlacing(false)
    }
  }

  return (
    <main className="mx-auto grid max-w-5xl gap-6 p-4 md:grid-cols-3 md:p-8">
      <section className="md:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Shipping Address</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                value={shippingAddress.name}
                onChange={(e) => setShippingAddress((a) => ({ ...a, name: e.target.value }))}
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="line1">Address line 1</Label>
              <Input
                id="line1"
                value={shippingAddress.line1}
                onChange={(e) => setShippingAddress((a) => ({ ...a, line1: e.target.value }))}
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="line2">Address line 2 (optional)</Label>
              <Input
                id="line2"
                value={shippingAddress.line2 || ""}
                onChange={(e) => setShippingAddress((a) => ({ ...a, line2: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                value={shippingAddress.city}
                onChange={(e) => setShippingAddress((a) => ({ ...a, city: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="state">State</Label>
              <Input
                id="state"
                value={shippingAddress.state}
                onChange={(e) => setShippingAddress((a) => ({ ...a, state: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="postal">Postal Code</Label>
              <Input
                id="postal"
                value={shippingAddress.postalCode}
                onChange={(e) => setShippingAddress((a) => ({ ...a, postalCode: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                value={shippingAddress.country}
                onChange={(e) => setShippingAddress((a) => ({ ...a, country: e.target.value }))}
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={shippingAddress.phone}
                onChange={(e) => setShippingAddress((a) => ({ ...a, phone: e.target.value }))}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Billing Address</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="flex items-center gap-3">
              <input type="checkbox" checked={billingSame} onChange={(e) => setBillingSame(e.target.checked)} />
              <span className="text-sm text-gray-700">Billing same as shipping</span>
            </label>
            {!billingSame && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label htmlFor="bname">Full name</Label>
                  <Input
                    id="bname"
                    value={billingAddress.name}
                    onChange={(e) => setBillingAddress((a) => ({ ...a, name: e.target.value }))}
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="bline1">Address line 1</Label>
                  <Input
                    id="bline1"
                    value={billingAddress.line1}
                    onChange={(e) => setBillingAddress((a) => ({ ...a, line1: e.target.value }))}
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="bline2">Address line 2 (optional)</Label>
                  <Input
                    id="bline2"
                    value={billingAddress.line2 || ""}
                    onChange={(e) => setBillingAddress((a) => ({ ...a, line2: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="bcity">City</Label>
                  <Input
                    id="bcity"
                    value={billingAddress.city}
                    onChange={(e) => setBillingAddress((a) => ({ ...a, city: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="bstate">State</Label>
                  <Input
                    id="bstate"
                    value={billingAddress.state}
                    onChange={(e) => setBillingAddress((a) => ({ ...a, state: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="bpostal">Postal Code</Label>
                  <Input
                    id="bpostal"
                    value={billingAddress.postalCode}
                    onChange={(e) => setBillingAddress((a) => ({ ...a, postalCode: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="bcountry">Country</Label>
                  <Input
                    id="bcountry"
                    value={billingAddress.country}
                    onChange={(e) => setBillingAddress((a) => ({ ...a, country: e.target.value }))}
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="bphone">Phone</Label>
                  <Input
                    id="bphone"
                    value={billingAddress.phone}
                    onChange={(e) => setBillingAddress((a) => ({ ...a, phone: e.target.value }))}
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      <aside className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Items</span>
              <span className="font-medium">{items.length}</span>
            </div>
            <Separator />
            <div className="space-y-1 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Tax (GST)</span>
                <span className="font-medium">₹{tax.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">{shipping === 0 ? "Free" : `₹${shipping.toFixed(2)}`}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between text-base">
                <span className="font-semibold">Total</span>
                <span className="font-semibold">₹{totalPrice.toFixed(2)}</span>
              </div>
            </div>
            <Button onClick={placeOrder} disabled={!canSubmit || isPlacing} className="w-full">
              {isPlacing ? "Placing order..." : "Place Order"}
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Items</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {items.map((i) => (
              <div key={i.id} className="flex items-center gap-3">
                <img
                  src={i.image || "/placeholder.svg?height=48&width=48&query=product-thumbnail"}
                  alt={i.name}
                  className="h-12 w-12 rounded object-cover"
                />
                <div className="flex-1">
                  <div className="text-sm font-medium">{i.name}</div>
                  <div className="text-xs text-gray-500">Qty: {i.quantity}</div>
                  {i.customization?.color && (
                    <div className="text-xs text-gray-500">Color: {i.customization.color}</div>
                  )}
                  {i.customization?.size && <div className="text-xs text-gray-500">Size: {i.customization.size}</div>}
                </div>
                <div className="text-sm font-semibold">₹{(i.price * i.quantity).toFixed(2)}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </aside>
    </main>
  )
}
