-- Insert sample drivers
INSERT INTO drivers (name, email, phone, license_number, license_expiry, vehicle_type, vehicle_plate, status, availability, rating, total_deliveries, on_time_percentage) VALUES
('John Smith', 'john.smith@logiflow.com', '+1-555-0101', 'DL123456', '2026-12-31', 'Van', 'ABC-1234', 'active', 'available', 4.85, 342, 94.50),
('Sarah Johnson', 'sarah.j@logiflow.com', '+1-555-0102', 'DL789012', '2025-08-15', 'Truck', 'XYZ-5678', 'active', 'on-trip', 4.92, 567, 97.20),
('Mike Chen', 'mike.chen@logiflow.com', '+1-555-0103', 'DL345678', '2027-03-20', 'Van', 'DEF-9012', 'active', 'available', 4.78, 289, 92.30),
('Emily Davis', 'emily.d@logiflow.com', '+1-555-0104', 'DL901234', '2026-06-10', 'Motorcycle', 'GHI-3456', 'active', 'off-duty', 4.95, 445, 98.10),
('Robert Wilson', 'robert.w@logiflow.com', '+1-555-0105', 'DL567890', '2025-11-25', 'Truck', 'JKL-7890', 'on-leave', 'off-duty', 4.67, 198, 89.40);

-- Insert sample suppliers
INSERT INTO suppliers (name, email, phone, address, category, rating, total_orders, on_time_delivery, quality_score) VALUES
('Global Parts Inc', 'contact@globalparts.com', '+1-800-555-0201', '123 Industrial Pkwy, Detroit, MI', 'Auto Parts', 4.75, 1250, 94.50, 92.30),
('TechSupply Co', 'sales@techsupply.com', '+1-800-555-0202', '456 Tech Center, San Jose, CA', 'Electronics', 4.90, 890, 97.20, 95.80),
('Fresh Produce Ltd', 'orders@freshproduce.com', '+1-800-555-0203', '789 Farm Rd, Fresno, CA', 'Food & Beverage', 4.65, 2340, 89.10, 88.50),
('BuildMart Supplies', 'info@buildmart.com', '+1-800-555-0204', '321 Construction Ave, Houston, TX', 'Construction', 4.80, 670, 93.80, 91.20),
('MedEquip Solutions', 'contact@medequip.com', '+1-800-555-0205', '654 Medical Plaza, Boston, MA', 'Medical', 4.95, 450, 98.70, 97.50);

-- Insert sample shipments
INSERT INTO shipments (tracking_number, origin, destination, customer_name, customer_phone, driver_id, status, priority, weight, dimensions, estimated_delivery, created_at) 
SELECT 
  'TRK-' || LPAD((ROW_NUMBER() OVER())::TEXT, 6, '0'),
  origin,
  destination,
  customer_name,
  customer_phone,
  driver_id,
  status,
  priority,
  weight,
  dimensions,
  estimated_delivery,
  created_at
FROM (VALUES
  ('New York, NY', 'Boston, MA', 'Acme Corp', '+1-555-1001', (SELECT id FROM drivers WHERE name = 'Sarah Johnson'), 'in-transit', 'high', 150.50, '48x40x36 in', NOW() + INTERVAL '2 days', NOW() - INTERVAL '1 day'),
  ('Los Angeles, CA', 'San Francisco, CA', 'TechStart Inc', '+1-555-1002', (SELECT id FROM drivers WHERE name = 'John Smith'), 'pending', 'medium', 75.25, '24x20x18 in', NOW() + INTERVAL '3 days', NOW()),
  ('Chicago, IL', 'Detroit, MI', 'Auto Solutions', '+1-555-1003', (SELECT id FROM drivers WHERE name = 'Mike Chen'), 'delivered', 'low', 200.00, '60x48x42 in', NOW() - INTERVAL '1 day', NOW() - INTERVAL '5 days'),
  ('Houston, TX', 'Dallas, TX', 'BuildCo', '+1-555-1004', NULL, 'pending', 'urgent', 500.75, '72x60x48 in', NOW() + INTERVAL '1 day', NOW()),
  ('Miami, FL', 'Atlanta, GA', 'Fresh Markets', '+1-555-1005', (SELECT id FROM drivers WHERE name = 'Emily Davis'), 'in-transit', 'high', 125.00, '36x30x24 in', NOW() + INTERVAL '1 day', NOW() - INTERVAL '6 hours')
) AS t(origin, destination, customer_name, customer_phone, driver_id, status, priority, weight, dimensions, estimated_delivery, created_at);

-- Insert sample invoices
INSERT INTO invoices (invoice_number, customer_name, customer_email, amount, status, issue_date, due_date) VALUES
('INV-2024-001', 'Acme Corporation', 'billing@acme.com', 2450.00, 'paid', '2024-01-15', '2024-02-15'),
('INV-2024-002', 'TechStart Inc', 'finance@techstart.com', 1850.50, 'pending', '2024-02-01', '2024-03-01'),
('INV-2024-003', 'BuildCo', 'accounts@buildco.com', 3200.75, 'overdue', '2023-12-20', '2024-01-20'),
('INV-2024-004', 'Fresh Markets', 'pay@freshmarkets.com', 1275.00, 'paid', '2024-01-25', '2024-02-25'),
('INV-2024-005', 'Auto Solutions', 'billing@autosolutions.com', 4100.25, 'pending', '2024-02-05', '2024-03-05');

-- Insert sample shipment events
INSERT INTO shipment_events (shipment_id, event_type, location, description)
SELECT 
  s.id,
  event_type,
  location,
  description
FROM shipments s
CROSS JOIN LATERAL (VALUES
  ('pickup', s.origin, 'Package picked up from origin'),
  ('in_transit', 'En route', 'Package is on the way'),
  ('checkpoint', 'Distribution Center', 'Arrived at distribution center')
) AS events(event_type, location, description)
WHERE s.status IN ('in-transit', 'delivered')
LIMIT 15;
