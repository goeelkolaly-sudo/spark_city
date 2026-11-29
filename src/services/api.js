const BASE_URL = "http://localhost:8000/api";

async function request(endpoint, options = {}, fallbackData = null) {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.warn(`[API Offline - Using Simulated Data] ${endpoint}:`, error.message);
    return fallbackData;
  }
}

export const cityApi = {
  // 1. Dashboard Telemetry
  getDashboardData: () =>
    request("/dashboard", {}, {
      trafficFlow: Math.floor(Math.random() * (96 - 86 + 1)) + 86,
      airQuality: "Good",
      wasteLevel: 68,
      energyBars: Array.from({ length: 18 }, (_, i) => ({
        h: Math.floor(Math.random() * 80) + 20,
        muted: i >= 11,
      })),
    }),

  // 2. Smart Traffic
  setTrafficEmergency: (isActive) =>
    request("/traffic/emergency", {
      method: "POST",
      body: JSON.stringify({ emergency_mode: isActive }),
    }, { success: true, emergency_mode: isActive }),

  // 3. Waste Management
  dispatchWasteTruck: () =>
    request("/waste/dispatch-truck", {
      method: "POST",
    }, { success: true, newLevel: 15 }),

  // 4. Smart Irrigation
  toggleIrrigationZone: (zoneId, state) =>
    request(`/irrigation/zones/${zoneId}`, {
      method: "PATCH",
      body: JSON.stringify({ active: state }),
    }, { success: true, zoneId, active: state }),

  // 5. Parking Gates
  toggleParkingGate: (gateType, isOpen) =>
    request(`/parking/gates/${gateType}`, {
      method: "POST",
      body: JSON.stringify({ open: isOpen }),
    }, { success: true, gateType, open: isOpen }),

  // 6. Emergency Reporting
  reportEmergency: (payload) =>
    request("/emergency/report", {
      method: "POST",
      body: JSON.stringify(payload),
    }, { success: true, id: Date.now(), ...payload }),
};