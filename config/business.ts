export const businessConfig = {
  name: "RDR Air Solutions",
  tagline: "Our Service is at Your Service",
  serviceBadge: "24/7 Piston and Screw Compressor Service Support",
  phone: "+91 88070 68828",
  phoneHref: "tel:+918807068828",
  email: "rdrairsolutions@gmail.com",
  // Configurable WhatsApp number (digits only with country code, no + or spaces)
  whatsappNumber: "918807068828",
  phoneNumbers: [
    { label: "+91 85318 35531", href: "tel:+918531835531", person: "P Ramesh" },
    { label: "+91 88070 68828", href: "tel:+918807068828", person: "D Rajadurai" },
    { label: "+91 96263 51389", href: "tel:+919626351389", person: "K Dinesh Raja" },
  ],
  address: {
    street: "No: 2/7, Bala Murugan Street, Subhalakshmi Nagar, Mettukuppam, Vanagaram",
    shortLocation: "Vanagaram, Chennai - 600 095",
    city: "Chennai",
    state: "Tamil Nadu",
    postalCode: "600095",
    country: "India",
    countryCode: "IN",
  },
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=RDR+Air+Solutions,+Mettukuppam,+Vanagaram,+Chennai+600095",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Mettukuppam,+Vanagaram,+Chennai,+Tamil+Nadu+600095&output=embed",
  contactPersons: [
    { name: "P Ramesh", phone: "+91 85318 35531", phoneHref: "tel:+918531835531" },
    { name: "D Rajadurai", phone: "+91 88070 68828", phoneHref: "tel:+918807068828" },
    { name: "K Dinesh Raja", phone: "+91 96263 51389", phoneHref: "tel:+919626351389" },
  ],
  servingAreas: [
    "Chennai",
    "Vanagaram",
    "Ambattur",
    "Guindy",
    "Sriperumbudur",
    "Oragadam",
    "Thirumazhisai",
    "Kanchipuram",
  ],
} as const;
