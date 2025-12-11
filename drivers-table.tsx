"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Search, Eye, Edit, Trash2, Star } from "lucide-react"
import type { Driver } from "@/lib/types"

interface DriversTableProps {
  initialDrivers: Driver[]
}

export function DriversTable({ initialDrivers }: DriversTableProps) {
  const [drivers] = useState<Driver[]>(initialDrivers)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)

  const filteredDrivers = drivers.filter(
    (driver) =>
      driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.license_number.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getStatusColor = (status: Driver["status"]) => {
    switch (status) {
      case "active":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "on-leave":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "inactive":
        return "bg-red-500/10 text-red-500 border-red-500/20"
    }
  }

  const getAvailabilityColor = (availability: Driver["availability"]) => {
    switch (availability) {
      case "available":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "on-trip":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "off-duty":
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const handleViewDriver = (driver: Driver) => {
    setSelectedDriver(driver)
    setIsViewDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search drivers by name, email, or license..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Drivers Table */}
      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Driver</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>License</TableHead>
              <TableHead>Vehicle</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Availability</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredDrivers.map((driver) => (
              <TableRow key={driver.id}>
                <TableCell>
                  <div>
                    <p className="font-medium">{driver.name}</p>
                    <p className="text-xs text-muted-foreground">{driver.total_deliveries} deliveries</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="text-sm">{driver.email}</p>
                    <p className="text-xs text-muted-foreground">{driver.phone}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="text-sm font-mono">{driver.license_number}</p>
                    <p className="text-xs text-muted-foreground">
                      Exp: {new Date(driver.license_expiry).toLocaleDateString()}
                    </p>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="text-sm">{driver.vehicle_type}</p>
                    <p className="text-xs text-muted-foreground">{driver.vehicle_plate}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={getStatusColor(driver.status)}>
                    {driver.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={getAvailabilityColor(driver.availability)}>
                    {driver.availability}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    <span className="font-medium">{Number(driver.rating).toFixed(2)}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" onClick={() => handleViewDriver(driver)}>
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* View Driver Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Driver Details</DialogTitle>
            <DialogDescription>Complete information about the driver</DialogDescription>
          </DialogHeader>
          {selectedDriver && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-3">Personal Information</h3>
                  <dl className="space-y-2">
                    <div>
                      <dt className="text-sm font-medium">Name</dt>
                      <dd className="text-sm text-muted-foreground">{selectedDriver.name}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium">Email</dt>
                      <dd className="text-sm text-muted-foreground">{selectedDriver.email}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium">Phone</dt>
                      <dd className="text-sm text-muted-foreground">{selectedDriver.phone}</dd>
                    </div>
                  </dl>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-3">License & Vehicle</h3>
                  <dl className="space-y-2">
                    <div>
                      <dt className="text-sm font-medium">License Number</dt>
                      <dd className="text-sm text-muted-foreground font-mono">{selectedDriver.license_number}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium">License Expiry</dt>
                      <dd className="text-sm text-muted-foreground">
                        {new Date(selectedDriver.license_expiry).toLocaleDateString()}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium">Vehicle Type</dt>
                      <dd className="text-sm text-muted-foreground">{selectedDriver.vehicle_type}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium">Vehicle Plate</dt>
                      <dd className="text-sm text-muted-foreground">{selectedDriver.vehicle_plate}</dd>
                    </div>
                  </dl>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-3">Performance</h3>
                  <dl className="space-y-2">
                    <div>
                      <dt className="text-sm font-medium">Rating</dt>
                      <dd className="text-sm text-muted-foreground flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                        {Number(selectedDriver.rating).toFixed(2)} / 5.0
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium">Total Deliveries</dt>
                      <dd className="text-sm text-muted-foreground">{selectedDriver.total_deliveries}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium">On-Time Rate</dt>
                      <dd className="text-sm text-muted-foreground">
                        {Number(selectedDriver.on_time_percentage).toFixed(1)}%
                      </dd>
                    </div>
                  </dl>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-3">Status</h3>
                  <dl className="space-y-2">
                    <div>
                      <dt className="text-sm font-medium">Employment Status</dt>
                      <dd>
                        <Badge variant="outline" className={getStatusColor(selectedDriver.status)}>
                          {selectedDriver.status}
                        </Badge>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium">Availability</dt>
                      <dd>
                        <Badge variant="outline" className={getAvailabilityColor(selectedDriver.availability)}>
                          {selectedDriver.availability}
                        </Badge>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              Close
            </Button>
            <Button>Edit Driver</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
