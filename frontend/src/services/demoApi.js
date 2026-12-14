// Standalone In-Memory Demo API for RevRoute AI (Activated when VITE_DEMO_MODE=true)

const DEMO_USERS = [
  {
    id: 1,
    name: 'Fleet Manager',
    email: 'manager@revroute.ai',
    role: 'Fleet Manager',
    assigned_vehicle_id: null,
    phone_number: null,
    license_number: null,
  },
  {
    id: 2,
    name: 'Ramesh Kumar',
    email: 'driver1@revroute.ai',
    role: 'Driver',
    assigned_vehicle_id: 'TRK-101',
    phone_number: '+91 98765 11111',
    license_number: 'DL-TN01-20210001',
  },
  {
    id: 3,
    name: 'Suresh Patel',
    email: 'driver2@revroute.ai',
    role: 'Driver',
    assigned_vehicle_id: 'TRK-102',
    phone_number: '+91 98765 22222',
    license_number: 'DL-TN02-20210002',
  },
];

// Mutable in-memory demo store seeded to match RevRoute AI backend domain schemas
const store = {
  customers: [
    { customer_id: 'CUST-101', customer_name: 'ABC Manufacturing Pvt Ltd', contact: '+91 98765 43210', created_at: '2024-08-01T10:00:00' },
    { customer_id: 'CUST-102', customer_name: 'South India Retail Logistics', contact: '+91 98400 12345', created_at: '2024-08-05T10:00:00' },
    { customer_id: 'CUST-103', customer_name: 'Chennai Industrial Supplies', contact: '+91 94440 67890', created_at: '2024-08-10T10:00:00' },
    { customer_id: 'CUST-104', customer_name: 'Bharat Consumer Distribution', contact: '+91 91760 99887', created_at: '2024-08-15T10:00:00' },
  ],
  contracts: [
    {
      contract_id: 'CNT-2024-001',
      customer_id: 'CUST-101',
      pricing_method: 'PER_KM',
      base_rate: 25.0,
      fuel_surcharge_percentage: 10.0,
      max_weight_limit: 1000.0,
      weight_overcharge_rate: 15.0,
      free_detention_hours: 1.0,
      detention_rate: 1500.0,
      effective_date: '2024-01-01',
      expiry_date: '2025-12-31',
      verification_status: 'VERIFIED',
      document_url: 'uploads/contracts/CNT-2024-001.pdf',
      created_at: '2024-08-01T10:00:00',
    },
    {
      contract_id: 'CNT-2024-002',
      customer_id: 'CUST-102',
      pricing_method: 'PER_KM',
      base_rate: 30.0,
      fuel_surcharge_percentage: 8.0,
      max_weight_limit: 2000.0,
      weight_overcharge_rate: 20.0,
      free_detention_hours: 2.0,
      detention_rate: 1000.0,
      effective_date: '2024-01-15',
      expiry_date: '2025-12-31',
      verification_status: 'VERIFIED',
      document_url: 'uploads/contracts/CNT-2024-002.pdf',
      created_at: '2024-08-06T10:00:00',
    },
    {
      contract_id: 'CNT-2024-003',
      customer_id: 'CUST-103',
      pricing_method: 'FLAT',
      base_rate: 45000.0,
      fuel_surcharge_percentage: 5.0,
      max_weight_limit: 5000.0,
      weight_overcharge_rate: 25.0,
      free_detention_hours: 1.5,
      detention_rate: 1200.0,
      effective_date: '2024-02-01',
      expiry_date: '2025-06-30',
      verification_status: 'VERIFIED',
      document_url: 'uploads/contracts/CNT-2024-003.pdf',
      created_at: '2024-08-10T10:00:00',
    },
  ],
  vehicles: [
    {
      vehicle_id: 'TRK-101',
      vehicle_class: 'Heavy Truck',
      license_plate: 'TN-01-AB-1234',
      expected_mileage_km_l: 4.5,
      fuel_type: 'Diesel',
      expected_fuel_price_per_l: 90.0,
      expected_fuel_consumption_min_l: 70.0,
      expected_fuel_consumption_max_l: 95.0,
      expected_maint_cost_min: 6000.0,
      expected_maint_cost_max: 8000.0,
      expected_maint_interval_km: 10000.0,
      expected_maint_interval_days: 90,
      latitude: 12.9716,
      longitude: 77.5946,
      location_name: 'Bengaluru Highway Hub',
      current_driver_name: 'Ramesh Kumar',
      current_route: 'Chennai → Bengaluru',
      speed_kmh: 52.0,
      status: 'Moving',
      fuel_level_pct: 68.0,
      last_update: '2024-09-16T09:15:00',
      created_at: '2024-08-01T10:00:00',
    },
    {
      vehicle_id: 'TRK-102',
      vehicle_class: 'Heavy Truck',
      license_plate: 'TN-02-CD-5678',
      expected_mileage_km_l: 5.0,
      fuel_type: 'Diesel',
      expected_fuel_price_per_l: 90.0,
      expected_fuel_consumption_min_l: 60.0,
      expected_fuel_consumption_max_l: 85.0,
      expected_maint_cost_min: 6000.0,
      expected_maint_cost_max: 8000.0,
      expected_maint_interval_km: 10000.0,
      expected_maint_interval_days: 90,
      latitude: 17.385,
      longitude: 78.4867,
      location_name: 'Hyderabad Logistics Hub',
      current_driver_name: 'Suresh Patel',
      current_route: 'Coimbatore → Hyderabad',
      speed_kmh: 0.0,
      status: 'Idle',
      fuel_level_pct: 82.0,
      last_update: '2024-09-16T09:00:00',
      created_at: '2024-08-01T10:00:00',
    },
    {
      vehicle_id: 'TRK-103',
      vehicle_class: 'Medium Commercial',
      license_plate: 'KA-01-EF-9012',
      expected_mileage_km_l: 10.0,
      fuel_type: 'Diesel',
      expected_fuel_price_per_l: 90.0,
      expected_fuel_consumption_min_l: 30.0,
      expected_fuel_consumption_max_l: 50.0,
      expected_maint_cost_min: 4000.0,
      expected_maint_cost_max: 6000.0,
      expected_maint_interval_km: 12000.0,
      expected_maint_interval_days: 120,
      latitude: 9.9252,
      longitude: 78.1198,
      location_name: 'Madurai Service Depot',
      current_driver_name: 'Anand Raj',
      current_route: 'Chennai → Madurai',
      speed_kmh: 0.0,
      status: 'Maintenance',
      fuel_level_pct: 45.0,
      last_update: '2024-09-16T08:45:00',
      created_at: '2024-08-01T10:00:00',
    },
  ],
  benchmarks: [
    { benchmark_id: 1, repair_type: 'Brake Pad Replacement', vehicle_class: 'Heavy Truck', benchmark_cost: 6500.0, created_at: '2024-08-01T10:00:00' },
    { benchmark_id: 2, repair_type: 'Oil Change', vehicle_class: 'Heavy Truck', benchmark_cost: 4300.0, created_at: '2024-08-01T10:00:00' },
    { benchmark_id: 3, repair_type: 'Battery Replacement', vehicle_class: 'Heavy Truck', benchmark_cost: 8500.0, created_at: '2024-08-01T10:00:00' },
    { benchmark_id: 4, repair_type: 'Tyre Replacement', vehicle_class: 'Heavy Truck', benchmark_cost: 12000.0, created_at: '2024-08-01T10:00:00' },
    { benchmark_id: 5, repair_type: 'Engine Service', vehicle_class: 'Heavy Truck', benchmark_cost: 15000.0, created_at: '2024-08-01T10:00:00' },
    { benchmark_id: 6, repair_type: 'Clutch Service', vehicle_class: 'Heavy Truck', benchmark_cost: 18000.0, created_at: '2024-08-01T10:00:00' },
  ],
  shipments: [
    {
      shipment_id: 'SHP-1001',
      contract_id: 'CNT-2024-001',
      vehicle_id: 'TRK-101',
      origin: 'Chennai',
      destination: 'Bengaluru',
      distance_km: 1000.0,
      cargo_weight_kg: 1000.0,
      arrival_time: '2024-09-10T08:00:00',
      service_start_time: '2024-09-10T08:30:00',
      departure_time: '2024-09-10T10:00:00',
      status: 'Delivered',
      created_at: '2024-09-10T08:00:00',
    },
    {
      shipment_id: 'SHP-1002',
      contract_id: 'CNT-2024-001',
      vehicle_id: 'TRK-102',
      origin: 'Coimbatore',
      destination: 'Hyderabad',
      distance_km: 600.0,
      cargo_weight_kg: 800.0,
      arrival_time: '2024-09-12T10:00:00',
      service_start_time: '2024-09-12T13:00:00',
      departure_time: '2024-09-12T14:30:00',
      status: 'Delivered',
      created_at: '2024-09-12T10:00:00',
    },
    {
      shipment_id: 'SHP-1003',
      contract_id: 'CNT-2024-002',
      vehicle_id: 'TRK-101',
      origin: 'Chennai',
      destination: 'Madurai',
      distance_km: 400.0,
      cargo_weight_kg: 1500.0,
      arrival_time: '2024-09-14T06:00:00',
      service_start_time: '2024-09-14T06:15:00',
      departure_time: '2024-09-14T07:00:00',
      status: 'Delivered',
      created_at: '2024-09-14T06:00:00',
    },
  ],
  invoices: [
    {
      invoice_id: 'INV-2024-001',
      invoice_number: 'INV-88901',
      shipment_id: 'SHP-1001',
      invoice_date: '2024-09-12',
      billed_freight_amount: 25000.0,
      billed_fuel_surcharge: 2000.0,
      billed_weight_charge: 0.0,
      billed_detention_charge: 0.0,
      total_billed_amount: 27000.0,
      verification_status: 'VERIFIED',
      document_url: '',
      created_at: '2024-09-12T11:00:00',
    },
    {
      invoice_id: 'INV-2024-002',
      invoice_number: 'INV-88902',
      shipment_id: 'SHP-1002',
      invoice_date: '2024-09-14',
      billed_freight_amount: 18000.0,
      billed_fuel_surcharge: 1440.0,
      billed_weight_charge: 0.0,
      billed_detention_charge: 0.0,
      total_billed_amount: 19440.0,
      verification_status: 'VERIFIED',
      document_url: '',
      created_at: '2024-09-14T11:00:00',
    },
  ],
  maintenanceLogs: [
    {
      repair_id: 'REP-3001',
      vehicle_id: 'TRK-101',
      driver_id: 2,
      service_center: 'Apex Truck Care Chennai',
      service_date: '2024-09-01',
      repair_type: 'Brake Pad Replacement',
      problem_description: 'Front brake assembly inspection & pad replacement.',
      parts_cost: 7500.0,
      labor_cost: 2500.0,
      benchmark_cost: 6500.0,
      total_repair_cost: 10000.0,
      odometer_reading: 44800.0,
      invoice_number: 'MNT-4401',
      receipt_url: '',
      notes: 'Driver uploaded workshop bill',
      ocr_status: 'DRIVER_CONFIRMED',
      manager_review_status: 'PENDING_REVIEW',
      created_at: '2024-09-01T15:00:00',
    },
    {
      repair_id: 'REP-3002',
      vehicle_id: 'TRK-101',
      driver_id: 2,
      service_center: 'Apex Truck Care Chennai',
      service_date: '2024-09-07',
      repair_type: 'Brake Pad Replacement',
      problem_description: 'Repeat brake noise check within 7 days.',
      parts_cost: 7000.0,
      labor_cost: 2000.0,
      benchmark_cost: 6500.0,
      total_repair_cost: 9000.0,
      odometer_reading: 45050.0,
      invoice_number: 'MNT-4409',
      receipt_url: '',
      notes: 'Repeated service within 30-day window',
      ocr_status: 'DRIVER_CONFIRMED',
      manager_review_status: 'PENDING_REVIEW',
      created_at: '2024-09-07T16:00:00',
    },
  ],
  fuelLogs: [
    {
      fuel_log_id: 'FL-5001',
      vehicle_id: 'TRK-101',
      driver_id: 2,
      shipment_id: 'SHP-1003',
      fuel_date: '2024-09-14',
      liters_filled: 80.0,
      price_per_liter: 90.0,
      total_cost: 7200.0,
      fuel_station: 'HP Petrol Pump Chennai',
      odometer_reading: 45200.0,
      opening_fuel: 20.0,
      closing_fuel: 30.0,
      gps_latitude: 13.0827,
      gps_longitude: 80.2707,
      receipt_url: '',
      notes: 'Highway refill before Madurai dispatch',
      ocr_status: 'DRIVER_CONFIRMED',
      manager_review_status: 'PENDING_REVIEW',
      created_at: '2024-09-14T12:00:00',
    },
  ],
  tollRecords: [
    {
      id: 1,
      toll_id: 'TOL-201',
      vehicle_id: 'TRK-101',
      shipment_id: 'SHP-1001',
      route: 'Chennai → Bengaluru',
      toll_gate: 'Krishnagiri Plaza',
      date: '2024-09-10',
      expected_amount: 1400.0,
      actual_amount: 1450.0,
      variance: 50.0,
      status: 'Review',
      notes: 'Unscheduled axle surcharge applied at gate',
      created_at: '2024-09-10T11:30:00',
    },
    {
      id: 2,
      toll_id: 'TOL-202',
      vehicle_id: 'TRK-102',
      shipment_id: 'SHP-1002',
      route: 'Coimbatore → Hyderabad',
      toll_gate: 'Kurnool Plaza',
      date: '2024-09-12',
      expected_amount: 1800.0,
      actual_amount: 1800.0,
      variance: 0.0,
      status: 'Verified',
      notes: 'FASTag auto-deduction matched route baseline',
      created_at: '2024-09-12T15:00:00',
    },
    {
      id: 3,
      toll_id: 'TOL-203',
      vehicle_id: 'TRK-101',
      shipment_id: 'SHP-1003',
      route: 'Chennai → Madurai',
      toll_gate: 'Tindivanam Toll Plaza',
      date: '2024-09-14',
      expected_amount: 650.0,
      actual_amount: 800.0,
      variance: 150.0,
      status: 'Flagged',
      notes: 'Double deduction recorded within 10 minutes',
      created_at: '2024-09-14T09:45:00',
    },
    {
      id: 4,
      toll_id: 'TOL-204',
      vehicle_id: 'TRK-103',
      shipment_id: null,
      route: 'Chennai → Salem',
      toll_gate: 'Attur Plaza',
      date: '2024-09-15',
      expected_amount: 900.0,
      actual_amount: 900.0,
      variance: 0.0,
      status: 'Verified',
      notes: 'FASTag scan verified',
      created_at: '2024-09-15T10:15:00',
    },
    {
      id: 5,
      toll_id: 'TOL-205',
      vehicle_id: 'TRK-102',
      shipment_id: null,
      route: 'Bengaluru → Hyderabad',
      toll_gate: 'Anantapur Plaza',
      date: '2024-09-16',
      expected_amount: 1200.0,
      actual_amount: 1320.0,
      variance: 120.0,
      status: 'Review',
      notes: 'Peak hour congestion tariff variance',
      created_at: '2024-09-16T08:20:00',
    },
  ],
  auditResults: [
    {
      audit_id: 'AUD-B-001',
      audit_type: 'BILLING',
      reference_id: 'SHP-1001',
      expected_value: 27500.0,
      actual_value: 27000.0,
      variance: 500.0,
      potential_financial_impact: 500.0,
      explanation: 'Expected Billing: ₹27,500.00 (Base Freight: ₹25,000.00, Fuel Surcharge: ₹2,500.00). Actual Billed Amount: ₹27,000.00. Potential Revenue Leakage of ₹500.00 identified due to underbilled fuel surcharge.',
      created_at: '2024-09-12T12:00:00',
    },
    {
      audit_id: 'AUD-B-002',
      audit_type: 'BILLING',
      reference_id: 'SHP-1002',
      expected_value: 19500.0,
      actual_value: 19440.0,
      variance: 3000.0,
      potential_financial_impact: 3000.0,
      explanation: 'Expected Billing: ₹19,500.00 including 2.0 billable detention hours at ₹1,500.00/hr (₹3,000.00). Unbilled detention detected on invoice INV-88902.',
      created_at: '2024-09-14T12:30:00',
    },
    {
      audit_id: 'AUD-M-001',
      audit_type: 'MAINTENANCE',
      reference_id: 'REP-3001',
      expected_value: 6500.0,
      actual_value: 10000.0,
      variance: 3500.0,
      potential_financial_impact: 3500.0,
      explanation: "Repair Cost: ₹10,000.00 vs Reference Benchmark: ₹6,500.00 for 'Brake Pad Replacement'. Potential Maintenance Cost Overrun of ₹3,500.00 detected above reference benchmark.",
      created_at: '2024-09-02T09:00:00',
    },
    {
      audit_id: 'AUD-F-001',
      audit_type: 'FUEL',
      reference_id: 'FL-5001',
      expected_value: 50.0,
      actual_value: 70.0,
      variance: 20.0,
      potential_financial_impact: 1800.0,
      explanation: 'Distance: 400.0 km @ 8.00 km/L baseline. Expected Fuel: 50.00 L vs Estimated Actual Consumption: 70.00 L. Consumption Variance: +20.00 L. Potential Fuel Cost Variance of ₹1,800.00 identified.',
      created_at: '2024-09-14T14:00:00',
    },
  ],
  alerts: [
    { alert_id: 'ALT-101', audit_id: 'AUD-B-001', category: 'Revenue Leakage', status: 'DETECTED', created_at: '2024-09-12T12:00:00' },
    { alert_id: 'ALT-102', audit_id: 'AUD-B-002', category: 'Revenue Leakage', status: 'DETECTED', created_at: '2024-09-14T12:30:00' },
    { alert_id: 'ALT-103', audit_id: 'AUD-M-001', category: 'Maintenance Overrun', status: 'ACTION INITIATED', created_at: '2024-09-02T09:00:00' },
    { alert_id: 'ALT-104', audit_id: 'AUD-F-001', category: 'Fuel Variance', status: 'UNDER REVIEW', created_at: '2024-09-14T14:00:00' },
  ],
  actionCases: [
    {
      case_id: 'CAS-901',
      alert_id: 'ALT-103',
      action_type: 'Maintenance Review',
      verified_amount: 3500.0,
      recovered_or_corrected_amount: 1500.0,
      assigned_to: 'Fleet Manager',
      review_notes: 'Contacted Apex Truck Care regarding parts markup variance; ₹1,500 credit note approved.',
      status: 'IN_PROGRESS',
      created_at: '2024-09-03T10:00:00',
      resolved_at: null,
    },
  ],
};

const shortId = () => Math.random().toString(16).substring(2, 8).toUpperCase();

function enrichAlert(alert) {
  const audit = store.auditResults.find((a) => a.audit_id === alert.audit_id) || null;
  return { ...alert, audit_result: audit };
}

function getDriverUser(driverId = 2) {
  return DEMO_USERS.find((u) => u.id === Number(driverId) && u.role === 'Driver') || DEMO_USERS[1];
}

export const demoApi = {
  // Auth
  login: async ({ email }) => {
    const user = DEMO_USERS.find((u) => u.email.toLowerCase() === (email || '').trim().toLowerCase());
    if (!user) {
      throw new Error('Invalid email or password');
    }
    return { ...user };
  },

  // Dashboard
  getDashboard: async () => {
    const shipmentsAudited = store.shipments.length;
    const invoicesAudited = store.invoices.length;

    const billingLeakage = store.auditResults
      .filter((r) => r.audit_type === 'BILLING')
      .reduce((acc, r) => acc + (r.potential_financial_impact || 0), 0);

    const maintenanceOverrun = store.auditResults
      .filter((r) => r.audit_type === 'MAINTENANCE')
      .reduce((acc, r) => acc + (r.potential_financial_impact || 0), 0);

    const fuelCostVariance = store.auditResults
      .filter((r) => r.audit_type === 'FUEL')
      .reduce((acc, r) => acc + (r.potential_financial_impact || 0), 0);

    const totalFinancialImpact = billingLeakage + maintenanceOverrun + fuelCostVariance;

    const openAlertsCount = store.alerts.filter((a) =>
      ['DETECTED', 'UNDER REVIEW', 'VERIFIED', 'ACTION INITIATED'].includes(a.status)
    ).length;

    const categories = ['Revenue Leakage', 'Maintenance Overrun', 'Fuel Variance', 'Duplicate Record', 'Operational Inconsistency'];
    const categoryCounts = categories.map((cat) => store.alerts.filter((a) => a.category === cat).length);

    const statuses = ['DETECTED', 'UNDER REVIEW', 'VERIFIED', 'ACTION INITIATED', 'RESOLVED', 'DISMISSED'];
    const statusCounts = statuses.map((st) => store.alerts.filter((a) => a.status === st).length);

    const fuelResults = store.auditResults.filter((r) => r.audit_type === 'FUEL');
    const totalExpectedFuel = fuelResults.length
      ? fuelResults.reduce((acc, r) => acc + (r.expected_value || 0), 0)
      : 50.0;
    const totalActualFuel = fuelResults.length
      ? fuelResults.reduce((acc, r) => acc + (r.actual_value || 0), 0)
      : 70.0;

    const verifiedSum = store.actionCases.reduce((acc, c) => acc + (c.verified_amount || 0), 0);
    const recoveredSum = store.actionCases.reduce((acc, c) => acc + (c.recovered_or_corrected_amount || 0), 0);

    return {
      kpis: {
        shipments_audited: shipmentsAudited,
        invoices_audited: invoicesAudited,
        potential_revenue_leakage: Math.round(billingLeakage * 100) / 100,
        potential_maintenance_overrun: Math.round(maintenanceOverrun * 100) / 100,
        potential_fuel_cost_variance: Math.round(fuelCostVariance * 100) / 100,
        total_potential_financial_impact: Math.round(totalFinancialImpact * 100) / 100,
        open_alerts: openAlertsCount,
      },
      charts: {
        financial_variance: {
          labels: ['Revenue Leakage', 'Maintenance Overrun', 'Fuel Cost Variance'],
          datasets: [{
            label: 'Potential Amount (₹)',
            data: [
              Math.round(billingLeakage * 100) / 100,
              Math.round(maintenanceOverrun * 100) / 100,
              Math.round(fuelCostVariance * 100) / 100,
            ],
            backgroundColor: ['#4169E1', '#0D9488', '#D97706'],
          }],
        },
        alerts_by_category: {
          labels: categories,
          datasets: [{
            label: 'Number of Alerts',
            data: categoryCounts,
            backgroundColor: ['#4169E1', '#0D9488', '#D97706', '#DC2626', '#6366F1'],
          }],
        },
        alert_status: {
          labels: ['Detected', 'Under Review', 'Verified', 'Action Initiated', 'Resolved', 'Dismissed'],
          datasets: [{
            label: 'Alerts by Status',
            data: statusCounts,
            backgroundColor: ['#DC2626', '#D97706', '#4169E1', '#6366F1', '#16A34A', '#94A3B8'],
          }],
        },
        fuel_performance: {
          labels: ['Expected Fuel (L)', 'Estimated Actual Fuel (L)'],
          datasets: [{
            label: 'Volume (Liters)',
            data: [Math.round(totalExpectedFuel * 100) / 100, Math.round(totalActualFuel * 100) / 100],
            backgroundColor: ['#0D9488', '#DC2626'],
          }],
        },
        recovery_action: {
          labels: ['Potential Financial Impact', 'Verified Amount', 'Recovered / Corrected Amount'],
          datasets: [{
            label: 'Amount (₹)',
            data: [
              Math.round(totalFinancialImpact * 100) / 100,
              Math.round(verifiedSum * 100) / 100,
              Math.round(recoveredSum * 100) / 100,
            ],
            backgroundColor: ['#4169E1', '#D97706', '#16A34A'],
          }],
        },
      },
    };
  },

  // Customers
  getCustomers: async () => [...store.customers],
  createCustomer: async (data) => {
    if (store.customers.some((c) => c.customer_id === data.customer_id)) {
      throw new Error(`Customer '${data.customer_id}' already exists.`);
    }
    const created = { ...data, created_at: new Date().toISOString() };
    store.customers.unshift(created);
    return created;
  },
  deleteCustomer: async (id) => {
    store.customers = store.customers.filter((c) => c.customer_id !== id);
    return { message: 'Customer deleted' };
  },

  // Contracts
  getContracts: async () => [...store.contracts],
  getContract: async (id) => {
    const found = store.contracts.find((c) => c.contract_id === id);
    if (!found) throw new Error('Contract not found');
    return { ...found };
  },
  createContract: async (data) => {
    if (store.contracts.some((c) => c.contract_id === data.contract_id)) {
      throw new Error(`Contract '${data.contract_id}' already exists.`);
    }
    const created = { ...data, created_at: new Date().toISOString() };
    store.contracts.unshift(created);
    return created;
  },
  verifyContract: async (id, status = 'VERIFIED') => {
    const found = store.contracts.find((c) => c.contract_id === id);
    if (!found) throw new Error('Contract not found');
    found.verification_status = status;
    return { ...found };
  },
  deleteContract: async (id) => {
    store.contracts = store.contracts.filter((c) => c.contract_id !== id);
    return { message: 'Contract deleted' };
  },

  // Shipments
  getShipments: async () => [...store.shipments],
  getShipment: async (id) => {
    const found = store.shipments.find((s) => s.shipment_id === id);
    if (!found) throw new Error('Shipment not found');
    return { ...found };
  },
  createShipment: async (data) => {
    if (store.shipments.some((s) => s.shipment_id === data.shipment_id)) {
      throw new Error(`Shipment '${data.shipment_id}' already exists.`);
    }
    const created = { ...data, created_at: new Date().toISOString() };
    store.shipments.unshift(created);
    return created;
  },
  deleteShipment: async (id) => {
    store.shipments = store.shipments.filter((s) => s.shipment_id !== id);
    return { message: 'Shipment deleted' };
  },

  // Invoices
  getInvoices: async () => [...store.invoices],
  getInvoice: async (id) => {
    const found = store.invoices.find((i) => i.invoice_id === id);
    if (!found) throw new Error('Invoice not found');
    return { ...found };
  },
  createInvoice: async (data) => {
    if (store.invoices.some((i) => i.invoice_id === data.invoice_id || i.invoice_number === data.invoice_number)) {
      throw new Error('Invoice ID or Number already exists.');
    }
    const created = { ...data, created_at: new Date().toISOString() };
    store.invoices.unshift(created);
    return created;
  },
  verifyInvoice: async (id, status = 'VERIFIED') => {
    const found = store.invoices.find((i) => i.invoice_id === id);
    if (!found) throw new Error('Invoice not found');
    found.verification_status = status;
    return { ...found };
  },
  deleteInvoice: async (id) => {
    store.invoices = store.invoices.filter((i) => i.invoice_id !== id);
    return { message: 'Invoice deleted' };
  },

  // Vehicles & Map
  getVehicles: async () => [...store.vehicles],
  getVehicleMapData: async () => [...store.vehicles],
  createVehicle: async (data) => {
    if (store.vehicles.some((v) => v.vehicle_id === data.vehicle_id)) {
      throw new Error('Vehicle ID already exists');
    }
    const created = {
      fuel_type: 'Diesel',
      expected_fuel_price_per_l: 90.0,
      expected_maint_cost_min: 6000.0,
      expected_maint_cost_max: 8000.0,
      expected_maint_interval_km: 10000.0,
      expected_maint_interval_days: 90,
      latitude: 13.0827,
      longitude: 80.2707,
      location_name: 'Chennai Fleet Yard',
      current_driver_name: 'Assigned Driver',
      current_route: 'Local Dispatch',
      speed_kmh: 0.0,
      status: 'Idle',
      fuel_level_pct: 100.0,
      last_update: new Date().toISOString(),
      created_at: new Date().toISOString(),
      ...data,
    };
    store.vehicles.unshift(created);
    return created;
  },
  updateVehicleBaseline: async (id, data) => {
    const veh = store.vehicles.find((v) => v.vehicle_id === id);
    if (!veh) throw new Error('Vehicle not found');
    Object.entries(data || {}).forEach(([k, v]) => {
      if (v !== undefined && v !== null) veh[k] = v;
    });
    return { ...veh };
  },
  deleteVehicle: async (id) => {
    store.vehicles = store.vehicles.filter((v) => v.vehicle_id !== id);
    return { message: 'Vehicle deleted successfully' };
  },

  // Tolls
  getTollRecords: async (vehicleId, route, status) => {
    return store.tollRecords.filter((t) => {
      if (vehicleId && t.vehicle_id !== vehicleId) return false;
      if (route && !t.route.toLowerCase().includes(route.toLowerCase())) return false;
      if (status && status.toLowerCase() !== 'all' && t.status.toLowerCase() !== status.toLowerCase()) return false;
      return true;
    });
  },
  getTollSummary: async () => {
    const totalActual = store.tollRecords.reduce((acc, t) => acc + t.actual_amount, 0);
    const totalExpected = store.tollRecords.reduce((acc, t) => acc + t.expected_amount, 0);
    const totalVariance = store.tollRecords.reduce((acc, t) => acc + t.variance, 0);
    const pendingCount = store.tollRecords.filter((t) => t.status === 'Pending').length;
    const reviewCount = store.tollRecords.filter((t) => ['Review', 'Flagged'].includes(t.status)).length;
    const flaggedCount = store.tollRecords.filter((t) => t.status === 'Flagged').length;

    return {
      total_actual_spend: Math.round(totalActual * 100) / 100,
      total_expected_spend: Math.round(totalExpected * 100) / 100,
      total_variance: Math.round(totalVariance * 100) / 100,
      pending_count: pendingCount,
      review_count: reviewCount,
      flagged_count: flaggedCount,
      total_records: store.tollRecords.length,
    };
  },
  getTollAudit: async () => {
    const vehMap = {};
    const routeMap = {};
    store.tollRecords.forEach((t) => {
      if (t.variance > 0) {
        vehMap[t.vehicle_id] = (vehMap[t.vehicle_id] || 0) + t.variance;
        routeMap[t.route] = (routeMap[t.route] || 0) + t.variance;
      }
    });

    const repeatedVarianceVehicles = Object.entries(vehMap)
      .map(([vehicle_id, val]) => ({ vehicle_id, total_variance: Math.round(val * 100) / 100 }))
      .sort((a, b) => b.total_variance - a.total_variance);

    const unusualRoutes = Object.entries(routeMap)
      .map(([route, val]) => ({ route, total_variance: Math.round(val * 100) / 100 }))
      .sort((a, b) => b.total_variance - a.total_variance);

    const flaggedRecords = store.tollRecords.filter(
      (t) => ['Review', 'Flagged'].includes(t.status) || t.variance > 0
    );

    const financialImpact = store.tollRecords
      .filter((t) => t.variance > 0)
      .reduce((acc, t) => acc + t.variance, 0);

    return {
      total_audited: store.tollRecords.length,
      discrepancy_count: flaggedRecords.length,
      financial_impact: Math.round(financialImpact * 100) / 100,
      repeated_variance_vehicles: repeatedVarianceVehicles,
      unusual_routes: unusualRoutes,
      flagged_records: flaggedRecords,
    };
  },
  createTollRecord: async (data) => {
    const variance = Math.round(((data.actual_amount || 0) - (data.expected_amount || 0)) * 100) / 100;
    let status = 'Verified';
    if (variance > 200) status = 'Flagged';
    else if (variance > 0) status = 'Review';

    const created = {
      id: store.tollRecords.length + 1,
      toll_id: data.toll_id || `TOL-${201 + store.tollRecords.length}`,
      vehicle_id: data.vehicle_id,
      shipment_id: data.shipment_id || null,
      route: data.route,
      toll_gate: data.toll_gate,
      date: data.date,
      expected_amount: data.expected_amount,
      actual_amount: data.actual_amount,
      variance,
      status,
      notes: data.notes || '',
      created_at: new Date().toISOString(),
    };
    store.tollRecords.unshift(created);
    return created;
  },
  updateTollStatus: async (id, status) => {
    const toll = store.tollRecords.find((t) => t.toll_id === id);
    if (!toll) throw new Error(`Toll record ${id} not found.`);
    toll.status = status;
    return { ...toll };
  },
  deleteTollRecord: async (id) => {
    store.tollRecords = store.tollRecords.filter((t) => t.toll_id !== id);
    return { message: `Toll record ${id} deleted successfully.` };
  },

  // AI Fleet Assistant
  askAssistant: async (question) => {
    const q = (question || '').trim();
    const clean = q.toLowerCase();
    const vehMatch = clean.match(/\b(trk-\d+)\b/i);
    const vehicleId = vehMatch ? vehMatch[1].toUpperCase() : 'TRK-101';
    const veh = store.vehicles.find((v) => v.vehicle_id === vehicleId) || store.vehicles[0];

    const defaultSuggestions = [
      'Analyze TRK-101 fuel performance',
      'Compare TRK-101 with fuel baseline',
      "Is TRK-101's maintenance cost above its baseline?",
      'Show current audit issues for TRK-101',
      'Summarize recent toll discrepancies',
    ];

    if (!veh) {
      return {
        question: q,
        data_found: false,
        title: 'Insufficient Data',
        formatted_answer: "I don't have enough data in RevRoute to determine this.",
        structured_data: {},
        suggested_questions: defaultSuggestions,
      };
    }

    if (clean.includes('toll') || clean.includes('fastag')) {
      const vehTolls = vehMatch ? store.tollRecords.filter((t) => t.vehicle_id === vehicleId) : store.tollRecords;
      const totalExp = vehTolls.reduce((a, t) => a + t.expected_amount, 0);
      const totalAct = vehTolls.reduce((a, t) => a + t.actual_amount, 0);
      const totalVar = vehTolls.reduce((a, t) => a + t.variance, 0);
      return {
        question: q,
        data_found: true,
        title: `Toll Spend & Variance Analysis${vehMatch ? ` — ${vehicleId}` : ' (Fleet)'}`,
        formatted_answer: `Analyzed ${vehTolls.length} toll gate transactions.\n\n• Expected Route Tariffs: ₹${totalExp.toLocaleString('en-IN')}\n• Actual FASTag Charges: ₹${totalAct.toLocaleString('en-IN')}\n• Total Toll Overcharge Variance: ₹${totalVar.toLocaleString('en-IN')}\n\nFlagged/Review items require verification against route baseline tariffs.`,
        structured_data: {
          actual_cost: totalAct,
          expected_cost: totalExp,
          cost_overrun: Math.max(totalVar, 0),
        },
        suggested_questions: defaultSuggestions,
      };
    }

    if (clean.includes('where') || clean.includes('location') || clean.includes('gps') || clean.includes('tracking')) {
      return {
        question: q,
        data_found: true,
        title: `Recorded Telematics Location — ${veh.vehicle_id}`,
        formatted_answer: `Vehicle ${veh.vehicle_id} (${veh.license_plate}) last recorded status is "${veh.status}" at ${veh.location_name}.\n\n• Driver: ${veh.current_driver_name}\n• Route: ${veh.current_route}\n• Recorded Speed: ${veh.speed_kmh} km/h\n• Fuel Level: ${veh.fuel_level_pct}%`,
        structured_data: {},
        suggested_questions: defaultSuggestions,
      };
    }

    if (clean.includes('maint') || clean.includes('repair') || clean.includes('service')) {
      const vehMaint = store.maintenanceLogs.filter((m) => m.vehicle_id === veh.vehicle_id);
      const actualCost = vehMaint.reduce((a, m) => a + m.total_repair_cost, 0);
      const expectedCost = vehMaint.reduce((a, m) => a + (m.benchmark_cost || 6500), 0);
      const overrun = Math.max(actualCost - expectedCost, 0);
      return {
        question: q,
        data_found: vehMaint.length > 0,
        title: `Maintenance Baseline Comparison — ${veh.vehicle_id}`,
        formatted_answer: vehMaint.length
          ? `Found ${vehMaint.length} maintenance log(s) for ${veh.vehicle_id}.\n\n• Total Actual Repair Cost: ₹${actualCost.toLocaleString('en-IN')}\n• Reference Benchmark Sum: ₹${expectedCost.toLocaleString('en-IN')}\n• Potential Overrun Above Benchmark: ₹${overrun.toLocaleString('en-IN')}\n\nNote: ${veh.vehicle_id} has repeated 'Brake Pad Replacement' records within a 7-day period requiring human verification.`
          : `No maintenance records found for ${veh.vehicle_id} in current session.`,
        structured_data: vehMaint.length ? { actual_cost: actualCost, expected_cost: expectedCost, cost_overrun: overrun } : {},
        suggested_questions: defaultSuggestions,
      };
    }

    if (clean.includes('audit') || clean.includes('issue') || clean.includes('alert') || clean.includes('summarize') || clean.includes('summary')) {
      const impact = store.auditResults.reduce((a, r) => a + r.potential_financial_impact, 0);
      return {
        question: q,
        data_found: true,
        title: 'Fleet Discrepancy & Audit Summary',
        formatted_answer: `Current Demo Audit Summary across ${store.auditResults.length} audit findings:\n\n• Open / Pending Alerts: ${store.alerts.filter((a) => a.status !== 'RESOLVED' && a.status !== 'DISMISSED').length}\n• Total Potential Financial Impact: ₹${impact.toLocaleString('en-IN')}\n• Active Recovery Cases: ${store.actionCases.length}\n\nHighest variances include unbilled warehouse detention (SHP-1002), Brake Pad benchmark overrun (REP-3001), and fuel baseline deviation (FL-5001).`,
        structured_data: {},
        suggested_questions: defaultSuggestions,
      };
    }

    // Default: Fuel baseline & performance query
    const fuelLogs = store.fuelLogs.filter((f) => f.vehicle_id === veh.vehicle_id);
    const totalLiters = fuelLogs.reduce((a, f) => a + f.liters_filled, 0) || 80;
    const actualCost = fuelLogs.reduce((a, f) => a + f.total_cost, 0) || 7200;
    const distanceKm = store.shipments
      .filter((s) => s.vehicle_id === veh.vehicle_id)
      .reduce((a, s) => a + s.distance_km, 0) || 400;
    const actualEff = Math.round((distanceKm / totalLiters) * 100) / 100;
    const baseEff = veh.expected_mileage_km_l || 4.5;
    const expectedL = Math.round((distanceKm / baseEff) * 100) / 100;
    const expectedCost = Math.round(expectedL * (veh.expected_fuel_price_per_l || 90) * 100) / 100;

    return {
      question: q,
      data_found: true,
      title: `Fuel Baseline Comparison — ${veh.vehicle_id}`,
      formatted_answer: `Baseline efficiency: ${baseEff} km/L\nActual recorded trip distance: ${distanceKm} km across ${totalLiters} L fuel purchased.\n\n• Expected Fuel Cost @ ₹${veh.expected_fuel_price_per_l || 90}/L: ₹${expectedCost.toLocaleString('en-IN')}\n• Actual Recorded Fuel Spend: ₹${actualCost.toLocaleString('en-IN')}\n\nCalculated using stored RevRoute vehicle baseline & fuel log records.`,
      structured_data: {
        actual_efficiency_km_l: actualEff,
        baseline_efficiency_km_l: baseEff,
        actual_cost: actualCost,
        expected_cost: expectedCost,
        cost_overrun: Math.max(Math.round((actualCost - expectedCost) * 100) / 100, 0),
      },
      suggested_questions: defaultSuggestions,
    };
  },

  // Maintenance & Benchmarks
  getMaintenanceBenchmarks: async () => [...store.benchmarks],
  createBenchmark: async (data) => {
    const created = {
      benchmark_id: store.benchmarks.length + 1,
      ...data,
      created_at: new Date().toISOString(),
    };
    store.benchmarks.push(created);
    return created;
  },
  updateBenchmark: async (id, data) => {
    const bm = store.benchmarks.find((b) => b.benchmark_id === Number(id));
    if (!bm) throw new Error('Benchmark not found');
    Object.assign(bm, data);
    return { ...bm };
  },
  getMaintenanceLogs: async () => [...store.maintenanceLogs],
  createMaintenanceLog: async (data) => {
    const veh = store.vehicles.find((v) => v.vehicle_id === data.vehicle_id);
    const bm = store.benchmarks.find(
      (b) => b.repair_type === data.repair_type && b.vehicle_class === (veh?.vehicle_class || 'Heavy Truck')
    );
    const created = {
      repair_id: data.repair_id || `REP-${3001 + store.maintenanceLogs.length}`,
      benchmark_cost: bm ? bm.benchmark_cost : (data.benchmark_cost || 6500.0),
      ocr_status: 'NONE',
      manager_review_status: 'PENDING_REVIEW',
      created_at: new Date().toISOString(),
      ...data,
    };
    store.maintenanceLogs.unshift(created);
    return created;
  },
  deleteMaintenanceLog: async (id) => {
    store.maintenanceLogs = store.maintenanceLogs.filter((m) => m.repair_id !== id);
    return { message: 'Maintenance log deleted' };
  },

  // Fuel
  getFuelLogs: async () => [...store.fuelLogs],
  createFuelLog: async (data) => {
    const created = {
      fuel_log_id: data.fuel_log_id || `FL-${5001 + store.fuelLogs.length}`,
      opening_fuel: data.opening_fuel ?? null,
      closing_fuel: data.closing_fuel ?? null,
      gps_latitude: data.gps_latitude ?? null,
      gps_longitude: data.gps_longitude ?? null,
      ocr_status: 'NONE',
      manager_review_status: 'PENDING_REVIEW',
      created_at: new Date().toISOString(),
      ...data,
    };
    store.fuelLogs.unshift(created);
    return created;
  },
  deleteFuelLog: async (id) => {
    store.fuelLogs = store.fuelLogs.filter((f) => f.fuel_log_id !== id);
    return { message: 'Fuel log deleted' };
  },

  // Audit Execution
  getAuditResults: async () => [...store.auditResults],
  runBillingAudit: async (shipmentId) => {
    const shipment = store.shipments.find((s) => s.shipment_id === shipmentId);
    if (!shipment) throw new Error(`Shipment '${shipmentId}' not found.`);
    const contract = store.contracts.find((c) => c.contract_id === shipment.contract_id);
    if (!contract) throw new Error(`No contract linked to shipment '${shipmentId}'.`);
    if (contract.verification_status !== 'VERIFIED') {
      throw new Error(`Contract '${contract.contract_id}' must be VERIFIED before auditing.`);
    }
    const invoice = store.invoices.find((i) => i.shipment_id === shipmentId);
    if (!invoice) {
      throw new Error(`No invoice recorded for shipment '${shipmentId}'. Record an invoice first.`);
    }

    const method = (contract.pricing_method || '').toUpperCase();
    let expectedFreight = contract.base_rate;
    if (method === 'PER_KM') expectedFreight = shipment.distance_km * contract.base_rate;
    else if (method === 'PER_KG') expectedFreight = shipment.cargo_weight_kg * contract.base_rate;

    const expectedFuelSurcharge = expectedFreight * ((contract.fuel_surcharge_percentage || 0) / 100.0);
    const excessWeight = contract.max_weight_limit > 0 && shipment.cargo_weight_kg > contract.max_weight_limit
      ? shipment.cargo_weight_kg - contract.max_weight_limit
      : 0;
    const expectedWeightCharge = excessWeight * (contract.weight_overcharge_rate || 0);

    let expectedDetention = 0;
    if (shipment.arrival_time && shipment.service_start_time) {
      const waitHrs = Math.max((new Date(shipment.service_start_time) - new Date(shipment.arrival_time)) / 3600000, 0);
      const billableHrs = Math.max(waitHrs - (contract.free_detention_hours || 0), 0);
      expectedDetention = billableHrs * (contract.detention_rate || 0);
    }

    const expectedTotal = Math.round((expectedFreight + expectedFuelSurcharge + expectedWeightCharge + expectedDetention) * 100) / 100;
    const actualTotal = Math.round((invoice.total_billed_amount || 0) * 100) / 100;
    const leakage = Math.round(Math.max(expectedTotal - actualTotal, 0) * 100) / 100;

    const result = {
      audit_id: `AUD-B-${shortId()}`,
      audit_type: 'BILLING',
      reference_id: shipment.shipment_id,
      expected_value: expectedTotal,
      actual_value: actualTotal,
      variance: leakage,
      potential_financial_impact: leakage,
      explanation: `Expected Billing: ₹${expectedTotal.toLocaleString('en-IN')} vs Actual Billed Amount: ₹${actualTotal.toLocaleString('en-IN')}. ${
        leakage > 0 ? `Potential Revenue Leakage of ₹${leakage.toLocaleString('en-IN')} identified.` : 'Invoice matches expected contract pricing.'
      }`,
      created_at: new Date().toISOString(),
    };

    store.auditResults.unshift(result);
    if (leakage > 0) {
      store.alerts.unshift({
        alert_id: `ALT-${101 + store.alerts.length}`,
        audit_id: result.audit_id,
        category: 'Revenue Leakage',
        status: 'DETECTED',
        created_at: new Date().toISOString(),
      });
    }
    return result;
  },

  runMaintenanceAudit: async (repairId) => {
    const log = store.maintenanceLogs.find((m) => m.repair_id === repairId);
    if (!log) throw new Error(`Maintenance log '${repairId}' not found.`);
    const veh = store.vehicles.find((v) => v.vehicle_id === log.vehicle_id);
    const bm = store.benchmarks.find(
      (b) => b.repair_type === log.repair_type && b.vehicle_class === (veh?.vehicle_class || 'Heavy Truck')
    );

    const actualCost = log.total_repair_cost || (log.parts_cost + log.labor_cost);
    const benchmarkCost = bm ? bm.benchmark_cost : (log.benchmark_cost || 6500);
    const overrun = benchmarkCost > 0 ? Math.max(actualCost - benchmarkCost, 0) : 0;

    const result = {
      audit_id: `AUD-M-${shortId()}`,
      audit_type: 'MAINTENANCE',
      reference_id: log.repair_id,
      expected_value: Math.round(benchmarkCost * 100) / 100,
      actual_value: Math.round(actualCost * 100) / 100,
      variance: Math.round(overrun * 100) / 100,
      potential_financial_impact: Math.round(overrun * 100) / 100,
      explanation: `Repair Cost: ₹${actualCost.toLocaleString('en-IN')} vs Reference Benchmark: ₹${benchmarkCost.toLocaleString('en-IN')} for '${log.repair_type}'. ${
        overrun > 0 ? `Potential Maintenance Cost Overrun of ₹${overrun.toLocaleString('en-IN')} detected.` : 'Maintenance cost is within benchmark limits.'
      }`,
      created_at: new Date().toISOString(),
    };

    store.auditResults.unshift(result);
    if (overrun > 0) {
      store.alerts.unshift({
        alert_id: `ALT-${101 + store.alerts.length}`,
        audit_id: result.audit_id,
        category: 'Maintenance Overrun',
        status: 'DETECTED',
        created_at: new Date().toISOString(),
      });
    }
    return result;
  },

  runFuelAudit: async (fuelLogId) => {
    const log = store.fuelLogs.find((f) => f.fuel_log_id === fuelLogId);
    if (!log) throw new Error(`Fuel log '${fuelLogId}' not found.`);
    const veh = store.vehicles.find((v) => v.vehicle_id === log.vehicle_id) || { expected_mileage_km_l: 4.5 };
    const shp = log.shipment_id ? store.shipments.find((s) => s.shipment_id === log.shipment_id) : null;

    const baseline = veh.expected_mileage_km_l > 0 ? veh.expected_mileage_km_l : 8.0;
    const dist = shp?.distance_km || 0;
    const expectedL = dist > 0 ? dist / baseline : log.liters_filled;
    const actualL = log.opening_fuel != null && log.closing_fuel != null
      ? Math.max(log.opening_fuel + log.liters_filled - log.closing_fuel, 0)
      : log.liters_filled;
    const volVar = actualL - expectedL;
    const unitPrice = log.price_per_liter > 0 ? log.price_per_liter : 90.0;
    const costImpact = Math.max((log.total_cost || log.liters_filled * unitPrice) - expectedL * unitPrice, 0);

    const result = {
      audit_id: `AUD-F-${shortId()}`,
      audit_type: 'FUEL',
      reference_id: log.fuel_log_id,
      expected_value: Math.round(expectedL * 100) / 100,
      actual_value: Math.round(actualL * 100) / 100,
      variance: Math.round(volVar * 100) / 100,
      potential_financial_impact: Math.round(costImpact * 100) / 100,
      explanation: `Expected Fuel: ${expectedL.toFixed(2)} L vs Est. Actual: ${actualL.toFixed(2)} L (Variance: ${volVar >= 0 ? '+' : ''}${volVar.toFixed(2)} L). Potential Cost Variance: ₹${costImpact.toFixed(2)}.`,
      created_at: new Date().toISOString(),
    };

    store.auditResults.unshift(result);
    if (costImpact > 0) {
      store.alerts.unshift({
        alert_id: `ALT-${101 + store.alerts.length}`,
        audit_id: result.audit_id,
        category: 'Fuel Variance',
        status: 'DETECTED',
        created_at: new Date().toISOString(),
      });
    }
    return result;
  },

  // Alerts
  getAlerts: async () => store.alerts.map(enrichAlert),
  getAlert: async (id) => {
    const found = store.alerts.find((a) => a.alert_id === id);
    if (!found) throw new Error('Alert not found');
    return enrichAlert(found);
  },
  updateAlertStatus: async (id, status) => {
    const found = store.alerts.find((a) => a.alert_id === id);
    if (!found) throw new Error('Alert not found');
    found.status = status;
    return enrichAlert(found);
  },

  // Action Cases
  getActionCases: async () => [...store.actionCases],
  getActionCase: async (id) => {
    const found = store.actionCases.find((c) => c.case_id === id);
    if (!found) throw new Error('Case not found');
    return { ...found };
  },
  createActionCase: async (data) => {
    const alert = store.alerts.find((a) => a.alert_id === data.alert_id);
    if (!alert) throw new Error('Associated alert not found');
    const audit = store.auditResults.find((r) => r.audit_id === alert.audit_id);

    const created = {
      case_id: `CAS-${shortId()}`,
      alert_id: data.alert_id,
      action_type: data.action_type,
      verified_amount: audit ? audit.potential_financial_impact : 0.0,
      recovered_or_corrected_amount: 0.0,
      assigned_to: data.assigned_to || 'Fleet Manager',
      review_notes: data.review_notes || '',
      status: 'OPEN',
      created_at: new Date().toISOString(),
      resolved_at: null,
    };
    alert.status = 'ACTION INITIATED';
    store.actionCases.unshift(created);
    return created;
  },
  updateActionCase: async (id, data) => {
    const found = store.actionCases.find((c) => c.case_id === id);
    if (!found) throw new Error('Case not found');
    Object.assign(found, data);
    if (data.status && ['RESOLVED', 'CLOSED'].includes(data.status)) {
      found.resolved_at = new Date().toISOString();
      const alert = store.alerts.find((a) => a.alert_id === found.alert_id);
      if (alert) alert.status = 'RESOLVED';
    }
    return { ...found };
  },
  deleteActionCase: async (id) => {
    store.actionCases = store.actionCases.filter((c) => c.case_id !== id);
    return { message: 'Case deleted successfully' };
  },

  // Driver Portal
  getDriverProfile: async (driverId = 2) => ({ ...getDriverUser(driverId) }),
  getDriverHistory: async (driverId = 2) => ({
    driver_id: Number(driverId),
    fuel_logs: store.fuelLogs.filter((f) => f.driver_id === Number(driverId)),
    maintenance_logs: store.maintenanceLogs.filter((m) => m.driver_id === Number(driverId)),
  }),
  submitDriverFuel: async (data, driverId = 2) => {
    const driver = getDriverUser(driverId);
    const totalCost = data.total_cost > 0 ? data.total_cost : data.liters_filled * data.price_per_liter;
    const created = {
      ...data,
      fuel_log_id: data.fuel_log_id || `FL-DRV-${shortId()}`,
      driver_id: driver.id,
      vehicle_id: driver.assigned_vehicle_id || 'TRK-101',
      total_cost: Math.round(totalCost * 100) / 100,
      opening_fuel: data.opening_fuel ?? null,
      closing_fuel: data.closing_fuel ?? null,
      gps_latitude: data.gps_latitude ?? 13.0827,
      gps_longitude: data.gps_longitude ?? 80.2707,
      ocr_status: data.receipt_url ? 'DRIVER_CONFIRMED' : 'NONE',
      manager_review_status: 'PENDING_REVIEW',
      created_at: new Date().toISOString(),
    };
    store.fuelLogs.unshift(created);
    return created;
  },
  submitDriverRepair: async (data, driverId = 2) => {
    const driver = getDriverUser(driverId);
    const veh = store.vehicles.find((v) => v.vehicle_id === driver.assigned_vehicle_id);
    const bm = store.benchmarks.find(
      (b) => b.repair_type === data.repair_type && b.vehicle_class === (veh?.vehicle_class || 'Heavy Truck')
    );
    const totalCost = data.total_repair_cost > 0
      ? data.total_repair_cost
      : (data.parts_cost || 0) + (data.labor_cost || 0);

    const created = {
      ...data,
      repair_id: data.repair_id || `REP-DRV-${shortId()}`,
      driver_id: driver.id,
      vehicle_id: driver.assigned_vehicle_id || 'TRK-101',
      benchmark_cost: bm ? bm.benchmark_cost : (data.benchmark_cost || 6500.0),
      total_repair_cost: Math.round(totalCost * 100) / 100,
      ocr_status: data.receipt_url ? 'DRIVER_CONFIRMED' : 'NONE',
      manager_review_status: 'PENDING_REVIEW',
      created_at: new Date().toISOString(),
    };
    store.maintenanceLogs.unshift(created);
    return created;
  },

  // Document Upload & Simulated OCR
  uploadDocument: async (file, docType = 'general') => {
    const filename = file?.name || `demo_${docType}_receipt.jpg`;
    const folder = ['contracts', 'invoices', 'maintenance', 'fuel'].includes(docType) ? docType : 'general';
    const docUrl = `uploads/${folder}/${shortId()}_${filename}`;

    let extractedFields = {};
    let rawText = '';

    if (docType === 'contracts') {
      extractedFields = {
        pricing_method: 'PER_KM',
        base_rate: 28.0,
        fuel_surcharge_percentage: 10.0,
        max_weight_limit: 1500.0,
        free_detention_hours: 1.0,
        detention_rate: 1500.0,
      };
      rawText = `MASTER LOGISTICS SERVICE AGREEMENT\nFile: ${filename}\nPricing Model: PER_KM\nBase Freight Rate: Rs. 28.00 / km\nFuel Surcharge: 10%\nMax Weight Limit: 1500 kg\nFree Detention: 1.0 hr | Detention Rate: Rs. 1500/hr`;
    } else if (docType === 'invoices') {
      extractedFields = {
        invoice_number: `INV-${Math.floor(88910 + Math.random() * 90)}`,
        billed_freight_amount: 28000.0,
        billed_fuel_surcharge: 2200.0,
        billed_detention_charge: 0.0,
        total_billed_amount: 30200.0,
      };
      rawText = `TAX INVOICE\nFile: ${filename}\nInvoice #: ${extractedFields.invoice_number}\nFreight Charges: Rs. 28,000.00\nFuel Surcharge: Rs. 2,200.00\nDetention: Rs. 0.00\nTotal Billed Amount: Rs. 30,200.00`;
    } else if (docType === 'maintenance') {
      extractedFields = {
        vehicle_number: 'TS07EF4589',
        service_date: '2025-04-12',
        service_center: 'Apex Heavy Truck Workshop',
        repair_type: 'Brake Pad Replacement',
        invoice_number: 'MNT-45920',
        parts_cost: 6800.0,
        labor_cost: 2200.0,
        total_repair_cost: 9000.0,
        odometer_reading: 46120,
      };
      rawText = `APEX HEAVY TRUCK WORKSHOP\nFile: ${filename}\nVehicle: TS07EF4589 | Invoice: MNT-45920\nRepair: Brake Pad Replacement\nParts Cost: Rs. 6800.00 | Labor: Rs. 2200.00\nTotal Repair Cost: Rs. 9000.00`;
    } else {
      extractedFields = {
        vehicle_number: 'TS07EF4589',
        fuel_date: '2025-04-12',
        fuel_type: 'Diesel',
        liters_filled: 42.36,
        price_per_liter: 96.45,
        total_cost: 4082.86,
        fuel_station: 'RAMNAGAR FUEL STATION / INDIANOIL',
        invoice_number: '458762',
        odometer_reading: null,
      };
      rawText = `INDIANOIL PETROL PUMP\nRAMNAGAR FUEL STATION\nFile: ${filename}\nVeh No: TS07EF4589 | Date: 2025-04-12\nProduct: DIESEL\nVolume(L): 42.36 | Rate/L: 96.45\nAmount: Rs. 4082.86 | Inv No: 458762`;
    }

    return {
      filename,
      document_url: docUrl,
      doc_type: docType,
      extraction: {
        success: true,
        ocr_engine: 'demo_ocr_simulator',
        is_tesseract_used: false,
        raw_text: rawText,
        extracted_fields: extractedFields,
        verification_required_fields: [],
        math_inconsistent: false,
        warnings: [],
        message: 'Demo OCR extracted suggested fields. Please inspect and verify before saving.',
      },
    };
  },
};
