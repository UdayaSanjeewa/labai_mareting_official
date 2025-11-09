export interface DeliveryArea {
  id: number;
  name: string;
  dates: string[];
  subLocations: string[];
}

export const deliveryAreas: DeliveryArea[] = [
  {
    id: 1,
    name: "Colombo",
    dates: ["Monday", "Wednesday", "Friday"],
    subLocations: ["Piliyandala", "Madapatha", "Kesbawa", "Papiliyana"]
  },
  {
    id: 2,
    name: "Gampaha",
    dates: ["Tuesday", "Thursday"],
    subLocations: ["Negombo", "Katunayake", "Ja-Ela", "Ragama"]
  },
  {
    id: 3,
    name: "Kandy",
    dates: ["Monday", "Thursday"],
    subLocations: ["Peradeniya", "Katugastota", "Gatambe", "Ampitiya"]
  },
  {
    id: 4,
    name: "Kalutara",
    dates: ["Wednesday", "Saturday"],
    subLocations: ["Panadura", "Wadduwa", "Kalutara North", "Matugama"]
  },
  {
    id: 5,
    name: "Kurunegala",
    dates: ["Friday"],
    subLocations: ["Pannala", "Kuliyapitiya", "Narammala", "Maspotha"]
  }
];
