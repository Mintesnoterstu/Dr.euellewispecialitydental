export const clinic = {
  name: "Lewi Speciality Dental Clinic",
  tagline: "Dr. Euel Lewi Speciality Dental",
  headline: "Advanced Orthodontic & Cosmetic Dentistry in Addis Ababa",
  description:
    "Transform your smile with expert orthodontics, cosmetic dentistry, and comprehensive oral care at two convenient locations in Addis Ababa.",
  phones: ["+251 91 036 3238", "+251 97 585 2323"],
  phonesTel: ["+251910363238", "+251975852323"],
  whatsapp: "251910363238",
  email: "hello@lewispecialitydental.com",
  hours: "Flexible schedule — open on Sundays",
  hoursDetail:
    "We offer flexible appointment times, including Sundays, to fit your lifestyle.",
  paymentMethods: ["Cash", "Card", "NFC mobile payments"],
  accessibility:
    "Wheelchair-accessible restroom and parking available at both branches.",
  social: {
    facebook: "https://www.facebook.com/Lewidentalclinic/",
    tiktok: "https://www.tiktok.com/@lewispecialitydental",
    instagram: "https://www.instagram.com/dr.euellewispecialitydental/",
    telegram: "https://t.me/lewispecialitydental",
  },
  trustBadges: [
    { label: "15+ Years Experience", value: "15+" },
    { label: "Happy Patients", value: "1000+" },
    { label: "Advanced Technology", value: "Modern" },
  ],
} as const;

export const locations = [
  {
    id: "bole",
    name: "Bole Branch",
    shortName: "Bole",
    address: "Getu Commercial Center, 3rd Floor, Bole",
    landmark: "Near Bole Shewa Dabo / Dembel",
    city: "Addis Ababa, Ethiopia",
    phone: "+251 91 036 3238",
    phoneTel: "+251910363238",
    hours: "Flexible schedule, open on Sundays",
    parking: "Wheelchair-accessible parking available",
    mapEmbed:
      "https://maps.google.com/maps?q=Getu%20Commercial%20Center%20Bole%20Addis%20Ababa&t=&z=15&ie=UTF8&iwloc=&output=embed",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Getu+Commercial+Center+Bole+Addis+Ababa",
  },
  {
    id: "urael",
    name: "Urael / Atlas Branch",
    shortName: "Urael/Atlas",
    address: "AB Zone Business Centre, 5th Floor, Urael/Atlas",
    landmark: "In front of St. Urael Church",
    city: "Addis Ababa, Ethiopia",
    phone: "+251 97 585 2323",
    phoneTel: "+251975852323",
    hours: "Flexible schedule, open on Sundays",
    parking: "Wheelchair-accessible parking available",
    mapEmbed:
      "https://maps.google.com/maps?q=AB%20Zone%20Business%20Centre%20Urael%20Addis%20Ababa&t=&z=15&ie=UTF8&iwloc=&output=embed",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=AB+Zone+Business+Centre+Urael+Addis+Ababa",
  },
] as const;

export type LocationId = (typeof locations)[number]["id"];
