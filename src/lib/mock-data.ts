export type Vehicle = {
  id: string;
  type: "Motorcycle" | "Sedan" | "Hatchback" | "SUV" | "4x4" | "Luxury" | "Van" | "Pickup";
  nickname: string;
  plate: string;
  color: string;
  emoji: string;
  basePrice: number;
};

export const vehicleTypes = [
  { type: "Motorcycle", emoji: "🏍️", basePrice: 50 },
  { type: "Sedan", emoji: "🚗", basePrice: 80 },
  { type: "Hatchback", emoji: "🚙", basePrice: 70 },
  { type: "SUV", emoji: "🚐", basePrice: 100 },
  { type: "4x4", emoji: "🛻", basePrice: 110 },
  { type: "Luxury", emoji: "🏎️", basePrice: 150 },
  { type: "Van", emoji: "🚚", basePrice: 130 },
  { type: "Pickup", emoji: "🛻", basePrice: 120 },
] as const;

export const services = [
  { id: "ext", name: "Exterior Wash", desc: "Body, wheels, windows", duration: "20 min", multiplier: 1, includes: ["Body wash", "Wheels", "Windows"] },
  { id: "int", name: "Interior Wash", desc: "Vacuum & dashboard", duration: "25 min", multiplier: 1.1, includes: ["Vacuum", "Dashboard", "Mats"] },
  { id: "full", name: "Full Wash", desc: "Inside & outside", duration: "45 min", multiplier: 1.6, includes: ["Exterior", "Interior", "Tire shine"] },
  { id: "special", name: "Lavage Spécial", desc: "Deep clean premium", duration: "60 min", multiplier: 1.9, includes: ["Full wash", "Wax", "Leather treatment"] },
  { id: "detail", name: "Premium Detailing", desc: "Showroom finish", duration: "120 min", multiplier: 3.2, includes: ["Polish", "Wax", "Engine bay", "Leather"] },
];

export type Offer = {
  id: string;
  name: string;
  rating: number;
  jobs: number;
  eta: number;
  price: number;
  distance: number;
  badges: string[];
  avatar: string;
};

export const mockOffers: Offer[] = [
  { id: "o1", name: "Karim B.", rating: 4.9, jobs: 312, eta: 12, price: 95, distance: 1.2, badges: ["Top Rated", "Pressure"], avatar: "KB" },
  { id: "o2", name: "Yassine A.", rating: 4.8, jobs: 187, eta: 18, price: 110, distance: 2.4, badges: ["Verified"], avatar: "YA" },
  { id: "o3", name: "Mehdi T.", rating: 5.0, jobs: 94, eta: 22, price: 130, distance: 3.1, badges: ["Premium"], avatar: "MT" },
];

export const trackingSteps = [
  { id: 1, label: "Request sent", time: "14:02" },
  { id: 2, label: "Washer accepted", time: "14:03" },
  { id: 3, label: "On the way", time: "14:05" },
  { id: 4, label: "Arrived", time: "—" },
  { id: 5, label: "Washing in progress", time: "—" },
  { id: 6, label: "Completed", time: "—" },
];
