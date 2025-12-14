import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Navbar } from "@/components/navbar"
import { DashboardContent } from "@/components/dashboard-content"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  // Fetch categories
  const { data: categories } = await supabase.from("categories").select("*").order("name")

  // Fetch sweets with category info
  const { data: sweets } = await supabase
    .from("sweets")
    .select("*, category:categories(*)")
    .eq("is_available", true)
    .order("name")

  // Fetch user's purchase history
  const { data: purchases } = await supabase
    .from("purchases")
    .select("*, sweet:sweets(*)")
    .eq("user_id", user.id)
    .order("purchased_at", { ascending: false })
    .limit(10)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <DashboardContent
        categories={categories || []}
        sweets={sweets || []}
        purchases={purchases || []}
        userId={user.id}
      />
    </div>
  )
}
