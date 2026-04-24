export const AGENCIES = Object.freeze([
    { id: "ghmc", name: "GHMC", fullName: "Greater Hyderabad Municipal Corporation" },
    { id: "hmda", name: "HMDA", fullName: "Hyderabad Metropolitan Development Authority" },
    { id: "hmwssb", name: "HMWSSB", fullName: "Hyderabad Metro Water Supply" },
]);

export const HYDERABAD_REGIONS = Object.freeze([
    "Gachibowli", "Hitech City", "Kondapur", "Kukatpally", "Miyapur",
    "Ameerpet", "Begumpet", "Secunderabad", "LB Nagar", "Dilsukhnagar",
    "Uppal", "Shamshabad", "Kompally", "Nallagandla", "Financial District",
    "Jubilee Hills", "Banjara Hills", "Madhapur"
]);

export const PROJECTS = Object.freeze([
    {
        id: "PRJ-007",
        title: "IIIT Junction Multi-Level Flyovers",
        agencyId: "ghmc",
        status: "active",
        alertLevel: "high",
        startDate: "2026-02-15",
        endDate: "2028-05-31",
        lat: 17.4401,
        lng: 78.3489,
        region: "Gachibowli",
        ward: "Ward 105",
        description: "Construction of three flyovers and an underpass at IIIT Junction to decongest the IT corridor and improve signal-free movement.",
        affectedRoads: ["ISB Road", "DLF Road", "Gachibowli Stadium Road"],
        updates: [
            { date: "2026-04-14", note: "Foundation and early civil works reported underway." }
        ],
        sourceUrl: "https://telanganatoday.com/hyderabads-iiit-h-junction-to-get-3-flyovers-underpass-to-ease-traffic",
        sourceType: "HTML",
    },
    {
        id: "PRJ-008",
        title: "IIIT Junction Traffic Diversions",
        agencyId: "cyberabad-police",
        status: "active",
        alertLevel: "high",
        startDate: "2026-04-08",
        endDate: "2027-04-07",
        lat: 17.4401,
        lng: 78.3489,
        region: "Gachibowli",
        ward: "Ward 105",
        description: "Traffic diversions and regulations around IIIT Junction for flyover construction and corridor management.",
        affectedRoads: ["ISB Road", "DLF Road", "Gachibowli Stadium Road"],
        updates: [
            { date: "2026-04-07", note: "Traffic advisory issued for major diversions at IIIT Junction." }
        ],
        sourceUrl: "https://www.newindianexpress.com/cities/hyderabad/2025/Mar/15/ghmc-to-build-flyovers-at-iiit-khajaguda-junction",
        sourceType: "HTML",
    },
    {
        id: "PRJ-009",
        title: "Khajaguda Junction Flyover  ",
        agencyId: "ghmc",
        status: "active",
        alertLevel: "high",
        startDate: "2026-02-07",
        endDate: "2028-05-31",
        lat: 17.4219,
        lng: 78.3515,
        region: "Khajaguda",
        ward: "Ward 112",
        description: "Flyover and grade-separator works planned to improve movement between Gachibowli, Khajaguda, and nearby IT roads.",
        affectedRoads: ["Khajaguda Road", "Financial District road links", "Gachibowli approach roads"],
        updates: [
            { date: "2026-02-07", note: "Included in GHMC’s flyover   for the western IT corridor." }
        ],
        sourceUrl: "https://www.newindianexpress.com/cities/hyderabad/2025/Mar/15/ghmc-to-build-flyovers-at-iiit-khajaguda-junction",
        sourceType: "HTML",
    },
    {
        id: "PRJ-010",
        title: "Gachibowli Road Widening  ",
        agencyId: "ghmc",
        status: "active",
        alertLevel: "high",
        startDate: "2026-05-01",
        endDate: "2027-12-31",
        lat: 17.4338,
        lng: 78.3472,
        region: "Gachibowli",
        ward: "Ward 105",
        description: "Road widening and junction improvements in and around Gachibowli to support the growing traffic load near IIIT and Financial District.",
        affectedRoads: ["Gachibowli Junction", "ISB Road", "DLF Road"],
        updates: [
            { date: "2026-02-24", note: "Reported as part of GHMC fast-tracked road and flyover  ." }
        ],
        sourceUrl: "https://newsnownation.com/ghmc-fast-tracks-gachibowli-road-widening-and-flyover-projects-to-decongest-it-corridor/",
        sourceType: "HTML",
    },
    {
        id: "PRJ-011",
        title: "Wipro Junction Flyover  ",
        agencyId: "ghmc",
        status: "active",
        alertLevel: "high",
        startDate: "2026-02-07",
        endDate: "2028-05-31",
        lat: 17.4284,
        lng: 78.3431,
        region: "Gachibowli",
        ward: "Ward 112",
        description: "Flyover work near Wipro Junction aimed at easing peak-hour congestion in the western IT corridor.",
        affectedRoads: ["Wipro Circle", "Khajaguda Road", "Financial District access roads"],
        updates: [
            { date: "2026-02-07", note: "Earth excavation and pillar works reported for the junction  ." }
        ],
        sourceUrl: "https://www.newindianexpress.com/cities/hyderabad/2025/Mar/15/ghmc-to-build-flyovers-at-iiit-khajaguda-junction",
        sourceType: "HTML",
    },
    {
        id: "PRJ-012",
        title: "ISB Road to DLF Flyover Link",
        agencyId: "ghmc",
        status: "active",
        alertLevel: "high",
        startDate: "2026-02-24",
        endDate: "2028-05-31",
        lat: 17.4332,
        lng: 78.3438,
        region: "Gachibowli",
        ward: "Ward 112",
        description: "Flyover linkage connecting ISB Road and DLF Road as part of the larger Gachibowli decongestion plan.",
        affectedRoads: ["ISB Road", "DLF Road"],
        updates: [
            { date: "2026-02-24", note: "Project details reported as part of GHMC’s fast-tracked corridor  ." }
        ],
        sourceUrl: "https://newsnownation.com/ghmc-fast-tracks-gachibowli-road-widening-and-flyover-projects-to-decongest-it-corridor/",
        sourceType: "HTML",
    },
    {
        id: "PRJ-013",
        title: "Shilpa Layout Elevated Corridor",
        agencyId: "hmda",
        status: "active",
        alertLevel: "high",
        startDate: "2026-01-20",
        endDate: "2028-03-31",
        lat: 17.4152,
        lng: 78.3437,
        region: "Gachibowli",
        ward: "Ward 112",
        description: "Elevated corridor project intended to provide signal-free access from the western city core to the ORR near Gachibowli.",
        affectedRoads: ["Shilpa Layout Road", "ORR access roads", "Mehdipatnam–Gachibowli radial road"],
        updates: [
            { date: "2026-01-21", note: "Administrative sanction and phase planning reported." }
        ],
        sourceUrl: "https://www.newindianexpress.com/cities/hyderabad/2026/Jan/22/hyderabad-gets-rs-2254-crore-road-infra-boost",
        sourceType: "HTML",
    },
    {
        id: "PRJ-014",
        title: "Lingampally Station RoB",
        agencyId: "ghmc",
        status: "upcoming",
        alertLevel: "medium",
        startDate: "2026-01-04",
        endDate: "2027-12-31",
        lat: 17.4991,
        lng: 78.3139,
        region: "Lingampally",
        ward: "Ward 107",
        description: "Road over bridge planned near Lingampally station to reduce congestion and improve connectivity toward the western corridor.",
        affectedRoads: ["Lingampally Station Road", "Gachibowli-BHEL corridor"],
        updates: [
            { date: "2026-01-04", note: "Project reported in The New Indian Express as a GHMC plan." }
        ],
        sourceUrl: "https://www.newindianexpress.com/cities/hyderabad/2026/Jan/05/ghmc-plans-rob-near-lingampally-station",
        sourceType: "HTML",
    },
    {
        id: "PRJ-015",
        title: "Cyberabad Commissionerate Road Widening",
        agencyId: "ghmc",
        status: "upcoming",
        alertLevel: "medium",
        startDate: "2026-03-01",
        endDate: "2027-09-30",
        lat: 17.4389,
        lng: 78.3491,
        region: "Gachibowli",
        ward: "Ward 112",
        description: "Widening of the approach road from the Cyberabad Commissionerate side to support the IIIT Junction and Gachibowli flyover network.",
        affectedRoads: ["Cyberabad Commissionerate Road", "Anjaiah Nagar Road"],
        updates: [
            { date: "2025-03-15", note: "Road widening mentioned in GHMC flyover planning coverage." }
        ],
        sourceUrl: "https://www.newindianexpress.com/cities/hyderabad/2025/Mar/15/ghmc-to-build-flyovers-at-iiit-khajaguda-junction",
        sourceType: "HTML",
    },
    {
        id: "PRJ-016",
        title: "Anjaiah Nagar to Ramky Tower Road Expansion",
        agencyId: "ghmc",
        status: "upcoming",
        alertLevel: "medium",
        startDate: "2026-03-01",
        endDate: "2027-09-30",
        lat: 17.4328,
        lng: 78.3462,
        region: "Gachibowli",
        ward: "Ward 112",
        description: "Expansion of the Anjaiah Nagar to Ramky Tower stretch to improve traffic flow toward the IT corridor.",
        affectedRoads: ["Anjaiah Nagar Road", "Ramky Tower Road"],
        updates: [
            { date: "2025-03-15", note: "Included in GHMC’s broader Gachibowli flyover and widening proposal." }
        ],
        sourceUrl: "https://www.newindianexpress.com/cities/hyderabad/2025/Mar/15/ghmc-to-build-flyovers-at-iiit-khajaguda-junction",
        sourceType: "HTML",
    },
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
