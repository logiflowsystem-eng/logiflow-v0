export interface Driver {
  id: string
  name: string
  email: string
  phone: string
  licenseNumber: string
  licenseExpiry: string
  status: "active" | "on-leave" | "inactive"
  vehicleType: string
  rating: number
  completedDeliveries: number
  currentLocation?: string
  availability: "available" | "on-delivery" | "off-duty"
}

export interface Shipment {
  id: string
  trackingNumber: string
  origin: string
  destination: string
  status: "pending" | "in-transit" | "delivered" | "delayed" | "cancelled"
  driverId?: string
  estimatedDelivery: string
  actualDelivery?: string
  weight: number
  priority: "low" | "medium" | "high"
  customerName: string
  customerContact: string
}

export interface Supplier {
  id: string
  name: string
  contactPerson: string
  email: string
  phone: string
  address: string
  category: string
  rating: number
  status: "active" | "pending" | "suspended"
  totalOrders: number
  lastOrderDate: string
}

export interface Invoice {
  id: string
  invoiceNumber: string
  shipmentId: string
  supplierId?: string
  amount: number
  status: "paid" | "pending" | "overdue" | "cancelled"
  issueDate: string
  dueDate: string
  paidDate?: string
  description: string
}

// Mock Data
export const mockDrivers: Driver[] = [
  {
    id: "1",
    name: "John Smith",
    email: "john.smith@logiflow.com",
    phone: "+1 (555) 123-4567",
    licenseNumber: "DL123456",
    licenseExpiry: "2025-12-31",
    status: "active",
    vehicleType: "Box Truck",
    rating: 4.8,
    completedDeliveries: 1234,
    currentLocation: "New York, NY",
    availability: "on-delivery",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah.j@logiflow.com",
    phone: "+1 (555) 234-5678",
    licenseNumber: "DL234567",
    licenseExpiry: "2026-03-15",
    status: "active",
    vehicleType: "Van",
    rating: 4.9,
    completedDeliveries: 987,
    currentLocation: "Los Angeles, CA",
    availability: "available",
  },
  {
    id: "3",
    name: "Michael Brown",
    email: "m.brown@logiflow.com",
    phone: "+1 (555) 345-6789",
    licenseNumber: "DL345678",
    licenseExpiry: "2025-06-20",
    status: "active",
    vehicleType: "Semi-Truck",
    rating: 4.7,
    completedDeliveries: 2100,
    currentLocation: "Chicago, IL",
    availability: "off-duty",
  },
  {
    id: "4",
    name: "Emily Davis",
    email: "emily.d@logiflow.com",
    phone: "+1 (555) 456-7890",
    licenseNumber: "DL456789",
    licenseExpiry: "2024-12-15",
    status: "active",
    vehicleType: "Box Truck",
    rating: 4.6,
    completedDeliveries: 756,
    currentLocation: "Houston, TX",
    availability: "on-delivery",
  },
  {
    id: "5",
    name: "David Wilson",
    email: "d.wilson@logiflow.com",
    phone: "+1 (555) 567-8901",
    licenseNumber: "DL567890",
    licenseExpiry: "2026-08-10",
    status: "on-leave",
    vehicleType: "Van",
    rating: 4.5,
    completedDeliveries: 543,
    availability: "off-duty",
  },
]

export const mockShipments: Shipment[] = [
  {
    id: "1",
    trackingNumber: "TRK-2024-001",
    origin: "New York, NY",
    destination: "Boston, MA",
    status: "in-transit",
    driverId: "1",
    estimatedDelivery: "2024-12-12",
    weight: 500,
    priority: "high",
    customerName: "Acme Corp",
    customerContact: "+1 (555) 111-2222",
  },
  {
    id: "2",
    trackingNumber: "TRK-2024-002",
    origin: "Los Angeles, CA",
    destination: "San Francisco, CA",
    status: "delivered",
    driverId: "2",
    estimatedDelivery: "2024-12-10",
    actualDelivery: "2024-12-10",
    weight: 300,
    priority: "medium",
    customerName: "Tech Solutions Inc",
    customerContact: "+1 (555) 222-3333",
  },
  {
    id: "3",
    trackingNumber: "TRK-2024-003",
    origin: "Chicago, IL",
    destination: "Detroit, MI",
    status: "pending",
    weight: 750,
    priority: "low",
    customerName: "Manufacturing Co",
    customerContact: "+1 (555) 333-4444",
    estimatedDelivery: "2024-12-15",
  },
  {
    id: "4",
    trackingNumber: "TRK-2024-004",
    origin: "Houston, TX",
    destination: "Dallas, TX",
    status: "delayed",
    driverId: "4",
    estimatedDelivery: "2024-12-11",
    weight: 400,
    priority: "high",
    customerName: "Retail Group",
    customerContact: "+1 (555) 444-5555",
  },
]

export const mockSuppliers: Supplier[] = [
  {
    id: "1",
    name: "Global Logistics Co",
    contactPerson: "Robert Chen",
    email: "robert@globallogistics.com",
    phone: "+1 (555) 100-0001",
    address: "123 Supply St, New York, NY 10001",
    category: "Transportation",
    rating: 4.8,
    status: "active",
    totalOrders: 456,
    lastOrderDate: "2024-12-08",
  },
  {
    id: "2",
    name: "Pacific Shipping Inc",
    contactPerson: "Lisa Wang",
    email: "lisa@pacificship.com",
    phone: "+1 (555) 200-0002",
    address: "456 Ocean Ave, Los Angeles, CA 90001",
    category: "Maritime",
    rating: 4.6,
    status: "active",
    totalOrders: 234,
    lastOrderDate: "2024-12-09",
  },
  {
    id: "3",
    name: "Central Warehousing",
    contactPerson: "James Miller",
    email: "james@centralware.com",
    phone: "+1 (555) 300-0003",
    address: "789 Storage Rd, Chicago, IL 60601",
    category: "Storage",
    rating: 4.7,
    status: "active",
    totalOrders: 567,
    lastOrderDate: "2024-12-10",
  },
]

export const mockInvoices: Invoice[] = [
  {
    id: "1",
    invoiceNumber: "INV-2024-001",
    shipmentId: "1",
    amount: 1250.0,
    status: "pending",
    issueDate: "2024-12-01",
    dueDate: "2024-12-15",
    description: "Shipment delivery fee - TRK-2024-001",
  },
  {
    id: "2",
    invoiceNumber: "INV-2024-002",
    shipmentId: "2",
    supplierId: "1",
    amount: 850.0,
    status: "paid",
    issueDate: "2024-11-25",
    dueDate: "2024-12-10",
    paidDate: "2024-12-09",
    description: "Shipment delivery fee - TRK-2024-002",
  },
  {
    id: "3",
    invoiceNumber: "INV-2024-003",
    shipmentId: "4",
    amount: 2100.0,
    status: "overdue",
    issueDate: "2024-11-20",
    dueDate: "2024-12-05",
    description: "Express shipment - TRK-2024-004",
  },
]
