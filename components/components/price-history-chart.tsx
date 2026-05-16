"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, ComposedChart } from "recharts"
import { PriceHistory, formatPrice } from "@/lib/data"
import { TrendingDown, TrendingUp, ArrowDown, ArrowUp, Calendar, Info } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface PriceHistoryChartProps {
  priceHistory: PriceHistory[]
}

export function PriceHistoryChart({ priceHistory }: PriceHistoryChartProps) {
  const chartData = priceHistory.map((item) => ({
    ...item,
    month: new Date(item.date + "-01").toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    }),
  }))

  const currentAmazon = priceHistory[priceHistory.length - 1]?.amazon || 0
  const firstAmazon = priceHistory[0]?.amazon || 0
  const currentFlipkart = priceHistory[priceHistory.length - 1]?.flipkart || 0
  const firstFlipkart = priceHistory[0]?.flipkart || 0

  const amazonChange = firstAmazon - currentAmazon
  const flipkartChange = firstFlipkart - currentFlipkart
  const amazonPercentChange = ((amazonChange / firstAmazon) * 100).toFixed(1)
  const flipkartPercentChange = ((flipkartChange / firstFlipkart) * 100).toFixed(1)

  const lowestAmazon = Math.min(...priceHistory.map(p => p.amazon))
  const lowestFlipkart = Math.min(...priceHistory.map(p => p.flipkart))
  const highestAmazon = Math.max(...priceHistory.map(p => p.amazon))
  const highestFlipkart = Math.max(...priceHistory.map(p => p.flipkart))

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-4 rounded-xl border border-border bg-card shadow-xl">
          <p className="font-semibold mb-2 flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            {label}
          </p>
          <div className="space-y-2">
            {payload.map((entry: any, index: number) => (
              <div key={index} className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-sm">{entry.name}</span>
                </div>
                <span className="font-semibold">{formatPrice(entry.value)}</span>
              </div>
            ))}
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <div className="space-y-6">
      {/* Price Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-gradient-to-br from-[#FF9900]/10 to-[#FF9900]/5 border border-[#FF9900]/20">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-[#FF9900] flex items-center justify-center text-white font-bold">
                A
              </div>
              <span className="font-semibold">Amazon</span>
            </div>
            <Badge 
              variant="secondary" 
              className={amazonChange > 0 ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}
            >
              {amazonChange > 0 ? <ArrowDown className="h-3 w-3 mr-1" /> : <ArrowUp className="h-3 w-3 mr-1" />}
              {amazonPercentChange}%
            </Badge>
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-[#FF9900]">{formatPrice(currentAmazon)}</span>
              <span className="text-sm text-muted-foreground">current</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Low: {formatPrice(lowestAmazon)}</span>
              <span>High: {formatPrice(highestAmazon)}</span>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-gradient-to-br from-[#2874F0]/10 to-[#2874F0]/5 border border-[#2874F0]/20">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-[#2874F0] flex items-center justify-center text-white font-bold">
                F
              </div>
              <span className="font-semibold">Flipkart</span>
            </div>
            <Badge 
              variant="secondary" 
              className={flipkartChange > 0 ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}
            >
              {flipkartChange > 0 ? <ArrowDown className="h-3 w-3 mr-1" /> : <ArrowUp className="h-3 w-3 mr-1" />}
              {flipkartPercentChange}%
            </Badge>
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-[#2874F0]">{formatPrice(currentFlipkart)}</span>
              <span className="text-sm text-muted-foreground">current</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Low: {formatPrice(lowestFlipkart)}</span>
              <span>High: {formatPrice(highestFlipkart)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={chartData}
            margin={{
              top: 10,
              right: 10,
              left: 0,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient id="amazonGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF9900" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#FF9900" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="flipkartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2874F0" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#2874F0" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
            <XAxis
              dataKey="month"
              className="text-muted-foreground"
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              className="text-muted-foreground"
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: "20px" }}
              formatter={(value) => <span className="text-foreground">{value}</span>}
            />
            <Area
              type="monotone"
              dataKey="amazon"
              name="Amazon"
              stroke="#FF9900"
              fill="url(#amazonGradient)"
              strokeWidth={0}
            />
            <Area
              type="monotone"
              dataKey="flipkart"
              name="Flipkart"
              stroke="#2874F0"
              fill="url(#flipkartGradient)"
              strokeWidth={0}
            />
            <Line
              type="monotone"
              dataKey="amazon"
              name="Amazon"
              stroke="#FF9900"
              strokeWidth={3}
              dot={{ fill: "#FF9900", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, strokeWidth: 2 }}
            />
            <Line
              type="monotone"
              dataKey="flipkart"
              name="Flipkart"
              stroke="#2874F0"
              strokeWidth={3}
              dot={{ fill: "#2874F0", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, strokeWidth: 2 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Info */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground p-3 rounded-lg bg-secondary/50">
        <Info className="h-4 w-4 shrink-0" />
        <p>
          Price history is tracked over the last 3 months. Set a price alert to get notified when prices drop further.
        </p>
      </div>
    </div>
  )
}
