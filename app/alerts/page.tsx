"use client"

import { AuthGuard } from "@/components/auth-guard"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  products,
  getLowestPrice,
  formatPrice,
} from "@/lib/data"
import {
  Bell,
  BellOff,
  TrendingDown,
  Package,
  Trash2,
  Plus,
  Settings,
} from "lucide-react"

// Mock active alerts
const initialAlerts = products.slice(0, 3).map((p, i) => ({
  id: `alert-${p.id}`,
  product: p,
  targetPrice: Math.floor((getLowestPrice(p.prices)?.price || 0) * 0.9),
  enabled: true,
  createdAt: new Date(Date.now() - (i + 1) * 24 * 60 * 60 * 1000),
}))

// Mock alert history
const alertHistory = [
  {
    id: "hist-1",
    product: products[0],
    type: "price_drop",
    message: "Price dropped to your target!",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    read: false,
  },
  {
    id: "hist-2",
    product: products[1],
    type: "price_drop",
    message: "Price dropped by 5%",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    read: true,
  },
  {
    id: "hist-3",
    product: products[2],
    type: "back_in_stock",
    message: "Back in stock on Flipkart",
    timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000),
    read: true,
  },
]

export default function AlertsPage() {
  const [alerts, setAlerts] = useState(initialAlerts)

  const toggleAlert = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === alertId ? { ...alert, enabled: !alert.enabled } : alert
      )
    )
  }

  const deleteAlert = (alertId: string) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== alertId))
  }

  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-3">
                <Bell className="h-8 w-8 text-primary" />
                Price Alerts
              </h1>
              <p className="text-muted-foreground mt-1">
                Get notified when prices drop on your tracked products
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/search">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Alert
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Active Alerts */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Active Price Alerts
                  </CardTitle>
                  <CardDescription>
                    {alerts.filter((a) => a.enabled).length} of {alerts.length} alerts active
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {alerts.length > 0 ? (
                    alerts.map((alert) => {
                      const currentPrice = getLowestPrice(alert.product.prices)?.price || 0
                      const difference = currentPrice - alert.targetPrice
                      const percentAway = ((difference / currentPrice) * 100).toFixed(1)

                      return (
                        <div
                          key={alert.id}
                          className={`flex items-center gap-4 p-4 rounded-lg border ${
                            alert.enabled
                              ? "border-border bg-card"
                              : "border-muted bg-muted/30 opacity-60"
                          }`}
                        >
                          <div className="relative h-16 w-16 rounded-lg overflow-hidden bg-muted shrink-0">
                            <Image
                              src={alert.product.image}
                              alt={alert.product.name}
                              fill
                              className="object-cover"
                              onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/placeholder.jpg'; }}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <Link href={`/product/${alert.product.id}`}>
                              <h3 className="font-medium text-sm truncate hover:text-primary transition-colors">
                                {alert.product.name}
                              </h3>
                            </Link>
                            <div className="flex items-center gap-4 mt-1 text-sm">
                              <div>
                                <span className="text-muted-foreground">Current: </span>
                                <span className="font-medium">{formatPrice(currentPrice)}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Target: </span>
                                <span className="font-medium text-primary">
                                  {formatPrice(alert.targetPrice)}
                                </span>
                              </div>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              {difference > 0
                                ? `${percentAway}% away from target`
                                : "Target reached!"}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Switch
                              checked={alert.enabled}
                              onCheckedChange={() => toggleAlert(alert.id)}
                            />
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-muted-foreground hover:text-destructive"
                              onClick={() => deleteAlert(alert.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      )
                    })
                  ) : (
                    <div className="text-center py-8">
                      <BellOff className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                      <h3 className="font-medium mb-2">No active alerts</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Start tracking products to get notified about price drops
                      </p>
                      <Link href="/search">
                        <Button>Browse Products</Button>
                      </Link>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Alert History */}
              <Card>
                <CardHeader>
                  <CardTitle>Alert History</CardTitle>
                  <CardDescription>Past notifications</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {alertHistory.map((alert) => (
                    <div
                      key={alert.id}
                      className={`flex items-center gap-4 p-3 rounded-lg ${
                        alert.read ? "bg-muted/30" : "bg-primary/5 border border-primary/20"
                      }`}
                    >
                      <div
                        className={`h-10 w-10 rounded-full flex items-center justify-center ${
                          alert.type === "price_drop"
                            ? "bg-primary/10 text-primary"
                            : "bg-secondary text-secondary-foreground"
                        }`}
                      >
                        {alert.type === "price_drop" ? (
                          <TrendingDown className="h-5 w-5" />
                        ) : (
                          <Package className="h-5 w-5" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{alert.product.name}</p>
                        <p className="text-xs text-muted-foreground">{alert.message}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">
                          {alert.timestamp.toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                        {!alert.read && (
                          <Badge variant="secondary" className="text-xs mt-1">
                            New
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Setup</CardTitle>
                  <CardDescription>
                    Add a price alert for any product
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="product-url">Product URL</Label>
                    <Input
                      id="product-url"
                      placeholder="Paste Amazon or Flipkart URL..."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="target-price">Target Price</Label>
                    <Input
                      id="target-price"
                      type="number"
                      placeholder="Enter target price..."
                    />
                  </div>
                  <Button className="w-full">
                    <Bell className="h-4 w-4 mr-2" />
                    Create Alert
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Alert Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Active Alerts</span>
                    <span className="font-medium">{alerts.filter((a) => a.enabled).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Triggered This Month</span>
                    <span className="font-medium">3</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Savings</span>
                    <span className="font-medium text-primary">{formatPrice(12500)}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      </div>
    </AuthGuard>
  )
}
