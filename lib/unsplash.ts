export const unsplashWork = {
  fashion: "/images/work-fashion.jpg",
  dental: "/images/work-dental.jpg",
  kitchen: "/images/work-kitchen.jpg",
  building: "/images/work-building.jpg",
  coaching: "/images/work-coaching.jpg",
  restaurant: "/images/work-restaurant.jpg",
  skincare: "/images/work-skincare.jpg",
  cars: "/images/work-cars.jpg",
  stationery: "/images/work-stationery.jpg",
  gym: "/images/work-gym.jpg",
  interior: "/images/work-interior.jpg",
  freight: "/images/work-freight.jpg",
  kidswear: "/images/work-kidswear.jpg",
  office: "/images/work-office.jpg",
  drinks: "/images/work-drinks.jpg",
} as const;

export const unsplashPortraits = {
  kirti: "/images/testimonial-kirti.jpg",
  deepak: "/images/testimonial-deepak.jpg",
  neha: "/images/testimonial-neha.jpg",
  arjun: "/images/testimonial-arjun.jpg",
  pooja: "/images/testimonial-pooja.jpg",
  imran: "/images/testimonial-imran.jpg",
} as const;

const unsplashPhotoMap: Record<string, string> = {
  "photo-1490481651871-ab68de25d43d": unsplashWork.fashion,
  "photo-1629909615184-74f495363b67": unsplashWork.dental,
  "photo-1556909114-f6e7ad7d3136": unsplashWork.kitchen,
  "photo-1486406146926-c627a92ad1ab": unsplashWork.building,
  "photo-1427504494785-3a9ca7044f45": unsplashWork.coaching,
  "photo-1517248135467-4c7edcad34c4": unsplashWork.restaurant,
  "photo-1556228720-195a672e8a03": unsplashWork.skincare,
  "photo-1492144534655-ae79c964c9d7": unsplashWork.cars,
  "photo-1455390582262-044cdead277a": unsplashWork.stationery,
  "photo-1534438327276-14e5300c3a48": unsplashWork.gym,
  "photo-1618221195710-dd6b41faaea6": unsplashWork.interior,
  "photo-1601584115197-04ecc0da31d7": unsplashWork.freight,
  "photo-1514090458221-65bb69cf63e6": unsplashWork.kidswear,
  "photo-1497366216548-37526070297c": unsplashWork.office,
  "photo-1513558161293-cdaf765ed2fd": unsplashWork.drinks,
  "photo-1544005313-94ddf0286df2": unsplashPortraits.kirti,
  "photo-1507003211169-0a1dd7228f2d": unsplashPortraits.deepak,
  "photo-1573496359142-b8d87734a5a2": unsplashPortraits.neha,
  "photo-1560250097-0b93528c311a": unsplashPortraits.arjun,
  "photo-1580489944761-15a19d654956": unsplashPortraits.pooja,
  "photo-1472099645785-5658abf4ff4e": unsplashPortraits.imran,
};

export function localImageFromUnsplash(url: string) {
  if (!url.includes("images.unsplash.com")) return url;
  const photoId = Object.keys(unsplashPhotoMap).find((id) => url.includes(id));
  return photoId ? unsplashPhotoMap[photoId] : url;
}
