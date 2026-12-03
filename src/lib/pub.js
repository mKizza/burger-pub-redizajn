const ADDRESS_QUERY = "Milbertshofener+Str.+34,+80807+M%C3%BCnchen,+Germany";

export const PUB = {
  name: "Burger Pub München",
  street: "Milbertshofener Str. 34",
  city: "80807 München",
  district: "Milbertshofen",
  phone: "+49 89 32795957",
  phoneHref: "tel:+498932795957",
  email: "burgerpubmunchen@gmail.com",
  instagramHandle: "@burgerpubmunchen_",
  instagramUrl: "https://www.instagram.com/burgerpubmunchen_/",
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${ADDRESS_QUERY}`,
  mapEmbedUrl: `https://www.google.com/maps?q=${ADDRESS_QUERY}&output=embed`,

  openingHours: [
    {
      days: "Montag bis Freitag",
      bar: "14:00–24:00 Uhr",
      kitchen: "17:00–23:00 Uhr",
    },
    {
      days: "Samstag und Sonntag",
      bar: "10:30–24:00 Uhr",
      kitchen: "11:00–23:00 Uhr",
    },
  ],
};
