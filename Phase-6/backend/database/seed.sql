
USE `shop_floor_db`;

-- =====================================================
-- RESET EXISTING DATA
-- Delete child records before parent records (FK rules)
-- =====================================================

DELETE FROM work_orders;
DELETE FROM machine_operator;
DELETE FROM machine_details;
DELETE FROM operators;
DELETE FROM machines;


-- =====================================================
-- 1. MACHINES (20 ROWS)
-- =====================================================

INSERT INTO machines
(id, code, name, location, deleted_at)
VALUES
(1, 'MCH-001', 'CNC Milling Machine', 'Factory Floor A', NULL),
(2, 'MCH-002', 'Hydraulic Press', 'Factory Floor B', NULL),
(3, 'MCH-003', 'Industrial Lathe', NULL, NULL),
(4, 'MCH-004', 'Drilling Machine', 'Factory Floor A', NULL),
(5, 'MCH-005', 'Conveyor System', NULL, NULL),
(6, 'MCH-006', 'Laser Cutting Machine', 'Factory Floor C', NULL),
(7, 'MCH-007', 'Welding Machine', 'Factory Floor B', NULL),
(8, 'MCH-008', 'Grinding Machine', 'Factory Floor A', NULL),
(9, 'MCH-009', 'Injection Molding Machine', NULL, NULL),
(10, 'MCH-010', 'Packaging Machine', 'Packaging Unit', NULL),
(11, 'MCH-011', 'Industrial Mixer', 'Factory Floor C', NULL),
(12, 'MCH-012', 'Power Generator', NULL, NULL),
(13, 'MCH-013', 'Air Compressor', 'Utility Room', NULL),
(14, 'MCH-014', 'Rolling Machine', 'Factory Floor B', NULL),
(15, 'MCH-015', 'Textile Loom', 'Textile Unit', NULL),
(16, 'MCH-016', 'Heat Treatment Furnace', NULL, NULL),
(17, 'MCH-017', 'Water Cutting Machine', 'Factory Floor C', NULL),
(18, 'MCH-018', 'Industrial Robot', 'Assembly Unit', NULL),
(19, 'MCH-019', 'Plastic Extruder', 'Factory Floor A', NULL),
(20, 'MCH-020', 'Old Cutting Machine', 'Warehouse', '2026-12-01 10:00:00');


-- =====================================================
-- 2. OPERATORS (20 ROWS)
-- =====================================================

INSERT INTO operators
(id, name, employee_no, deleted_at)
VALUES
(1, 'Karim Ahmed', 'EMP-001', NULL),
(2, 'Rahim Uddin', 'EMP-002', NULL),
(3, 'Nadia Islam', 'EMP-003', NULL),
(4, 'Hasan Mahmud', 'EMP-004', NULL),
(5, 'Sakib Hossain', 'EMP-005', NULL),
(6, 'Tanvir Rahman', 'EMP-006', NULL),
(7, 'Imran Kabir', 'EMP-007', NULL),
(8, 'Farhan Ahmed', 'EMP-008', NULL),
(9, 'Jamal Uddin', 'EMP-009', NULL),
(10, 'Rafiq Islam', 'EMP-010', NULL),
(11, 'Sabbir Hasan', 'EMP-011', NULL),
(12, 'Mehedi Hassan', 'EMP-012', NULL),
(13, 'Arif Hossain', 'EMP-013', NULL),
(14, 'Mizanur Rahman', 'EMP-014', NULL),
(15, 'Shakil Ahmed', 'EMP-015', NULL),
(16, 'Anik Chowdhury', 'EMP-016', NULL),
(17, 'Rashed Karim', 'EMP-017', NULL),
(18, 'Fahim Mahmud', 'EMP-018', NULL),
(19, 'Tariqul Islam', 'EMP-019', NULL),
(20, 'Bashir Ahmed', 'EMP-020', '2026-12-05 10:00:00');


-- =====================================================
-- 3. MACHINE DETAILS (20 ROWS)
-- One-to-one relationship with machines
-- =====================================================

INSERT INTO machine_details
(id, machine_id, manufacturer, serial_no)
VALUES
(1, 1, 'Siemens', 'SN-001'),
(2, 2, 'Bosch', NULL),
(3, 3, NULL, 'SN-003'),
(4, 4, 'Makita', 'SN-004'),
(5, 5, 'ABB', 'SN-005'),
(6, 6, 'Trumpf', 'SN-006'),
(7, 7, 'Lincoln Electric', NULL),
(8, 8, 'DeWalt', 'SN-008'),
(9, 9, NULL, NULL),
(10, 10, 'Krones', 'SN-010'),
(11, 11, 'GEA', 'SN-011'),
(12, 12, 'Cummins', NULL),
(13, 13, 'Atlas Copco', 'SN-013'),
(14, 14, 'SMS Group', 'SN-014'),
(15, 15, 'Toyota', 'SN-015'),
(16, 16, NULL, 'SN-016'),
(17, 17, 'Flow', 'SN-017'),
(18, 18, 'ABB Robotics', NULL),
(19, 19, 'Battenfeld', 'SN-019'),
(20, 20, NULL, NULL);


-- =====================================================
-- 4. MACHINE OPERATORS (25 ROWS)
-- Many-to-many relationship
-- =====================================================

INSERT INTO machine_operator
(machine_id, operator_id, certified_at, revoked_at)
VALUES
(1, 1, '2025-01-10', NULL),
(1, 2, '2025-02-15', '2026-06-01'),
(1, 3, '2025-03-10', NULL),
(2, 2, '2025-03-20', NULL),
(2, 4, '2025-04-12', NULL),
(3, 3, '2025-05-05', NULL),
(3, 5, '2025-06-15', NULL),
(4, 4, '2025-07-18', '2026-08-10'),
(4, 6, '2025-08-20', NULL),
(5, 5, '2025-09-10', NULL),
(5, 7, '2025-10-12', NULL),
(6, 6, '2025-11-15', NULL),
(6, 8, '2025-12-01', NULL),
(7, 7, '2025-12-10', NULL),
(7, 9, '2026-01-05', NULL),
(8, 8, '2026-01-10', NULL),
(9, 9, '2026-01-15', NULL),
(10, 10, '2026-02-01', NULL),
(11, 11, '2026-02-10', NULL),
(12, 12, '2026-02-15', NULL),
(13, 13, '2026-03-01', NULL),
(14, 14, '2026-03-05', NULL),
(15, 15, '2026-03-10', NULL),
(16, 16, '2026-03-15', NULL),
(20, 20, '2026-04-01', '2026-05-01');


-- =====================================================
-- 5. WORK ORDERS (25 ROWS)
-- Different statuses, quantities, dates and soft deletes
-- =====================================================

INSERT INTO work_orders
(id, machine_id, title, quantity, status, due_date, deleted_at)
VALUES
(1, 1, 'Produce Metal Components', 500, 'pending', '2026-12-25', NULL),
(2, 1, 'Repair Milling Head', 1, 'in_progress', '2026-12-23', NULL),
(3, 1, 'Replace Cooling System', 1, 'completed', '2026-11-30', NULL),
(4, 2, 'Press Steel Sheets', 200, 'pending', NULL, NULL),
(5, 2, 'Hydraulic System Repair', 2, 'in_progress', '2026-12-28', NULL),
(6, 3, 'Lathe Shaft Production', 100, 'in_progress', '2026-12-28', NULL),
(7, 3, 'Replace Lathe Motor', 1, 'completed', '2026-11-15', NULL),
(8, 4, 'Drill Maintenance', 1, 'cancelled', NULL, NULL),
(9, 4, 'Drill Metal Plates', 300, 'pending', '2026-12-30', NULL),
(10, 5, 'Conveyor Belt Inspection', 1, 'completed', '2026-12-10', NULL),
(11, 5, 'Replace Conveyor Belt', 2, 'pending', '2027-01-05', NULL),
(12, 6, 'Laser Cut Steel', 1000, 'in_progress', '2026-12-27', NULL),
(13, 7, 'Weld Structural Frames', 50, 'pending', NULL, NULL),
(14, 8, 'Grinding Surface Finish', 150, 'completed', '2026-11-20', NULL),
(15, 9, 'Mold Plastic Components', 800, 'pending', '2027-01-10', NULL),
(16, 10, 'Packaging Product Batch A', 1000, 'in_progress', '2026-12-29', NULL),
(17, 11, 'Mix Chemical Materials', 100, 'pending', NULL, NULL),
(18, 12, 'Generator Maintenance', 1, 'cancelled', '2026-10-15', NULL),
(19, 13, 'Compressor Inspection', 1, 'completed', '2026-12-05', NULL),
(20, 14, 'Roll Steel Sheets', 400, 'in_progress', '2027-01-15', NULL),
(21, 15, 'Textile Production Batch B', 2000, 'pending', '2027-01-20', NULL),
(22, 16, 'Furnace Temperature Repair', 1, 'completed', '2026-11-25', NULL),
(23, 17, 'Water Cutting Production', 250, 'pending', NULL, NULL),
(24, 18, 'Robot Arm Calibration', 1, 'cancelled', '2026-12-01', NULL),
(25, 20, 'Old Machine Final Inspection', 1, 'cancelled', NULL, '2026-10-20 12:00:00');
