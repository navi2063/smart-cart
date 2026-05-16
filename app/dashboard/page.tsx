"use client"

import { AuthGuard } from "@/components/auth-guard"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  products,
  getLowestPrice,
  formatPrice,
  platforms,
} from "@/lib/data"
import {
  User,
  Bell,
  Heart,
  TrendingDown,
  Settings,
  LogOut,
  ShoppingBag,
  Clock,
  Target,
  ArrowRight,
  Mail,
  Smartphone,
  Globe,
} from "lucide-react"

// Mock user data
const user = {
  name: "John Doe",
  email: "john@example.com",
  avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  joinedDate: "January 2024",
  totalSavings: 45680,
  alertsTriggered: 12,
  wishlistCount: 8,
  compareCount: 156,
}

// Mock alerts
const recentAlerts = [
  {
    id: "1",
    product: products[0],
    type: "price_drop",
    message: "Price dropped by 5%",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: "2",
    product: products[1],
    type: "price_drop",
    message: "Lowest price in 30 days",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: "3",
    product: products[2],
    type: "back_in_stock",
    message: "Back in stock on Amazon",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
]

// Mock recent comparisons
const recentComparisons = products.slice(0, 3)

export default function DashboardPage() {
  const [notifications, setNotifications] = useState({
    priceDrops: true,
    backInStock: true,
    weeklyDigest: false,
    promotional: false,
  })

  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-secondary/20">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-primary">
                <Image
                  src={user.avatar}
                  alt={user.name}
                  fill
                  className="object-cover"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/placeholder.jpg'; }}
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Welcome back, {user.name.split(" ")[0]}!</h1>
                <p className="text-muted-foreground">Member since {user.joinedDate}</p>
              </div>
            </div>
            <Button variant="outline" className="gap-2">
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { icon: TrendingDown, label: "Total Savings", value: formatPrice(user.totalSavings), color: "text-primary" },
              { icon: Bell, label: "Price Alerts", value: user.alertsTriggered.toString(), color: "text-primary" },
              { icon: Heart, label: "Wishlist Items", value: user.wishlistCount.toString(), color: "text-primary" },
              { icon: Target, label: "Comparisons", value: user.compareCount.toString(), color: "text-primary" },
            ].map((stat) => (
              <Card key={stat.label}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <stat.icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-xl font-bold">{stat.value}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="bg-card border border-border">
              <TabsTrigger value="overview" className="gap-2">
                <ShoppingBag className="h-4 w-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="alerts" className="gap-2">
                <Bell className="h-4 w-4" />
                Alerts
              </TabsTrigger>
              <TabsTrigger value="settings" className="gap-2">
                <Settings className="h-4 w-4" />
                Settings
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Recent Alerts */}
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">Recent Alerts</CardTitle>
                      <CardDescription>Price changes on your tracked items</CardDescription>
                    </div>
                    <Link href="/alerts">
                      <Button variant="ghost" size="sm">
                        View All
                        <ArrowRight className="h-4 w-4 ml-1" />
                      </Button>
                    </Link>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recentAlerts.map((alert) => {
                      const lowestPrice = getLowestPrice(alert.product.prices)
                      return (
                        <div
                          key={alert.id}
                          className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50"
                        >
                          <div className="relative h-12 w-12 rounded-lg overflow-hidden bg-muted">
                            <Image
                              src={alert.product.image}
                              alt={alert.product.name}
                              fill
                              className="object-cover"
                              onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/placeholder.jpg'; }}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">
                              {alert.product.name}
                            </p>
                            <p className="text-xs text-primary">{alert.message}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-primary">
                              {lowestPrice && formatPrice(lowestPrice.price)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              <Clock className="h-3 w-3 inline mr-1" />
                              {alert.timestamp.toLocaleTimeString("en-US", {
                                hour: "numeric",
                                minute: "2-digit",
                              })}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </CardContent>
                </Card>

                {/* Recent Comparisons */}
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">Recent Comparisons</CardTitle>
                      <CardDescription>Products you recently viewed</CardDescription>
                    </div>
                    <Link href="/search">
                      <Button variant="ghost" size="sm">
                        Browse More
                        <ArrowRight className="h-4 w-4 ml-1" />
                      </Button>
                    </Link>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recentComparisons.map((product) => {
                      const lowestPrice = getLowestPrice(product.prices)
                      return (
                        <Link
                          key={product.id}
                          href={`/product/${product.id}`}
                          className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                        >
                          <div className="relative h-12 w-12 rounded-lg overflow-hidden bg-muted">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              className="object-cover"
                              onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/placeholder.jpg'; }}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">
                              {product.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {product.brand}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">
                              {lowestPrice && formatPrice(lowestPrice.price)}
                            </p>
                            {lowestPrice && (
                              <Badge
                                variant="secondary"
                                className="text-xs"
                                style={{
                                  backgroundColor: `${platforms[lowestPrice.platform].color}20`,
                                  color: platforms[lowestPrice.platform].color,
                                }}
                              >
                                {platforms[lowestPrice.platform].name}
                              </Badge>
                            )}
                          </div>
                        </Link>
                      )
                    })}
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Link href="/search">
                      <Button variant="outline" className="w-full h-auto flex-col gap-2 py-4">
                        <Target className="h-5 w-5" />
                        <span>Search Products</span>
                      </Button>
                    </Link>
                    <Link href="/wishlist">
                      <Button variant="outline" className="w-full h-auto flex-col gap-2 py-4">
                        <Heart className="h-5 w-5" />
                        <span>View Wishlist</span>
                      </Button>
                    </Link>
                    <Link href="/alerts">
                      <Button variant="outline" className="w-full h-auto flex-col gap-2 py-4">
                        <Bell className="h-5 w-5" />
                        <span>Manage Alerts</span>
                      </Button>
                    </Link>
                    <Link href="/trending">
                      <Button variant="outline" className="w-full h-auto flex-col gap-2 py-4">
                        <TrendingDown className="h-5 w-5" />
                        <span>Top Deals</span>
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Alerts Tab */}
            <TabsContent value="alerts" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <CardDescription>
                    Choose how you want to be notified about price changes
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <TrendingDown className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Price Drop Alerts</p>
                        <p className="text-sm text-muted-foreground">
                          Get notified when prices drop on your wishlist
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={notifications.priceDrops}
                      onCheckedChange={(checked) =>
                        setNotifications({ ...notifications, priceDrops: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <ShoppingBag className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Back in Stock</p>
                        <p className="text-sm text-muted-foreground">
                          Alert when out-of-stock items become available
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={notifications.backInStock}
                      onCheckedChange={(checked) =>
                        setNotifications({ ...notifications, backInStock: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Weekly Digest</p>
                        <p className="text-sm text-muted-foreground">
                          Summary of price changes sent every week
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={notifications.weeklyDigest}
                      onCheckedChange={(checked) =>
                        setNotifications({ ...notifications, weeklyDigest: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Globe className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Promotional Updates</p>
                        <p className="text-sm text-muted-foreground">
                          Special offers and platform promotions
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={notifications.promotional}
                      onCheckedChange={(checked) =>
                        setNotifications({ ...notifications, promotional: checked })
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Settings</CardTitle>
                  <CardDescription>Update your account information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="name"
                          defaultValue={user.name}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          defaultValue={user.email}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone (Optional)</Label>
                      <div className="relative">
                        <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+91 12345 67890"
                          className="pl-10"
                        />
                      </div>
                    </div>
                  </div>
                  <Button className="mt-4">Save Changes</Button>
                </CardContent>
              </Card>

              <Card className="border-destructive/50">
                <CardHeader>
                  <CardTitle className="text-destructive">Danger Zone</CardTitle>
                  <CardDescription>
                    Irreversible actions for your account
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="destructive">Delete Account</Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
      </div>
    </AuthGuard>
  )
}
