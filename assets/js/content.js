/* =====================================================================
   SHREE LUXMI BAKERS & SWEETS - EDITABLE CONTENT
   Change the text between quotes, save, and refresh the browser.
   Anything left as "" is treated as "not supplied yet" and is never
   replaced by made-up information.
   ===================================================================== */
window.SITE = {

  brand: {
    name: "Shree Luxmi Bakers & Sweets",
    city: "Gorakhpur",
    logo: "assets/brand/shree-luxmi-logo-small.png"
  },

  contact: {
    whatsapp: "",   // country code + number, digits only. Format: 91XXXXXXXXXX
    phone: "",      // as you want it shown. Format: +91 XXXXX XXXXX
    email: "",
    address: ""     // main / registered address
  },

  social: { instagram: "", facebook: "", youtube: "" },  // full https:// links

  /* Add one block per outlet. Example:
     { name: "", address: "", phone: "", hours: "", mapUrl: "" },
     If mapUrl is empty, a Google Maps search is made from the name and address. */
  outlets: [],

  text: {
    heroTitle: "A World of Sweetness, Crafted for Every Occasion.",
    heroIntro: "Traditional Indian sweets, celebration cakes, fresh bakery and elegant gifting from Gorakhpur.",
    introTitle: "Where Every Celebration Finds Its Sweetness.",
    introBody: "A box of mithai for good news, a cake for a birthday, something warm from the bakery for the evening tea. Shree Luxmi brings these moments together under one name.",
    giftTitle: "Thoughtful Gifting, Beautifully Presented.",
    giftBody: "Festive, wedding, corporate and personal hampers. Tell us the occasion and quantity, and discuss the contents and presentation with us."
  },

  categories: [
    { id: "sweets",  name: "Traditional Indian Sweets" },
    { id: "cakes",   name: "Cakes" },
    { id: "bakery",  name: "Bakery & Pastries" },
    { id: "cookies", name: "Cookies & Snacks" },
    { id: "gifting", name: "Gifting" }
  ],

  /* The four large cards on the Home and Our Story pages */
  collections: [
    { name: "Traditional Indian Sweets", text: "Mithai for festivals, family and good news.", image: "assets/images/collection-sweets.webp", art: "motichoor-laddu", link: "collections.html?category=sweets" },
    { name: "Celebration Cakes", text: "For birthdays, anniversaries and milestones.", image: "assets/images/collection-cakes.webp", art: "celebration-cake", link: "collections.html?category=cakes" },
    { name: "Bakery & Pastries", text: "Breads, pastries and tea-time favourites.", image: "assets/images/collection-bakery.webp", art: "pastries", link: "collections.html?category=bakery" },
    { name: "Gifting Collections", text: "Boxes and hampers, presented with care.", image: "assets/images/collection-gifting.webp", art: "wedding", link: "gifting.html" }
  ],

  /* SAMPLE ITEMS: please confirm each one is something you actually sell.
     featured: true shows it on the Home page.
     image: add a file path when you have a photo, e.g. "assets/images/kaju-katli.webp" */
  products: [
    { id: "kaju-katli", category: "sweets", name: "Kaju Katli", featured: true, image: "assets/images/product-featured-01.webp", text: "The classic diamond-cut cashew sweet, smooth and delicate." },
    { id: "motichoor-laddu", category: "sweets", name: "Motichoor Laddu", image: "", text: "Tiny golden boondi pearls, shaped into a festive favourite." },
    { id: "gulab-jamun", category: "sweets", name: "Gulab Jamun", image: "", text: "Soft milk-solid dumplings soaked in fragrant syrup." },
    { id: "celebration-cake", category: "cakes", name: "Celebration Cake", featured: true, image: "assets/images/product-featured-02.webp", text: "A cake for your occasion. Ask us about flavours, sizes and messages." },
    { id: "chocolate-cake", category: "cakes", name: "Chocolate Cake", image: "", text: "Chocolate sponge and frosting for those who like it rich." },
    { id: "pastries", category: "bakery", name: "Assorted Pastries", featured: true, image: "assets/images/product-featured-03.webp", text: "Individual slices, ideal for small treats and sharing." },
    { id: "puff", category: "bakery", name: "Savoury Puff", image: "", text: "Flaky layered pastry with a savoury filling." },
    { id: "cookies", category: "cookies", name: "Butter Cookies", image: "", text: "Crisp, buttery biscuits to go with tea or coffee." },
    { id: "namkeen", category: "cookies", name: "Namkeen Mix", image: "", text: "A crunchy savoury blend to balance the sweetness." },
    { id: "gift-box", category: "gifting", name: "Assorted Sweet Box", image: "", text: "A selection of sweets arranged in a gift box." }
  ],

  hampers: [
    { id: "festive", category: "gifting", name: "Festive Hamper", image: "assets/images/hamper-festive.webp", text: "For Diwali, Holi, Raksha Bandhan and the festivals your family keeps." },
    { id: "wedding", category: "gifting", name: "Wedding Hamper", image: "assets/images/hamper-wedding.webp", text: "For invitations, ceremonies and thanking your guests." },
    { id: "corporate", category: "gifting", name: "Corporate Hamper", image: "assets/images/hamper-corporate.webp", text: "For teams, clients and business occasions." }
  ]
};
