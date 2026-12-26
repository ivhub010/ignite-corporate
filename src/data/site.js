export const site = {
  name: "IGNITE Corporate Wellness",
  url: "https://corporatewellnessme.com",
  email: "info@ignite.ae",
  phone: { tollFree: "800446483", office: "+9714562482" },
  whatsapp: "https://wa.me/971522495311",
  logo: {
    light: "/assets/2020/11/Cw-logo.png",
    dark: "/assets/2020/10/corporate-wellness.png",
    footer: "/assets/2020/11/ignite.png",
  },
  social: [
    {
      label: "Facebook",
      short: "f",
      href: "https://www.facebook.com/ignitefitnessandwellness/",
    },
    {
      label: "Instagram",
      short: "ig",
      href: "https://www.instagram.com/ignite_wellness/",
    },
    {
      label: "LinkedIn",
      short: "in",
      href: "https://www.linkedin.com/company/999089",
    },
    {
      label: "X / Twitter",
      short: "tw",
      href: "https://www.twitter.com/ignitewellness",
    },
  ],
  instagramPosts: [
    "https://www.instagram.com/p/DciHgPnCKdw/",
    "https://www.instagram.com/reel/Dbn8A4Qo35w/",
    "https://www.instagram.com/p/Dbcp0vho9cq/",
    "https://www.instagram.com/reel/DXXAXpfiNc_/",
    "https://www.instagram.com/p/DWyFcvZCPDh/",
    "https://www.instagram.com/p/DWV7BIGiOjz/",
  ],
};

export const serviceLinks = [
  { label: "Corporates", href: "/corporates" },
  { label: "Brokers", href: "/brokers" },
  { label: "Free Wellness Toolkit", href: "/freetoolkit" },
];

export const navigation = [
  { label: "About Us", href: "/about-us" },
  { label: "Biometrics", href: "/biometric-screening" },
  { label: "Services", href: "/corporates", children: serviceLinks },
  { label: "Clients", href: "/clients" },
  { label: "Our Work", href: "/our-work" },
  { label: "Contact", href: "/contact" },
];

export const pageLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Biometric Screening", href: "/biometric-screening" },
  ...serviceLinks,
  { label: "Clients", href: "/clients" },
  { label: "Our Work", href: "/our-work" },
  { label: "Contact Us", href: "/contact" },
];
