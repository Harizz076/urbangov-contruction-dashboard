export const AGENCIES = Object.freeze([
    { id: "ghmc", name: "GHMC", fullName: "Greater Hyderabad Municipal Corporation" },
    { id: "hmda", name: "HMDA", fullName: "Hyderabad Metropolitan Development Authority" },
    { id: "hmwssb", name: "HMWSSB", fullName: "Hyderabad Metro Water Supply" },
]);

export const PROJECTS = Object.freeze([
    {
        id: "PRJ-001",
        title: "Jubilee Hills Road Widening",
        agencyId: "ghmc",
        status: "active",
        alertLevel: "high",
        startDate: "2026-03-15",
        endDate: "2026-07-30",
        lat: 17.4318,
        lng: 78.4102,
        region: "Jubilee Hills",
        ward: "Ward 97",
        description: "Major road widening project replacing pavements and adding lanes to alleviate traffic.",
        affectedRoads: ["Road No. 36", "Road No. 45"],
        updates: [
            { date: "2026-04-10", note: "Phase 1 complete. Lane closures continue on Road 36." },
        ],
        sourceUrl: "https://ghmc.gov.in/notices/prj001",
        sourceType: "HTML",
    },
    {
        id: "PRJ-002",
        title: "Banjara Hills Water Pipe Repair",
        agencyId: "hmwssb",
        status: "upcoming",
        alertLevel: "medium",
        startDate: "2026-05-01",
        endDate: "2026-05-15",
        lat: 17.4147,
        lng: 78.4326,
        region: "Banjara Hills",
        ward: "Ward 93",
        description: "Emergency pipeline repair affecting water pressure and causing isolated lane closures.",
        affectedRoads: ["Road No. 1", "Road No. 12"],
        updates: [],
        sourceUrl: "https://hyderabadwater.gov.in/prj002",
        sourceType: "HTML",
    },
    {
        id: "PRJ-003",
        title: "Metro Expansion Phase III",
        agencyId: "hmda",
        status: "completed",
        alertLevel: null,
        startDate: "2025-01-10",
        endDate: "2026-01-20",
        lat: 17.4474,
        lng: 78.3762,
        region: "Madhapur",
        ward: "Ward 104",
        description: "Completion of Metro Corridor 2 extension with elevated track segments.",
        affectedRoads: ["Hitech City Main Road"],
        updates: [
            { date: "2026-01-15", note: "Final inspections cleared." }
        ],
        sourceUrl: "https://hmda.gov.in/metro3",
        sourceType: "PDF",
    }
]);

export const MOCK_ALERTS = Object.freeze([
    {
        id: "ALT-001",
        projectId: "PRJ-001",
        type: "new_project",
        severity: "high",
        message: "New major road widening project started in Jubilee Hills affecting Road 36 & 45.",
        timestamp: "2026-04-18T09:00:00Z",
        sent: false,
    },
    {
        id: "ALT-002",
        projectId: "PRJ-002",
        type: "road_closure",
        severity: "medium",
        message: "Upcoming lane closures on Road 1 Banjara Hills due to HMWSSB repair work.",
        timestamp: "2026-04-20T11:00:00Z",
        sent: false,
    }
]);

export const MOCK_SUBSCRIBERS = Object.freeze([
    {
        chatId: "1234567890",
        name: "Ravi K.",
        area: "Jubilee Hills",
        subscribedAt: "2026-04-01T10:00:00Z",
    },
    {
        chatId: "0987654321",
        name: "Priya S.",
        area: "Banjara Hills",
        subscribedAt: "2026-04-05T14:30:00Z",
    }
]);
