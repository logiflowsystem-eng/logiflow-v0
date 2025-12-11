export interface Driver {
  id: string
  name: string
  email: string
  phone: string
  license_number: string
  license_expiry: string
  vehicle_type: string
  vehicle_plate: string
  status: "active" | "inactive" | "on-leave"
  availability: "available" | "on-trip" | "off-duty"
  rating: number
  total_deliveries: number
  on_time_percentage: number
  created_at: string
  updated_at: string
}

export interface Shipment {
  id: string
  tracking_number: string
  origin: string
  destination: string
  customer_name: string
  customer_phone: string
  driver_id: string | null
  status: "pending" | "in-transit" | "delivered" | "cancelled"
  priority: "low" | "medium" | "high" | "urgent"
  weight: number | null
  dimensions: string | null
  estimated_delivery: string | null
  actual_delivery: string | null
  created_at: string
  updated_at: string
  driver?: Driver
}

export interface Supplier {
  id: string
  name: string
  email: string
  phone: string
  address: string
  category: string
  rating: number
  total_orders: number
  on_time_delivery: number
  quality_score: number
  created_at: string
  updated_at: string
}

export interface Invoice {
  id: string
  invoice_number: string
  customer_name: string
  customer_email: string
  amount: number
  status: "paid" | "pending" | "overdue" | "cancelled"
  issue_date: string
  due_date: string
  payment_date: string | null
  created_at: string
  updated_at: string
}

export interface ShipmentEvent {
  id: string
  shipment_id: string
  event_type: string
  location: string | null
  description: string
  created_at: string
}
