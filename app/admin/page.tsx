import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Navbar } from "@/components/navbar"
import { AdminContent } from "@/components/admin-content"

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  // Check if user is admin
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single()

  if (profile?.role !== "admin") {
    redirect("/dashboard")
  }

  // Fetch all data for admin
  const { data: categories } = await supabase.from("categories").select("*").order("name")

  const { data: sweets } = await supabase.from("sweets").select("*, category:categories(*)").order("name")

  const { data: purchases } = await supabase
    .from("purchases")
    .select("*, sweet:sweets(*)")
    .order("purchased_at", { ascending: false })
    .limit(50)

  // Get stats
  const { count: totalSweets } = await supabase.from("sweets").select("*", { count: "exact", head: true })

  const { count: totalPurchases } = await supabase.from("purchases").select("*", { count: "exact", head: true })

  const lowStockSweets = sweets?.filter((s) => s.stock_quantity <= 10) || []

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <AdminContent
        categories={categories || []}
        sweets={sweets || []}
        purchases={purchases || []}
        stats={{
          totalSweets: totalSweets || 0,
          totalPurchases: totalPurchases || 0,
          lowStockCount: lowStockSweets.length,
        }}
      />
    </div>
  )
}
