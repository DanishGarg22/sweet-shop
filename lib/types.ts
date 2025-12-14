export interface Category {
  id: string
  name: string
  description: string | null
  created_at: string
}

export interface Sweet {
  id: string
  name: string
  description: string | null
  price: number
  stock_quantity: number
  category_id: string | null
  image_url: string | null
  is_available: boolean
  created_at: string
  updated_at: string
  category?: Category
}

export interface Purchase {
  id: string
  user_id: string
  sweet_id: string
  quantity: number
  total_price: number
  purchased_at: string
  sweet?: Sweet
}

export interface Profile {
  id: string
  full_name: string | null
  role: "user" | "admin"
  created_at: string
  updated_at: string
}
