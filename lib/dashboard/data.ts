export type MemberStatus = "living" | "deceased";

export type FamilyMember = {
  id: string;
  name: string;
  relationship: string;
  birthYear: number;
  birthPlace: string;
  status: MemberStatus;
  addedAt: string;
};

export type RecentActivity = {
  id: string;
  member: string;
  action: string;
  detail: string;
  date: string;
};

export const overviewStats = [
  { label: "Members", value: "147", change: "+8", trend: "up" as const },
  { label: "Generations", value: "6", change: "+1", trend: "up" as const },
  { label: "Photos", value: "342", change: "+24", trend: "up" as const },
  { label: "Stories", value: "58", change: "+5", trend: "up" as const },
];

export const growthChartData = [
  { month: "Jan", members: 42, stories: 12 },
  { month: "Feb", members: 58, stories: 18 },
  { month: "Mar", members: 71, stories: 24 },
  { month: "Apr", members: 96, stories: 35 },
  { month: "May", members: 128, stories: 48 },
  { month: "Jun", members: 147, stories: 58 },
];

export const familyMembers: FamilyMember[] = [
  {
    id: "MBR-001",
    name: "Margaret Chen",
    relationship: "Grandmother",
    birthYear: 1942,
    birthPlace: "Taipei, Taiwan",
    status: "deceased",
    addedAt: "2026-05-24T09:12:00Z",
  },
  {
    id: "MBR-002",
    name: "David Chen",
    relationship: "Father",
    birthYear: 1968,
    birthPlace: "San Francisco, CA",
    status: "living",
    addedAt: "2026-05-24T08:45:00Z",
  },
  {
    id: "MBR-003",
    name: "Maria Rodriguez",
    relationship: "Mother",
    birthYear: 1970,
    birthPlace: "Mexico City, Mexico",
    status: "living",
    addedAt: "2026-05-23T18:20:00Z",
  },
  {
    id: "MBR-004",
    name: "James Chen",
    relationship: "Grandfather",
    birthYear: 1938,
    birthPlace: "Taipei, Taiwan",
    status: "deceased",
    addedAt: "2026-05-23T14:05:00Z",
  },
  {
    id: "MBR-005",
    name: "Sofia Chen-Rodriguez",
    relationship: "Sister",
    birthYear: 1998,
    birthPlace: "Los Angeles, CA",
    status: "living",
    addedAt: "2026-05-23T11:30:00Z",
  },
  {
    id: "MBR-006",
    name: "Carlos Rodriguez",
    relationship: "Uncle",
    birthYear: 1965,
    birthPlace: "Mexico City, Mexico",
    status: "living",
    addedAt: "2026-05-22T16:55:00Z",
  },
];

export const recentActivity: RecentActivity[] = [
  {
    id: "ACT-01",
    member: "Sarah Chen",
    action: "Added family member",
    detail: "Added Margaret Chen (grandmother)",
    date: "2026-05-24",
  },
  {
    id: "ACT-02",
    member: "Marcus Webb",
    action: "Uploaded photos",
    detail: "12 photos added to Webb family album",
    date: "2026-05-23",
  },
  {
    id: "ACT-03",
    member: "Elena Rodriguez",
    action: "Wrote a story",
    detail: '"How Grandpa came to America"',
    date: "2026-05-22",
  },
];

export const generationBreakdown = [
  { generation: "1st (Great-grandparents)", count: 8, decade: "1900s–1920s" },
  { generation: "2nd (Grandparents)", count: 16, decade: "1930s–1950s" },
  { generation: "3rd (Parents)", count: 32, decade: "1960s–1980s" },
  { generation: "4th (You)", count: 48, decade: "1980s–2000s" },
  { generation: "5th (Children)", count: 28, decade: "2000s–2020s" },
  { generation: "6th (Grandchildren)", count: 15, decade: "2020s+" },
];
