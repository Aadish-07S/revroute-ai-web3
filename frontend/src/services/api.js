import { demoApi } from './demoApi';

const API_BASE = '/api';
const IS_DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true';

export async function fetchApi(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    let errorDetail = 'An API error occurred';
    try {
      const errData = await response.json();
      errorDetail = errData.detail || errorDetail;
    } catch (e) {
      errorDetail = response.statusText;
    }
    throw new Error(errorDetail);
  }

  return response.json();
}

export const api = {
  // Auth
  login: (credentials) =>
    IS_DEMO_MODE
      ? demoApi.login(credentials)
      : fetchApi('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),

  // Dashboard
  getDashboard: () =>
    IS_DEMO_MODE ? demoApi.getDashboard() : fetchApi('/dashboard'),

  // Customers
  getCustomers: () =>
    IS_DEMO_MODE ? demoApi.getCustomers() : fetchApi('/customers'),
  createCustomer: (data) =>
    IS_DEMO_MODE
      ? demoApi.createCustomer(data)
      : fetchApi('/customers', { method: 'POST', body: JSON.stringify(data) }),
  deleteCustomer: (id) =>
    IS_DEMO_MODE
      ? demoApi.deleteCustomer(id)
      : fetchApi(`/customers/${id}`, { method: 'DELETE' }),

  // Contracts
  getContracts: () =>
    IS_DEMO_MODE ? demoApi.getContracts() : fetchApi('/contracts'),
  getContract: (id) =>
    IS_DEMO_MODE ? demoApi.getContract(id) : fetchApi(`/contracts/${id}`),
  createContract: (data) =>
    IS_DEMO_MODE
      ? demoApi.createContract(data)
      : fetchApi('/contracts', { method: 'POST', body: JSON.stringify(data) }),
  verifyContract: (id, status = 'VERIFIED') =>
    IS_DEMO_MODE
      ? demoApi.verifyContract(id, status)
      : fetchApi(`/contracts/${id}/verify?status=${status}`, { method: 'PUT' }),
  deleteContract: (id) =>
    IS_DEMO_MODE
      ? demoApi.deleteContract(id)
      : fetchApi(`/contracts/${id}`, { method: 'DELETE' }),

  // Shipments
  getShipments: () =>
    IS_DEMO_MODE ? demoApi.getShipments() : fetchApi('/shipments'),
  getShipment: (id) =>
    IS_DEMO_MODE ? demoApi.getShipment(id) : fetchApi(`/shipments/${id}`),
  createShipment: (data) =>
    IS_DEMO_MODE
      ? demoApi.createShipment(data)
      : fetchApi('/shipments', { method: 'POST', body: JSON.stringify(data) }),
  deleteShipment: (id) =>
    IS_DEMO_MODE
      ? demoApi.deleteShipment(id)
      : fetchApi(`/shipments/${id}`, { method: 'DELETE' }),

  // Invoices
  getInvoices: () =>
    IS_DEMO_MODE ? demoApi.getInvoices() : fetchApi('/invoices'),
  getInvoice: (id) =>
    IS_DEMO_MODE ? demoApi.getInvoice(id) : fetchApi(`/invoices/${id}`),
  createInvoice: (data) =>
    IS_DEMO_MODE
      ? demoApi.createInvoice(data)
      : fetchApi('/invoices', { method: 'POST', body: JSON.stringify(data) }),
  verifyInvoice: (id, status = 'VERIFIED') =>
    IS_DEMO_MODE
      ? demoApi.verifyInvoice(id, status)
      : fetchApi(`/invoices/${id}/verify?status=${status}`, { method: 'PUT' }),
  deleteInvoice: (id) =>
    IS_DEMO_MODE
      ? demoApi.deleteInvoice(id)
      : fetchApi(`/invoices/${id}`, { method: 'DELETE' }),

  // Vehicles & Baselines
  getVehicles: () =>
    IS_DEMO_MODE ? demoApi.getVehicles() : fetchApi('/vehicles'),
  getVehicleMapData: () =>
    IS_DEMO_MODE ? demoApi.getVehicleMapData() : fetchApi('/vehicles/map'),
  createVehicle: (data) =>
    IS_DEMO_MODE
      ? demoApi.createVehicle(data)
      : fetchApi('/vehicles', { method: 'POST', body: JSON.stringify(data) }),
  updateVehicleBaseline: (id, data) =>
    IS_DEMO_MODE
      ? demoApi.updateVehicleBaseline(id, data)
      : fetchApi(`/vehicles/${id}/baseline`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteVehicle: (id) =>
    IS_DEMO_MODE
      ? demoApi.deleteVehicle(id)
      : fetchApi(`/vehicles/${id}`, { method: 'DELETE' }),

  // Toll Costs & Audit
  getTollRecords: (vehicleId, route, status) => {
    if (IS_DEMO_MODE) return demoApi.getTollRecords(vehicleId, route, status);
    const params = new URLSearchParams();
    if (vehicleId) params.append('vehicle_id', vehicleId);
    if (route) params.append('route', route);
    if (status) params.append('status', status);
    const query = params.toString();
    return fetchApi(`/tolls${query ? '?' + query : ''}`);
  },
  getTollSummary: () =>
    IS_DEMO_MODE ? demoApi.getTollSummary() : fetchApi('/tolls/summary'),
  getTollAudit: () =>
    IS_DEMO_MODE ? demoApi.getTollAudit() : fetchApi('/tolls/audit'),
  createTollRecord: (data) =>
    IS_DEMO_MODE
      ? demoApi.createTollRecord(data)
      : fetchApi('/tolls', { method: 'POST', body: JSON.stringify(data) }),
  updateTollStatus: (id, status) =>
    IS_DEMO_MODE
      ? demoApi.updateTollStatus(id, status)
      : fetchApi(`/tolls/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }),
  deleteTollRecord: (id) =>
    IS_DEMO_MODE
      ? demoApi.deleteTollRecord(id)
      : fetchApi(`/tolls/${id}`, { method: 'DELETE' }),

  // AI Fleet Audit Assistant
  askAssistant: (question) =>
    IS_DEMO_MODE
      ? demoApi.askAssistant(question)
      : fetchApi('/ai/ask', { method: 'POST', body: JSON.stringify({ question }) }),

  // Maintenance
  getMaintenanceBenchmarks: () =>
    IS_DEMO_MODE ? demoApi.getMaintenanceBenchmarks() : fetchApi('/maintenance/benchmarks'),
  createBenchmark: (data) =>
    IS_DEMO_MODE
      ? demoApi.createBenchmark(data)
      : fetchApi('/maintenance/benchmarks', { method: 'POST', body: JSON.stringify(data) }),
  updateBenchmark: (id, data) =>
    IS_DEMO_MODE
      ? demoApi.updateBenchmark(id, data)
      : fetchApi(`/maintenance/benchmarks/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  getMaintenanceLogs: () =>
    IS_DEMO_MODE ? demoApi.getMaintenanceLogs() : fetchApi('/maintenance'),
  createMaintenanceLog: (data) =>
    IS_DEMO_MODE
      ? demoApi.createMaintenanceLog(data)
      : fetchApi('/maintenance', { method: 'POST', body: JSON.stringify(data) }),
  deleteMaintenanceLog: (id) =>
    IS_DEMO_MODE
      ? demoApi.deleteMaintenanceLog(id)
      : fetchApi(`/maintenance/${id}`, { method: 'DELETE' }),

  // Fuel
  getFuelLogs: () =>
    IS_DEMO_MODE ? demoApi.getFuelLogs() : fetchApi('/fuel'),
  createFuelLog: (data) =>
    IS_DEMO_MODE
      ? demoApi.createFuelLog(data)
      : fetchApi('/fuel', { method: 'POST', body: JSON.stringify(data) }),
  deleteFuelLog: (id) =>
    IS_DEMO_MODE
      ? demoApi.deleteFuelLog(id)
      : fetchApi(`/fuel/${id}`, { method: 'DELETE' }),

  // Audit Execution
  getAuditResults: () =>
    IS_DEMO_MODE ? demoApi.getAuditResults() : fetchApi('/audit/results'),
  runBillingAudit: (shipmentId) =>
    IS_DEMO_MODE
      ? demoApi.runBillingAudit(shipmentId)
      : fetchApi(`/audit/billing?shipment_id=${shipmentId}`, { method: 'POST' }),
  runMaintenanceAudit: (repairId) =>
    IS_DEMO_MODE
      ? demoApi.runMaintenanceAudit(repairId)
      : fetchApi(`/audit/maintenance?repair_id=${repairId}`, { method: 'POST' }),
  runFuelAudit: (fuelLogId) =>
    IS_DEMO_MODE
      ? demoApi.runFuelAudit(fuelLogId)
      : fetchApi(`/audit/fuel?fuel_log_id=${fuelLogId}`, { method: 'POST' }),

  // Alerts
  getAlerts: () =>
    IS_DEMO_MODE ? demoApi.getAlerts() : fetchApi('/alerts'),
  getAlert: (id) =>
    IS_DEMO_MODE ? demoApi.getAlert(id) : fetchApi(`/alerts/${id}`),
  updateAlertStatus: (id, status) =>
    IS_DEMO_MODE
      ? demoApi.updateAlertStatus(id, status)
      : fetchApi(`/alerts/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }),

  // Action Cases
  getActionCases: () =>
    IS_DEMO_MODE ? demoApi.getActionCases() : fetchApi('/action-cases'),
  getActionCase: (id) =>
    IS_DEMO_MODE ? demoApi.getActionCase(id) : fetchApi(`/action-cases/${id}`),
  createActionCase: (data) =>
    IS_DEMO_MODE
      ? demoApi.createActionCase(data)
      : fetchApi('/action-cases', { method: 'POST', body: JSON.stringify(data) }),
  updateActionCase: (id, data) =>
    IS_DEMO_MODE
      ? demoApi.updateActionCase(id, data)
      : fetchApi(`/action-cases/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteActionCase: (id) =>
    IS_DEMO_MODE
      ? demoApi.deleteActionCase(id)
      : fetchApi(`/action-cases/${id}`, { method: 'DELETE' }),

  // Driver Portal APIs
  getDriverProfile: (driverId = 2) =>
    IS_DEMO_MODE
      ? demoApi.getDriverProfile(driverId)
      : fetchApi('/driver/me', { headers: { 'X-Driver-ID': String(driverId) } }),
  getDriverHistory: (driverId = 2) =>
    IS_DEMO_MODE
      ? demoApi.getDriverHistory(driverId)
      : fetchApi('/driver/history', { headers: { 'X-Driver-ID': String(driverId) } }),
  submitDriverFuel: (data, driverId = 2) =>
    IS_DEMO_MODE
      ? demoApi.submitDriverFuel(data, driverId)
      : fetchApi('/driver/fuel', {
          method: 'POST',
          body: JSON.stringify(data),
          headers: { 'X-Driver-ID': String(driverId) },
        }),
  submitDriverRepair: (data, driverId = 2) =>
    IS_DEMO_MODE
      ? demoApi.submitDriverRepair(data, driverId)
      : fetchApi('/driver/repair', {
          method: 'POST',
          body: JSON.stringify(data),
          headers: { 'X-Driver-ID': String(driverId) },
        }),

  // Documents Upload
  uploadDocument: async (file, docType = 'general') => {
    if (IS_DEMO_MODE) {
      return demoApi.uploadDocument(file, docType);
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('doc_type', docType);

    const res = await fetch('/api/documents/upload', {
      method: 'POST',
      body: formData,
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'Upload failed');
    }
    return res.json();
  },
};
