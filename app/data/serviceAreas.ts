export interface ServiceArea {
  id: string;
  name: string;
  fullAddress: string;
  lat: number;
  lng: number;
  pincode?: string;
  shortDesc?: string;
}

export const BASE_LOCATION = {
  address: "81, A Block, II Stage, Annapurneshwari Nagar, Bengaluru, Karnataka 560091",
  lat: 12.971,
  lng: 77.494,
  pincode: "560091",
};

export const BUSINESS_CATEGORIES = [
  "Auto repair shop (Primary)",
  "Mechanic",
  "Pest control service",
  "Auto electrical service",
];

export const SERVICE_AREAS: ServiceArea[] = [
  {
    id: "nagarbhavi-1st-stage",
    name: "Nagarbhavi 1st Stage, Kalyan Nagar",
    fullAddress: "Nagarbhavi 1st Stage, Govindaraja Nagar Ward, Kalyan Nagar, Bengaluru, Karnataka 560072, India",
    lat: 12.98,
    lng: 77.5113,
    pincode: "560072",
    shortDesc: "Govindaraja Nagar Ward, 560072",
  },
  {
    id: "rajajinagar",
    name: "Rajajinagar",
    fullAddress: "Rajajinagar, Bengaluru, Karnataka, India",
    lat: 12.9882,
    lng: 77.5549,
    shortDesc: "North-West Bengaluru residential & commercial",
  },
  {
    id: "vijayanagar",
    name: "Vijayanagar",
    fullAddress: "Vijayanagar, Bengaluru, Karnataka, India",
    lat: 12.9698,
    lng: 77.5307,
    shortDesc: "West Bengaluru central hub",
  },
  {
    id: "malleshwaram",
    name: "Malleshwaram",
    fullAddress: "Malleshwaram, Bengaluru, Karnataka, India",
    lat: 13.0097,
    lng: 77.5648,
    shortDesc: "North-West Bengaluru heritage locality",
  },
  {
    id: "sadashivanagar",
    name: "Sadashivanagar",
    fullAddress: "Sadashivanagar, Bengaluru, Karnataka, India",
    lat: 13.0104,
    lng: 77.5806,
    shortDesc: "North-West Bengaluru residential area",
  },
  {
    id: "chandra-layout",
    name: "Chandra Layout",
    fullAddress: "Chandra Layout, Bengaluru, Karnataka, India",
    lat: 12.959,
    lng: 77.5251,
    shortDesc: "Near Vijayanagar & Nagarbhavi",
  },
  {
    id: "basaveshwar-nagar",
    name: "Basaveshwar Nagar",
    fullAddress: "Basaveshwar Nagar, Bengaluru, Karnataka, India",
    lat: 12.9867,
    lng: 77.5386,
    shortDesc: "West Bengaluru residential layout",
  },
  {
    id: "nagarbhavi-2nd-stage",
    name: "2nd Stage, Nagarbhavi",
    fullAddress: "2nd Stage, Nagarbhavi, Bengaluru, Karnataka, India",
    lat: 12.9645,
    lng: 77.5085,
    shortDesc: "Near Annapurneshwari Nagar base",
  },
];
