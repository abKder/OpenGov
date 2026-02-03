export const complaints = [
    {
        id: "TRK-2026-X892",
        title: "Broken Road on Mirpur 10 Circle",
        department: "Roads & Highways",
        status: "In Progress",
        submittedDate: "2026-02-01",
        location: "Mirpur 10, Dhaka",
        votes: 45,
        description: "The main road near the circle has developed large potholes causing traffic congestion.",
        updates: [
            { date: "2026-02-02", status: "Seen by Officer", note: "Inspector assigned for verification." },
            { date: "2026-02-03", status: "In Progress", note: "Repair work scheduled for tonight." }
        ]
    },
    {
        id: "TRK-2026-A112",
        title: "Bribery Demand at Land Office",
        department: "Land Ministry",
        status: "Pending",
        submittedDate: "2026-02-02",
        location: "Tejgaon Land Office",
        votes: 120,
        description: "Official asked for 5000 BDT extra for land mutation processing.",
        updates: []
    },
    {
        id: "TRK-2026-C334",
        title: "Street Lights Not Working",
        department: "DNCC",
        status: "Resolved",
        submittedDate: "2026-01-28",
        location: "Gulshan 1, Dhaka",
        votes: 12,
        description: "Street lights in Lane 4 have been out for a week.",
        updates: [
            { date: "2026-01-29", status: "In Progress", note: "Electricians dispatched." },
            { date: "2026-01-30", status: "Resolved", note: "Bulbs replaced. Lighting restored." }
        ]
    },
    {
        id: "TRK-2026-P551",
        title: "Delayed Passport Delivery",
        department: "Passport Office",
        status: "Pending",
        submittedDate: "2026-02-03",
        location: "Agargaon Passport Office",
        votes: 8,
        description: "Passport delivery is delayed by 2 months without valid reason.",
        updates: []
    },
    {
        id: "TRK-2026-W998",
        title: "Water Supply Contamination",
        department: "WASA",
        status: "In Progress",
        submittedDate: "2026-01-31",
        location: "Lalmatia, Dhaka",
        votes: 89,
        description: "Tap water has a foul smell and is yellowish in color.",
        updates: [
            { date: "2026-02-01", status: "Seen by Officer", note: "Water sample collected for testing." }
        ]
    }
];

export const departments = [
    "All Departments",
    "Roads & Highways",
    "Land Ministry",
    "DNCC",
    "Passport Office",
    "WASA",
    "Police"
];

export const statuses = [
    "All Status",
    "Pending",
    "In Progress",
    "Resolved",
    "Rejected"
];
