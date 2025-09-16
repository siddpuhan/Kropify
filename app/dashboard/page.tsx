"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
  Legend,
} from "recharts"
import { CloudRain, Droplets, Leaf, ThermometerSun, AlertTriangle, Sprout, User, LogOut } from "lucide-react"
import { useAuth } from "@/lib/auth/AuthContext"
import { signOutUser } from "@/lib/auth/authService"
import Head from 'next/head'
import BackArrow from "@/components/BackArrow"

type Unit = "tons/ha" | "kg/acre"

const baseYieldData = [
  { month: "Jan", mine: 2.4, region: 2.1 },
  { month: "Feb", mine: 2.7, region: 2.2 },
  { month: "Mar", mine: 2.9, region: 2.3 },
  { month: "Apr", mine: 3.0, region: 2.5 },
  { month: "May", mine: 3.1, region: 2.6 },
  { month: "Jun", mine: 3.2, region: 2.7 },
  { month: "Jul", mine: 3.3, region: 2.8 },
]

const convertYield = (value: number, to: Unit) => {
  // 1 ton/ha ≈ 892.179 kg/acre
  const factor = 892.179
  return to === "kg/acre" ? value * factor : value
}

export default function DashboardPage() {
  const [unit, setUnit] = useState<Unit>("tons/ha")
  const { user, userProfile, loading } = useAuth()

  const handleSignOut = async () => {
    try {
      await signOutUser()
    } catch (e) {
      console.error("Error signing out", e)
    }
  }

  const predictedYield = 3.2 // baseline in tons/ha

  const chartData = useMemo(
    () =>
      baseYieldData.map((d) => ({
        month: d.month,
        mine: Number(convertYield(d.mine, unit).toFixed(unit === "kg/acre" ? 0 : 2)),
        region: Number(convertYield(d.region, unit).toFixed(unit === "kg/acre" ? 0 : 2)),
      })),
    [unit]
  )

  const displayYield = useMemo(
    () =>
      unit === "kg/acre"
        ? `${Math.round(convertYield(predictedYield, unit)).toLocaleString()} ${unit}`
        : `${predictedYield.toFixed(1)} ${unit}`,
    [unit]
  )

  return (
    <>
      <Head>
        <link href="https://fonts.cdnfonts.com/css/sansation" rel="stylesheet" />
      </Head>
      <main className="min-h-screen w-full" style={{ background: "linear-gradient(180deg,#d2ddc7 0%, #f5f5dc 100%)", fontFamily: '"Sansation Light", "Sansation", Arial, sans-serif' }}>
      <BackArrow />
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6 lg:py-10">
        {/* Page title */}
        <div className="mb-6">
          {/* Heading row with optional profile pill */}
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <h1 className="text-5xl font-bold tracking-tight text-emerald-5000">Dashboard</h1>
            {!loading && user && (
              <div className="hidden md:flex items-center gap-3 px-5 py-3 rounded-full bg-emerald-50/80 backdrop-blur-sm border border-emerald-900/5 shadow-sm">
                <div className="w-11 h-11 rounded-full bg-[#0c5649] flex items-center justify-center text-white">
                  <User className="w-5 h-5" />
                </div>
                <div className="leading-tight pr-2">
                  <p className="font-semibold text-emerald-900 text-sm">{userProfile?.name || user.displayName || "User"}</p>
                  <p className="text-emerald-700 text-xs truncate max-w-[180px]">{user.email}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleSignOut}
                  className="text-[#0c5649] hover:bg-emerald-100 rounded-full"
                  aria-label="Sign out"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
          {/* Unit toggle now placed below heading */}
          <div className="mt-4 inline-flex rounded-full bg-white/70 p-1 shadow-sm">
            <Button
              variant={unit === "tons/ha" ? "default" : "ghost"}
              className={`rounded-full px-4 py-1 text-sm ${unit === "tons/ha" ? "bg-[#0c5649] text-white" : "text-emerald-900"}`}
              onClick={() => setUnit("tons/ha")}
            >
              tons/ha
            </Button>
            <Button
              variant={unit === "kg/acre" ? "default" : "ghost"}
              className={`rounded-full px-4 py-1 text-sm ${unit === "kg/acre" ? "bg-[#0c5649] text-white" : "text-emerald-900"}`}
              onClick={() => setUnit("kg/acre")}
            >
              kg/acre
            </Button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {/* Yield prediction */}
          <Card className="col-span-1 md:col-span-2 rounded-3xl border border-black/5 shadow-md" style={{ backgroundColor: "#ffffffcc" }}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold text-emerald-900 flex items-center gap-2">
                <Sprout className="h-5 w-5 text-[#0c5649]" /> Crop Yield Prediction
              </CardTitle>
              <div className="text-sm text-emerald-700">Predicted Yield</div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <div className="text-3xl font-bold text-emerald-950">{displayYield} 🌾</div>
                  <p className="text-sm text-emerald-800/80">Based on crop, soil and weather signals</p>
                </div>
              </div>
              <div className="mt-4 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%" minWidth={260}>
                  <LineChart data={chartData} margin={{ left: -10, right: 10, top: 10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#065f46" />
                    <YAxis stroke="#065f46" width={50} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="mine" stroke="#0c5649" strokeWidth={3} dot={false} name="My yield" />
                    <Line type="monotone" dataKey="region" stroke="#b5E769" strokeWidth={3} dot={false} name="Region avg" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Soil health */}
          <Card className="rounded-3xl border border-black/5 shadow-md" style={{ backgroundColor: "#ffffffcc" }}>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-emerald-900">Soil Health Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl border p-3 text-center shadow-sm" style={{ borderColor: "#16a34a33" }}>
                  <div className="text-xs text-emerald-700">Soil pH</div>
                  <div className="mt-1 text-xl font-semibold text-emerald-900">6.5</div>
                  <div className="mt-1 text-xs font-medium text-green-700">Balanced ✅</div>
                </div>
                <div className="rounded-2xl border p-3 text-center shadow-sm" style={{ borderColor: "#f59e0b33" }}>
                  <div className="text-xs text-emerald-700">Nitrogen</div>
                  <div className="mt-1 text-xl font-semibold text-emerald-900">Low</div>
                  <div className="mt-1 text-xs font-medium text-yellow-700">Add Urea ⚠️</div>
                </div>
                <div className="rounded-2xl border p-3 text-center shadow-sm" style={{ borderColor: "#22c55e33" }}>
                  <div className="text-xs text-emerald-700">Potassium</div>
                  <div className="mt-1 text-xl font-semibold text-emerald-900">Medium</div>
                  <div className="mt-1 text-xs font-medium text-green-700">OK</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Weather insights */}
          <Card className="rounded-3xl border border-black/5 shadow-md" style={{ backgroundColor: "#ffffffcc" }}>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-emerald-900">Weather Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0c5649] text-white shadow">
                  <ThermometerSun className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xl font-semibold text-emerald-900">Today: 32°C, 10mm Rain 🌤️</div>
                  <div className="text-sm text-emerald-800/80">Feels like 34°C • Humidity 62%</div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                {[
                  { day: "Tomorrow", rain: 70 },
                  { day: "+2 days", rain: 85 },
                  { day: "+3 days", rain: 40 },
                ].map((d) => (
                  <div key={d.day} className="rounded-2xl bg-white p-3 shadow-sm">
                    <div className="text-xs text-emerald-700">{d.day}</div>
                    <div className="mt-1 flex items-center justify-center gap-1 text-emerald-900">
                      <CloudRain className="h-4 w-4 text-[#0c5649]" />
                      <span className="text-lg font-semibold">{d.rain}%</span>
                    </div>
                    <div className="text-xs text-emerald-800/70">Rain chances</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-2xl bg-yellow-50 p-3 text-yellow-900 ring-1 ring-yellow-200">
                <AlertTriangle className="h-4 w-4" />
                <span>Heavy rain expected in 2 days. Plan irrigation and fertilizer accordingly.</span>
              </div>
            </CardContent>
          </Card>

          {/* Smart Recommendations */}
          <Card className="rounded-3xl border border-black/5 shadow-md" style={{ backgroundColor: "#ffffffcc" }}>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-emerald-900">Smart Recommendations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
                <Droplets className="h-5 w-5 text-[#0c5649]" />
                <div>
                  <div className="font-medium text-emerald-900">Irrigation</div>
                  <p className="text-sm text-emerald-800/80">Irrigate in 2 days</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
                <Leaf className="h-5 w-5 text-[#0c5649]" />
                <div>
                  <div className="font-medium text-emerald-900">Fertilizer</div>
                  <p className="text-sm text-emerald-800/80">Apply Nitrogen this week</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
                <AlertTriangle className="h-5 w-5 text-[#0c5649]" />
                <div>
                  <div className="font-medium text-emerald-900">Pest</div>
                  <p className="text-sm text-emerald-800/80">Monitor for pests – use organic pesticide if needed.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Regional Comparison */}
          <Card className="col-span-1 md:col-span-2 rounded-3xl border border-black/5 shadow-md" style={{ backgroundColor: "#ffffffcc" }}>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-emerald-900">Regional Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%" minWidth={260}>
                  <BarChart data={[{ name: "This Season", mine: convertYield(3.2, unit), district: convertYield(2.7, unit) }]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="name" stroke="#065f46" />
                    <YAxis stroke="#065f46" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="mine" fill="#0c5649" name="My farm" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="district" fill="#b5E769" name="District avg" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      </main>
    </>
  )
}
