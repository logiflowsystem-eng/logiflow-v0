"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Eye, MapPin, Truck, Calendar, Package } from "lucide-react"
import type { Shipment } from "@/lib/types"

interface ShipmentsTableProps {
  initialShipments: (Shipment & { driver?: { name: string } | null })[]
}

export function ShipmentsTable({ initialShipments }: ShipmentsTableProps) {
  const [shipments] = useState(initialShipments)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [selectedShipment, setSelectedShipment] = useState<(Shipment & { driver?: { name: string } | null }) | null>(
    null,
  )
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)

  const filteredShipments = shipments.filter((shipment) => {
    const matchesSearch =
      shipment.tracking_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shipment.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shipment.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shipment.destination.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || shipment.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: Shipment["status"]) => {
    switch (status) {
      case "delivered":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "in-transit":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "cancelled":
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const getPriorityColor = (priority: Shipment["priority"]) => {
    switch (priority) {
      case "urgent":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      case "high":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20"
      case "medium":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "low":
        return "bg-green-500/10 text-green-500 border-green-500/20"
    }
  }

  const handleViewShipment = (shipment: Shipment & { driver?: { name: string } | null }) => {
    setSelectedShipment(shipment)
    setIsViewDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by tracking number, customer, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="in-transit">In Transit</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Shipments Table */}
      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tracking Number</TableHead>
              <TableHead>Route</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Driver</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Delivery Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredShipments.map((shipment) => (
              <TableRow key={shipment.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-muted-foreground" />
                    <span className="font-mono font-medium">{shipment.tracking_number}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-sm">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">From:</span>
                      <span>{shipment.origin}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm">
                      <MapPin className="h-3 w-3 text-primary" />
                      <span className="text-muted-foreground">To:</span>
                      <span>{shipment.destination}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="text-sm font-medium">{shipment.customer_name}</p>
                    <p className="text-xs text-muted-foreground">{shipment.customer_phone}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{shipment.driver?.name || "Unassigned"}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={getStatusColor(shipment.status)}>
                    {shipment.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={getPriorityColor(shipment.priority)}>
                    {shipment.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">
                      {shipment.estimated_delivery ? new Date(shipment.estimated_delivery).toLocaleDateString() : "TBD"}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" onClick={() => handleViewShipment(shipment)}>
                    <Eye className="h-4 w-4 mr-2" />
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* View Shipment Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Shipment Details</DialogTitle>
            <DialogDescription>Complete information and tracking for this shipment</DialogDescription>
          </DialogHeader>
          {selectedShipment && (
            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="tracking">Tracking</TabsTrigger>
              </TabsList>
              <TabsContent value="details" className="space-y-4">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-3">Shipment Information</h3>
                    <dl className="space-y-2">
                      <div>
                        <dt className="text-sm font-medium">Tracking Number</dt>
                        <dd className="text-sm text-muted-foreground font-mono">{selectedShipment.tracking_number}</dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium">Status</dt>
                        <dd>
                          <Badge variant="outline" className={getStatusColor(selectedShipment.status)}>
                            {selectedShipment.status}
                          </Badge>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium">Priority</dt>
                        <dd>
                          <Badge variant="outline" className={getPriorityColor(selectedShipment.priority)}>
                            {selectedShipment.priority}
                          </Badge>
                        </dd>
                      </div>
                      {selectedShipment.weight && (
                        <div>
                          <dt className="text-sm font-medium">Weight</dt>
                          <dd className="text-sm text-muted-foreground">
                            {Number(selectedShipment.weight).toFixed(2)} lbs
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-3">Route Details</h3>
                    <dl className="space-y-2">
                      <div>
                        <dt className="text-sm font-medium">Origin</dt>
                        <dd className="text-sm text-muted-foreground">{selectedShipment.origin}</dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium">Destination</dt>
                        <dd className="text-sm text-muted-foreground">{selectedShipment.destination}</dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium">Estimated Delivery</dt>
                        <dd className="text-sm text-muted-foreground">
                          {selectedShipment.estimated_delivery
                            ? new Date(selectedShipment.estimated_delivery).toLocaleDateString()
                            : "TBD"}
                        </dd>
                      </div>
                      {selectedShipment.actual_delivery && (
                        <div>
                          <dt className="text-sm font-medium">Actual Delivery</dt>
                          <dd className="text-sm text-muted-foreground">
                            {new Date(selectedShipment.actual_delivery).toLocaleDateString()}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-3">Customer Information</h3>
                    <dl className="space-y-2">
                      <div>
                        <dt className="text-sm font-medium">Customer Name</dt>
                        <dd className="text-sm text-muted-foreground">{selectedShipment.customer_name}</dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium">Contact</dt>
                        <dd className="text-sm text-muted-foreground">{selectedShipment.customer_phone}</dd>
                      </div>
                    </dl>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-3">Assignment</h3>
                    <dl className="space-y-2">
                      <div>
                        <dt className="text-sm font-medium">Assigned Driver</dt>
                        <dd className="text-sm text-muted-foreground">
                          {selectedShipment.driver?.name || "Unassigned"}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="tracking" className="space-y-4">
                <div className="rounded-lg border border-border p-4">
                  <h3 className="text-sm font-medium mb-4">Shipment Timeline</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div className="h-3 w-3 rounded-full bg-primary ring-4 ring-card" />
                        <div className="w-0.5 h-12 bg-primary" />
                      </div>
                      <div className="flex-1 pb-4">
                        <p className="font-medium">Shipment Created</p>
                        <p className="text-sm text-muted-foreground">{selectedShipment.origin}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(selectedShipment.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    {selectedShipment.status !== "pending" && (
                      <div className="flex items-start gap-4">
                        <div className="flex flex-col items-center">
                          <div className="h-3 w-3 rounded-full bg-primary ring-4 ring-card" />
                          {selectedShipment.status !== "delivered" && <div className="w-0.5 h-12 bg-muted" />}
                        </div>
                        <div className="flex-1 pb-4">
                          <p className="font-medium">In Transit</p>
                          <p className="text-sm text-muted-foreground">En route to destination</p>
                        </div>
                      </div>
                    )}
                    {selectedShipment.status === "delivered" && selectedShipment.actual_delivery && (
                      <div className="flex items-start gap-4">
                        <div className="flex flex-col items-center">
                          <div className="h-3 w-3 rounded-full bg-green-500 ring-4 ring-card" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-green-500">Delivered</p>
                          <p className="text-sm text-muted-foreground">{selectedShipment.destination}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {new Date(selectedShipment.actual_delivery).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
