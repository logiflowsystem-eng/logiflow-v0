import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Truck, Package, Factory, Receipt, TrendingUp, AlertTriangle } from "lucide-react"
import { createClient } from "@/lib/supabase/server"

export default async function DashboardPage() {
  const supabase = await createClient()

  const [
    { count: driversCount },
    { count: shipmentsCount },
    { count: suppliersCount },
    { count: invoicesCount },
    { data: activeDrivers },
    { data: inTransitShipments },
  ] = await Promise.all([
    supabase.from("drivers").select("*", { count: "exact", head: true }),
    supabase.from("shipments").select("*", { count: "exact", head: true }),
    supabase.from("suppliers").select("*", { count: "exact", head: true }),
    supabase.from("invoices").select("*", { count: "exact", head: true }),
    supabase.from("drivers").select("id").eq("status", "active"),
    supabase.from("shipments").select("id").eq("status", "in-transit"),
  ])

  const stats = [
    {
      title: "Active Drivers",
      value: activeDrivers?.length.toString() || "0",
      change: `${driversCount || 0} total`,
      icon: Truck,
      trend: "up",
    },
    {
      title: "In Transit",
      value: inTransitShipments?.length.toString() || "0",
      change: `${shipmentsCount || 0} total shipments`,
      icon: Package,
      trend: "neutral",
    },
    {
      title: "Active Suppliers",
      value: suppliersCount?.toString() || "0",
      change: "All suppliers",
      icon: Factory,
      trend: "up",
    },
    {
      title: "Total Invoices",
      value: invoicesCount?.toString() || "0",
      change: "All time",
      icon: Receipt,
      trend: "neutral",
    },
  ]

  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1 overflow-auto">
        <PageHeader title="Dashboard" description="Overview of your logistics operations" />

        <div className="p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <Card key={stat.title}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Quick Actions */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Recent Activity
                </CardTitle>
                <CardDescription>Latest updates from your logistics network</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { text: "System connected to Supabase", time: "Just now" },
                    { text: "Database initialized successfully", time: "Just now" },
                    { text: "Sample data loaded", time: "Just now" },
                    { text: "Ready for operations", time: "Just now" },
                  ].map((activity, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                      <div className="flex-1">
                        <p className="text-foreground">{activity.text}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  Alerts & Issues
                </CardTitle>
                <CardDescription>Items requiring your attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">No alerts at this time. System is running smoothly.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </SidebarProvider>
  )
}
