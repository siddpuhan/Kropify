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
import { Cloud, CloudRain, CloudSun, Droplets, Leaf, ThermometerSun, AlertTriangle, Sprout, Sunrise, Sunset, Wind, Home } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth/AuthContext"
import { UserProfileButton } from "@/components/UserProfileButton"
import Head from 'next/head'
// BackArrow removed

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
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6 lg:py-10">
        {/* Page title */}
        <div className="mb-6">
          {/* Heading row */}
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <h1 className="text-5xl font-bold tracking-tight dash-title">Dashboard</h1>
            {!loading && user && (
              <div className="flex items-center gap-3 relative z-10">
                <Link
                  href="/"
                  aria-label="Go to Home"
                  className="h-11 rounded-full inline-flex items-center gap-2 border border-black/50 px-2 pr-4 shadow-sm hover:opacity-90 transition cursor-pointer text-white"
                  style={{ backgroundColor: "#0c5649" }}
                >
                  <span className="w-8 h-8 rounded-full flex items-center justify-center border border-black/50 bg-white">
                    <Home className="w-4 h-4 text-black/80" />
                  </span>
                  <span className="hidden sm:block max-w-[100px] truncate text-white text-sm font-medium">
                    Home
                  </span>
                </Link>
                <UserProfileButton />
              </div>
            )}
          </div>
          {/* Unit toggle */}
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
              <CardTitle className="text-lg font-semibold dash-title flex items-center gap-2">
                <Sprout className="h-5 w-5 text-[#0c5649]" /> Crop Yield Prediction
              </CardTitle>
              <div className="text-sm text-emerald-700">Predicted Yield</div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <div className="text-3xl dash-kpi text-emerald-950">{displayYield} 🌾</div>
                  <p className="dash-small">Based on crop, soil and weather signals</p>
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
              <CardTitle className="text-lg font-semibold dash-title">Soil Health Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl border p-3 text-center shadow-sm" style={{ borderColor: "#16a34a33" }}>
                  <div className="dash-label">Soil pH</div>
                  <div className="mt-1 text-xl dash-kpi text-emerald-900">6.5</div>
                  <div className="mt-1 text-xs font-medium text-green-700">Balanced ✅</div>
                </div>
                <div className="rounded-2xl border p-3 text-center shadow-sm" style={{ borderColor: "#f59e0b33" }}>
                  <div className="dash-label">Nitrogen</div>
                  <div className="mt-1 text-xl dash-kpi text-emerald-900">Low</div>
                  <div className="mt-1 text-xs font-medium text-yellow-700">Add Urea ⚠️</div>
                </div>
                <div className="rounded-2xl border p-3 text-center shadow-sm" style={{ borderColor: "#22c55e33" }}>
                  <div className="dash-label">Potassium</div>
                  <div className="mt-1 text-xl dash-kpi text-emerald-900">Medium</div>
                  <div className="mt-1 text-xs font-medium text-green-700">OK</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Weather Widget - Medium rectangle */}
          <div
            className="rounded-2xl p-5 md:p-6 shadow-xl ring-1 ring-white/20"
            style={{
              background: "linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.3) 100%)",
              backdropFilter: "saturate(160%) blur(10px)",
              WebkitBackdropFilter: "saturate(160%) blur(10px)",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CloudSun className="w-8 h-8 text-emerald-900/80" />
                <div>
                  <div className="text-3xl font-semibold tracking-tight text-emerald-950">10°</div>
                  <div className="text-xs text-emerald-900/70">Cloudy • Kyiv, Ukraine</div>
                </div>
              </div>
              <div className="text-[11px] text-emerald-900/70">Tue 11:56</div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
              <div className="flex items-center gap-2 rounded-full px-3 py-1 bg-white/35 ring-1 ring-white/30">
                <CloudRain className="w-4 h-4 text-emerald-900/80" />
                <span className="text-emerald-900/90">Rain 90%</span>
              </div>
              <div className="flex items-center gap-2 rounded-full px-3 py-1 bg-white/35 ring-1 ring-white/30">
                <Droplets className="w-4 h-4 text-emerald-900/80" />
                <span className="text-emerald-900/90">Humidity 73%</span>
              </div>
              <div className="flex items-center gap-2 rounded-full px-3 py-1 bg-white/35 ring-1 ring-white/30">
                <Wind className="w-4 h-4 text-emerald-900/80" />
                <span className="text-emerald-900/90">Wind 10 km/h</span>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-emerald-900/70">
              <div className="flex items-center gap-1"><Sunrise className="w-3.5 h-3.5" /> 4:53 am</div>
              <div>15 h 32 m</div>
              <div className="flex items-center gap-1">8:13 pm <Sunset className="w-3.5 h-3.5" /></div>
            </div>

            {/* Slim mini-forecast (adds height without getting tall) */}
            <div className="mt-4 grid grid-cols-4 gap-2">
              {[
                { label: "Today", icon: CloudSun, hi: "10°", lo: "1°" },
                { label: "Wed", icon: Cloud, hi: "11°", lo: "1°" },
                { label: "Thu", icon: Cloud, hi: "10°", lo: "1°" },
                { label: "Fri", icon: CloudSun, hi: "12°", lo: "2°" },
              ].map(({ label, icon: Icon, hi, lo }) => (
                <div key={label} className="rounded-xl px-3 py-3 text-center ring-1 ring-white/30 bg-white/35">
                  <div className="text-[11px] text-emerald-900/80 mb-1">{label}</div>
                  <Icon className="w-5 h-5 mx-auto text-emerald-900/80" />
                  <div className="mt-1 text-xs text-emerald-900">{hi}</div>
                  <div className="text-[10px] text-emerald-900/60">{lo}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Smart Recommendations */}
          <Card className="rounded-3xl border border-black/5 shadow-md" style={{ backgroundColor: "#ffffffcc" }}>
            <CardHeader>
              <CardTitle className="text-lg font-semibold dash-title">Smart Recommendations</CardTitle>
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
              <CardTitle className="text-lg font-semibold dash-title">Regional Comparison</CardTitle>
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
        {/* Home button is placed next to profile on header */}
      </div>
      </main>
    </>
  )
}
