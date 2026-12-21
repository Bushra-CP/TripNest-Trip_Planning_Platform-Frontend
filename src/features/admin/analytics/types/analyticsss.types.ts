export type DateRangeKey = "today" | "7d" | "30d" | "6m" | "1y" | "custom";

export interface AnalyticsDataset {
  overview: {
    totalUsers: string;
    totalUsersDelta: string;
    activeUsers: string;
    activeUsersDelta: string;
    totalTrips: string;
    totalTripsDelta: string;
    aiItineraries: string;
    aiItinerariesDelta: string;
    totalTripTales: string;
    totalTripTalesDelta: string;
    totalRevenue: string;
    totalRevenueDelta: string;
  };
  registrationTrends: { label: string; signups: number }[];
  tripsOverTime: { label: string; trips: number }[];
  tripTalesTrends: { label: string; stories: number }[];
  reportsOverTime: { label: string; reports: number }[];
  revenueTrends: { month: string; current: number; previous: number }[];
}

export const DATASETS: Record<DateRangeKey, AnalyticsDataset> = {
  today: {
    overview: {
      totalUsers: "48,920",
      totalUsersDelta: "+2.1% vs prev period",
      activeUsers: "4,820",
      activeUsersDelta: "+5.4% vs prev period",
      totalTrips: "640",
      totalTripsDelta: "+12.0% vs prev period",
      aiItineraries: "512",
      aiItinerariesDelta: "+19.3% vs prev period",
      totalTripTales: "284",
      totalTripTalesDelta: "+8.2% vs prev period",
      totalRevenue: "₹84,200",
      totalRevenueDelta: "+11.5% vs prev period",
    },
    registrationTrends: [
      { label: "00:00", signups: 12 },
      { label: "04:00", signups: 18 },
      { label: "08:00", signups: 45 },
      { label: "12:00", signups: 78 },
      { label: "16:00", signups: 92 },
      { label: "20:00", signups: 64 },
    ],
    tripsOverTime: [
      { label: "00:00", trips: 40 },
      { label: "06:00", trips: 110 },
      { label: "12:00", trips: 240 },
      { label: "18:00", trips: 250 },
    ],
    tripTalesTrends: [
      { label: "00:00", stories: 15 },
      { label: "06:00", stories: 42 },
      { label: "12:00", stories: 98 },
      { label: "18:00", stories: 129 },
    ],
    reportsOverTime: [
      { label: "00:00", reports: 2 },
      { label: "06:00", reports: 4 },
      { label: "12:00", reports: 5 },
      { label: "18:00", reports: 3 },
    ],
    revenueTrends: [
      { month: "Oct", current: 14, previous: 11 },
      { month: "Nov", current: 16.5, previous: 13 },
      { month: "Dec", current: 20, previous: 15.5 },
      { month: "Jan", current: 18.2, previous: 14.5 },
      { month: "Feb", current: 22.8, previous: 18 },
      { month: "Mar", current: 26.5, previous: 20.5 },
    ],
  },

  "7d": {
    overview: {
      totalUsers: "48,920",
      totalUsersDelta: "+6.4% vs prev period",
      activeUsers: "18,240",
      activeUsersDelta: "+7.2% vs prev period",
      totalTrips: "4,920",
      totalTripsDelta: "+14.8% vs prev period",
      aiItineraries: "3,890",
      aiItinerariesDelta: "+21.0% vs prev period",
      totalTripTales: "2,110",
      totalTripTalesDelta: "+9.5% vs prev period",
      totalRevenue: "₹6,12,800",
      totalRevenueDelta: "+13.2% vs prev period",
    },
    registrationTrends: [
      { label: "Mon", signups: 120 },
      { label: "Tue", signups: 145 },
      { label: "Wed", signups: 132 },
      { label: "Thu", signups: 168 },
      { label: "Fri", signups: 190 },
      { label: "Sat", signups: 225 },
      { label: "Sun", signups: 210 },
    ],
    tripsOverTime: [
      { label: "Mon", trips: 580 },
      { label: "Wed", trips: 710 },
      { label: "Fri", trips: 890 },
      { label: "Sun", trips: 960 },
    ],
    tripTalesTrends: [
      { label: "Mon", stories: 240 },
      { label: "Wed", stories: 310 },
      { label: "Fri", stories: 420 },
      { label: "Sun", stories: 490 },
    ],
    reportsOverTime: [
      { label: "Mon", reports: 14 },
      { label: "Wed", reports: 11 },
      { label: "Fri", reports: 16 },
      { label: "Sun", reports: 9 },
    ],
    revenueTrends: [
      { month: "Oct", current: 14, previous: 11 },
      { month: "Nov", current: 16.5, previous: 13 },
      { month: "Dec", current: 20, previous: 15.5 },
      { month: "Jan", current: 18.2, previous: 14.5 },
      { month: "Feb", current: 22.8, previous: 18 },
      { month: "Mar", current: 26.5, previous: 20.5 },
    ],
  },

  "30d": {
    overview: {
      totalUsers: "48,920",
      totalUsersDelta: "+14.2% vs prev period",
      activeUsers: "31,450",
      activeUsersDelta: "+9.8% vs prev period",
      totalTrips: "19,840",
      totalTripsDelta: "+18.5% vs prev period",
      aiItineraries: "15,620",
      aiItinerariesDelta: "+24.1% vs prev period",
      totalTripTales: "8,430",
      totalTripTalesDelta: "+11.4% vs prev period",
      totalRevenue: "₹24,85,400",
      totalRevenueDelta: "+16.7% vs prev period",
    },
    registrationTrends: [
      { label: "Day 1", signups: 58 },
      { label: "Day 6", signups: 96 },
      { label: "Day 11", signups: 118 },
      { label: "Day 16", signups: 142 },
      { label: "Day 21", signups: 168 },
      { label: "Day 26", signups: 186 },
      { label: "Day 30", signups: 198 },
    ],
    tripsOverTime: [
      { label: "Wk 1", trips: 3100 },
      { label: "Wk 2", trips: 4200 },
      { label: "Wk 3", trips: 4950 },
      { label: "Wk 4", trips: 6100 },
    ],
    tripTalesTrends: [
      { label: "Wk 1", stories: 420 },
      { label: "Wk 2", stories: 580 },
      { label: "Wk 3", stories: 690 },
      { label: "Wk 4", stories: 840 },
    ],
    reportsOverTime: [
      { label: "Day 1", reports: 18 },
      { label: "Day 8", reports: 12 },
      { label: "Day 15", reports: 16 },
      { label: "Day 22", reports: 11 },
      { label: "Day 30", reports: 9 },
    ],
    revenueTrends: [
      { month: "Oct", current: 14, previous: 11 },
      { month: "Nov", current: 16.5, previous: 13 },
      { month: "Dec", current: 20, previous: 15.5 },
      { month: "Jan", current: 18.2, previous: 14.5 },
      { month: "Feb", current: 22.8, previous: 18 },
      { month: "Mar", current: 26.5, previous: 20.5 },
    ],
  },

  "6m": {
    overview: {
      totalUsers: "48,920",
      totalUsersDelta: "+34.8% vs prev period",
      activeUsers: "41,120",
      activeUsersDelta: "+22.4% vs prev period",
      totalTrips: "1,08,400",
      totalTripsDelta: "+29.1% vs prev period",
      aiItineraries: "86,200",
      aiItinerariesDelta: "+41.2% vs prev period",
      totalTripTales: "42,600",
      totalTripTalesDelta: "+19.8% vs prev period",
      totalRevenue: "₹1,18,00,000",
      totalRevenueDelta: "+28.4% vs prev period",
    },
    registrationTrends: [
      { label: "Oct", signups: 3200 },
      { label: "Nov", signups: 4100 },
      { label: "Dec", signups: 5300 },
      { label: "Jan", signups: 4900 },
      { label: "Feb", signups: 6100 },
      { label: "Mar", signups: 7200 },
    ],
    tripsOverTime: [
      { label: "Oct", trips: 12400 },
      { label: "Nov", trips: 15200 },
      { label: "Dec", trips: 19800 },
      { label: "Jan", trips: 18100 },
      { label: "Feb", trips: 20900 },
      { label: "Mar", trips: 22000 },
    ],
    tripTalesTrends: [
      { label: "Oct", stories: 4800 },
      { label: "Nov", stories: 5600 },
      { label: "Dec", stories: 7900 },
      { label: "Jan", stories: 7100 },
      { label: "Feb", stories: 8200 },
      { label: "Mar", stories: 9000 },
    ],
    reportsOverTime: [
      { label: "Oct", reports: 290 },
      { label: "Nov", reports: 310 },
      { label: "Dec", reports: 380 },
      { label: "Jan", reports: 320 },
      { label: "Feb", reports: 295 },
      { label: "Mar", reports: 270 },
    ],
    revenueTrends: [
      { month: "Oct", current: 14, previous: 11 },
      { month: "Nov", current: 16.5, previous: 13 },
      { month: "Dec", current: 20, previous: 15.5 },
      { month: "Jan", current: 18.2, previous: 14.5 },
      { month: "Feb", current: 22.8, previous: 18 },
      { month: "Mar", current: 26.5, previous: 20.5 },
    ],
  },

  "1y": {
    overview: {
      totalUsers: "48,920",
      totalUsersDelta: "+64.0% vs prev period",
      activeUsers: "44,800",
      activeUsersDelta: "+48.2% vs prev period",
      totalTrips: "2,14,500",
      totalTripsDelta: "+52.7% vs prev period",
      aiItineraries: "1,68,900",
      aiItinerariesDelta: "+71.4% vs prev period",
      totalTripTales: "84,300",
      totalTripTalesDelta: "+39.1% vs prev period",
      totalRevenue: "₹2,42,60,000",
      totalRevenueDelta: "+44.5% vs prev period",
    },
    registrationTrends: [
      { label: "Q1", signups: 8400 },
      { label: "Q2", signups: 11200 },
      { label: "Q3", signups: 13800 },
      { label: "Q4", signups: 15520 },
    ],
    tripsOverTime: [
      { label: "Q1", trips: 38000 },
      { label: "Q2", trips: 49000 },
      { label: "Q3", trips: 58500 },
      { label: "Q4", trips: 69000 },
    ],
    tripTalesTrends: [
      { label: "Q1", stories: 14200 },
      { label: "Q2", stories: 19400 },
      { label: "Q3", stories: 23800 },
      { label: "Q4", stories: 26900 },
    ],
    reportsOverTime: [
      { label: "Q1", reports: 840 },
      { label: "Q2", reports: 920 },
      { label: "Q3", reports: 880 },
      { label: "Q4", reports: 790 },
    ],
    revenueTrends: [
      { month: "Oct", current: 14, previous: 11 },
      { month: "Nov", current: 16.5, previous: 13 },
      { month: "Dec", current: 20, previous: 15.5 },
      { month: "Jan", current: 18.2, previous: 14.5 },
      { month: "Feb", current: 22.8, previous: 18 },
      { month: "Mar", current: 26.5, previous: 20.5 },
    ],
  },

  custom: {
    overview: {
      totalUsers: "48,920",
      totalUsersDelta: "+14.2% vs prev period",
      activeUsers: "31,450",
      activeUsersDelta: "+9.8% vs prev period",
      totalTrips: "19,840",
      totalTripsDelta: "+18.5% vs prev period",
      aiItineraries: "15,620",
      aiItinerariesDelta: "+24.1% vs prev period",
      totalTripTales: "8,430",
      totalTripTalesDelta: "+11.4% vs prev period",
      totalRevenue: "₹24,85,400",
      totalRevenueDelta: "+16.7% vs prev period",
    },
    registrationTrends: [
      { label: "Day 1", signups: 58 },
      { label: "Day 6", signups: 96 },
      { label: "Day 11", signups: 118 },
      { label: "Day 16", signups: 142 },
      { label: "Day 21", signups: 168 },
      { label: "Day 26", signups: 186 },
      { label: "Day 30", signups: 198 },
    ],
    tripsOverTime: [
      { label: "Wk 1", trips: 3100 },
      { label: "Wk 2", trips: 4200 },
      { label: "Wk 3", trips: 4950 },
      { label: "Wk 4", trips: 6100 },
    ],
    tripTalesTrends: [
      { label: "Wk 1", stories: 420 },
      { label: "Wk 2", stories: 580 },
      { label: "Wk 3", stories: 690 },
      { label: "Wk 4", stories: 840 },
    ],
    reportsOverTime: [
      { label: "Day 1", reports: 18 },
      { label: "Day 8", reports: 12 },
      { label: "Day 15", reports: 16 },
      { label: "Day 22", reports: 11 },
      { label: "Day 30", reports: 9 },
    ],
    revenueTrends: [
      { month: "Oct", current: 14, previous: 11 },
      { month: "Nov", current: 16.5, previous: 13 },
      { month: "Dec", current: 20, previous: 15.5 },
      { month: "Jan", current: 18.2, previous: 14.5 },
      { month: "Feb", current: 22.8, previous: 18 },
      { month: "Mar", current: 26.5, previous: 20.5 },
    ],
  },
};

export const POPULAR_DESTINATIONS = [
  { name: "Munnar", count: 3420, color: "#15803D" },
  { name: "Wayanad", count: 2980, color: "#15803D" },
  { name: "Alleppey", count: 2610, color: "#15803D" },
  { name: "Hampi", count: 2190, color: "#1D4ED8" },
  { name: "Coorg", count: 1940, color: "#1D4ED8" },
  { name: "Goa", count: 1780, color: "#64748B" },
];

export const TRAVEL_MODES = [
  { name: "Private Vehicle", value: 46, color: "#15803D" },
  { name: "Train", value: 24, color: "#1D4ED8" },
  { name: "Flight", value: 18, color: "#22C55E" },
  { name: "Bus", value: 12, color: "#64748B" },
];

export const USER_STATUS_DATA = [
  { name: "Active Users", value: 31450, color: "#15803D" },
  { name: "Blocked Users", value: 420, color: "#DC2626" },
];

export const REPORT_STATUS_DATA = [
  { name: "Resolved", value: 268, color: "#15803D" },
  { name: "Pending", value: 28, color: "#DC2626" },
  { name: "Rejected", value: 46, color: "#64748B" },
];

export const REPORT_REASONS = [
  { reason: "Spam", count: 124, color: "#DC2626" },
  { reason: "False Information", count: 88, color: "#1D4ED8" },
  { reason: "Inappropriate Content", count: 64, color: "#64748B" },
  { reason: "Harassment", count: 42, color: "#DC2626" },
  { reason: "Copyright", count: 24, color: "#64748B" },
];

export const POPULAR_TRIPTALES = [
  {
    title: "Misty Mornings in ...",
    author: "@ananya_travels",
    likes: "4.8K",
    comments: 612,
  },
  {
    title: "Backwaters & Hou...",
    author: "@rohan_k",
    likes: "3.9K",
    comments: 485,
  },
  {
    title: "Hampi Boulders & ...",
    author: "@vikram_solo",
    likes: "3.2K",
    comments: 340,
  },
];

export const REPORTED_POSTS = [
  {
    title: "Promo: Cheap Goa Vi...",
    reason: "Spam / Commercial",
    reports: "18 reports",
  },
  {
    title: "Unverified Wayanad ...",
    reason: "False Information",
    reports: "12 reports",
  },
  {
    title: "Coorg Homestay Revi...",
    reason: "Harassment",
    reports: "9 reports",
  },
];
