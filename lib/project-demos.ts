const archive = "https://roundsimaging.com/galleries/nepal-peace-corp-photos/individual-contributors/";

export const rounds = [
  {
    image: "/demos/round-1.webp", alt: "A street in Pokhara with Machhapuchchhre in the distance",
    place: "Pokhara, Kaski", year: 1968, photographer: "Alan Fairbank",
    source: archive + "alan-fairbank/photos/AF_CS00052.jpg",
  },
  {
    image: "/demos/round-2.webp", alt: "Bhudhi Bikram Shah and his wife in Pipra Rajbara",
    place: "Pipra Rajbara, Rautahat", year: 1969, photographer: "Allen Davenport",
    source: archive + "allen-davenport/photos/AD_FB0001.jpg",
  },
];

export const bouquets = [
  { name: "Premium Bouquet 1", image: "/demos/premium.webp", price: 2600 },
  { name: "Red Rose Bouquet", image: "/demos/roses.webp", price: 3200 },
];

export const npr = (amount: number) => "NPR " + amount.toLocaleString("en-US");
