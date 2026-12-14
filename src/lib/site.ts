export const site = {
  name: "Papa's Woodshop",
  tagline: "Built to gather. Built to last.",
  phoneDisplay: "(914) 282-1270",
  phoneHref: "tel:9142821270",
  smsHref: "sms:9142821270",
  email: "mike.ryan50@gmail.com",
  emailHref: "mailto:mike.ryan50@gmail.com",
  // Marketplace links stay hidden until this is Papa's own listing URL
  marketplaceUrl: "" as string,
  location: "Poughquag, NY",
  // Sample quotes only; flip on once real reviews are in
  showTestimonials: false,
};

export const navLinks = [
  ["/tables", "Tables"],
  ["/build", "Build yours"],
  ["/story", "Our Story"],
  ["/pricing", "Ordering & FAQ"],
  ["/contact", "Contact"],
] as const;
