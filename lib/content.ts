// All copy, links and image paths for the single page live here.

export const links = {
  calendly: "https://calendly.com/purnayoga/30min",
  whatsapp: "https://wa.me/919922009474",
  email: "info@purnayogabali.com",
  instagram: "https://www.instagram.com/purnayogabali/",
  youtube: "https://www.youtube.com/channel/UCWiauhxPhez2LoVuh7uZcyg",
};

export const whatsappWith = (text: string) =>
  `${links.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: "#about", label: "About" },
  { href: "#courses", label: "Courses" },
  { href: "#dates", label: "Dates" },
  { href: "#founders", label: "Founders" },
  { href: "#stories", label: "Stories" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export const hero = {
  title: "Ashtanga Yoga Courses",
  line: "Embark on a journey of self-discovery with our retreats, teacher trainings & online courses.",
  image: "/images/hero/hero.webp",
  slides: [
    { src: "/images/hero/hero.webp", alt: "Students laughing together during a class in the open-air shala" },
    { src: "/images/gallery/g-dsc03982.webp", alt: "Meditation in the open shala above the rice fields", shape: "wide" },
    { src: "/images/gallery/g-rio02801.webp", alt: "Rohil and Ewelina in a standing pose on the beach", shape: "wide" },
    { src: "/images/gallery/g-dsc08307.webp", alt: "Group pose at a waterfall", shape: "wide" },
  ],
  next: {
    date: "1–8 Nov 2026",
    text: "Ashtanga & personal development retreat in Tabanan",
    image: "/images/about/practice.webp",
  },
};

export const about = {
  title: "Purna in Sanskrit means complete.",
  text: "We created Purna Yoga out of a deep call to share yoga in its complete essence, with a focus on healing at the physical, mental-emotional and spiritual levels.",
  signature: "Rohil & Ewelina",
  image: "/images/about/lifestyle.webp",
  pillars: [
    {
      icon: "/images/icons/pillar-1.avif",
      title: "Ashtanga Mysore style",
      text: "Practise at your own pace with personal support from your teacher.",
    },
    {
      icon: "/images/icons/pillar-3.avif",
      title: "Holistic wellbeing",
      text: "Philosophy, pranayama, meditation, ayurveda and healing food.",
    },
    {
      icon: "/images/icons/pillar-2.avif",
      title: "Connection with nature",
      text: "Rest in nature, live simply and leave less waste behind.",
    },
    {
      icon: "/images/icons/pillar-4.avif",
      title: "Connection with self & others",
      text: "Self-inquiry, shared with a circle committed to growth.",
    },
  ],
};

export const courses = {
  title: "Experience, practice & live yoga",
  line: "In person in Bali, and online wherever you are.",
  list: [
    {
      label: "Retreat",
      title: "Ashtanga Yoga & Personal Development Retreat",
      image: "/images/gallery/g-eco-guru.webp",
      facts: ["Tabanan, Bali", "8 days", "From IDR 21 mln"],
      text: "A week of Ashtanga, meditation and personal development workshops among Balinese forests, rivers and waterfalls.",
      cta: { label: "Dates & prices", href: "#dates" },
    },
    {
      label: "Teacher training",
      title: "200h Ashtanga Vinyasa Yoga Teacher Training",
      image: "/images/courses/ttc.webp",
      facts: ["Bali", "21 days", "Yoga Alliance"],
      text: "Build a strong self-practice and teach with an empowered, authentic voice.",
      cta: { label: "Dates & prices", href: "#dates" },
    },
    {
      label: "Ayurveda online",
      title: "Ayurveda Lifestyle",
      image: "/images/gallery/g-e0d9.webp",
      facts: ["4 weeks", "Live on Zoom"],
      text: "Ancient Ayurvedic practices, brought gently into your daily life.",
      cta: { label: "Ask for dates", href: whatsappWith("Hi Purna Yoga, I'd like to join the next Ayurveda Lifestyle online course.") },
    },
    {
      label: "Voice coaching",
      title: "1:1 Voice Empowerment Coaching with Ewelina",
      image: "/images/courses/ayurveda.webp",
      facts: ["Private sessions", "Online"],
      text: "Unlock your authentic, empowered voice and express your truth.",
      cta: { label: "Book a session", href: whatsappWith("Hi Ewelina, I'd like to book a 1:1 Voice Empowerment session.") },
    },
  ],
};

export type Room = {
  name: string;
  detail: string;
  idr: string;
  usd: string;
  status: "Sold out" | "Last spot" | "Last 2 spots" | "Contact us";
};

export const dates = {
  title: "Upcoming dates",
  image: "/images/courses/retreat.webp",
  list: [
    { when: "1–8 Nov 2026", what: "Ashtanga & Personal Development Retreat", where: "Tabanan, Bali", program: "retreat" },
    { when: "22 Nov – 12 Dec 2026", what: "200h Ashtanga Vinyasa Teacher Training", where: "Bali", program: "ttc" },
    { when: "On request", what: "Ayurveda Lifestyle, 4 weeks online", where: "Zoom", program: "" },
  ],
  programs: [
    {
      key: "retreat",
      tab: "Retreat",
      facts: ["8 days, 7 nights", "10–15 people", "Price per person"],
      rooms: [
        { name: "Budget twin room", detail: "Shared outside bathroom", idr: "IDR 16 mln", usd: "≈ USD 885", status: "Sold out" },
        { name: "Twin room deluxe", detail: "Shared room", idr: "IDR 21 mln", usd: "≈ USD 1,160", status: "Last 2 spots" },
        { name: "Private room", detail: "Shared bathroom", idr: "IDR 30 mln", usd: "≈ USD 1,660", status: "Last spot" },
        { name: "Private room deluxe", detail: "Private bathroom", idr: "IDR 38 mln", usd: "≈ USD 2,100", status: "Last spot" },
        { name: "Couples room", detail: "Private bathroom, price for 2", idr: "IDR 49 mln", usd: "≈ USD 2,710", status: "Last spot" },
      ] satisfies Room[],
      deposit: "IDR 8.3 mln deposit secures your spot, the rest is due 4 weeks before.",
      included: [
        "7 nights in an eco bungalow",
        "3 vegetarian meals a day",
        "Daily Ashtanga, pranayama & meditation",
        "Workshops & excursions",
        "1:1 coaching with Ewelina or Rohil",
        "50h Yoga Alliance CE certificate",
      ],
    },
    {
      key: "ttc",
      tab: "Teacher training",
      facts: ["21 days, 20 nights", "10–15 people", "Private villa in Bali"],
      rooms: [
        { name: "Triple room", detail: "2 queen beds + 1 single", idr: "IDR 47 mln", usd: "≈ USD 2,645", status: "Sold out" },
        { name: "Twin room", detail: "2 twin beds", idr: "IDR 57 mln", usd: "≈ USD 3,135", status: "Last spot" },
        { name: "Private room", detail: "1 king bed", idr: "IDR 95 mln", usd: "≈ USD 5,350", status: "Sold out" },
        { name: "Private couples room", detail: "1 king bed, price for 2", idr: "IDR 116 mln", usd: "≈ USD 6,530", status: "Sold out" },
        { name: "Without accommodation", detail: "Training + food", idr: "IDR 37 mln", usd: "≈ USD 2,085", status: "Contact us" },
      ] satisfies Room[],
      deposit: "IDR 12.5 mln deposit secures your spot, the rest is due 4 weeks before.",
      included: [
        "20 nights in a private villa",
        "3 vegetarian meals a day",
        "All workshops & classes",
        "1:1 support with Ewelina or Rohil",
        "Welcome pack & study materials",
        "200h Yoga Alliance certification",
      ],
    },
  ],
};

export const founders = {
  title: "We live, love & share yoga",
  people: [
    {
      name: "Rohil Jethmalani",
      from: "Co-founder, from India",
      image: "/images/founders/rohil.webp",
      text: "Learned Mysore-style Ashtanga and classical Hatha in Mysore and Rishikesh. Teaches non-dogmatically, backed by a master's in Cognitive Neuroscience.",
    },
    {
      name: "Ewelina Zabłocka Jethmalani",
      from: "Co-founder, from Poland",
      image: "/images/founders/ewelina.webp",
      text: "Yoga teacher and holistic health coach in Ashtanga, meditation and ayurveda. Teaches across Asia, Europe and the Middle East, and writes books and online programs.",
    },
  ],
  tree: {
    title: "The Purna Yoga tree",
    parts: [
      { key: "Roots", text: "Yamas, niyamas and sankalpa: our values, right habits and intention." },
      { key: "Trunk", text: "Abhyasa: daily practice of yoga, ayurveda and self-growth." },
      { key: "Branches", text: "Prajna: the inner wisdom that grows from your own practice." },
      { key: "Circle", text: "Metta: loving kindness, shared through service to others and nature." },
    ],
  },
};

export const stories = {
  title: "Words from our students",
  list: [
    { name: "Angelina", from: "China", image: "/images/stories/angelina.webp", quote: "Morning practice in Mysore style and the theme workshops brought me evident progress on my yoga journey. It is also a loving journey, where the couple shares so much love and kindness." },
    { name: "Lindsay Borsuk", from: "USA", image: "/images/stories/lindsay.webp", quote: "Everything exceeded my expectations. I was immediately welcomed without judgement, so I felt comfortable letting my walls down right away." },
    { name: "Gal By", from: "Israel", image: "/images/stories/gal.webp", quote: "Rohil and Ewelina are basically the best teachers that I could ask for. Every single day you get to know yourself better." },
    { name: "Julia Tsoi", from: "Hong Kong", image: "/images/stories/julia.webp", quote: "Joining the retreat at Purna Yoga was one of the best decisions I've made in my life. Even as a beginner, I could learn at my own pace." },
    { name: "Maike Topp", from: "Germany", image: "/images/stories/maike.webp", quote: "The place was amazing, in the middle of the rice fields. Ewelina & Rohil put so much love into every detail that in the end, you feel like family." },
    { name: "Olga Sachenok", from: "Ukraine", image: "/images/stories/olga.webp", quote: "It's not only a morning exercise; it's a discipline and philosophy of discovering your mind and body. It was a perfect balance for me." },
    { name: "Yiying Cheng", from: "China", image: "/images/stories/yiying.webp", quote: "A spiritual and healing journey, filled with enjoyable moments. Their passion, wisdom, loving kindness and self-discipline are truly inspiring." },
    { name: "Sherry Yang", from: "China", image: "/images/stories/sherry.webp", quote: "A time of recharge, rest, complete relaxation, lots of laughter and deep, sincere connections." },
    { name: "Kasia Chmiel", from: "Poland", image: "/images/stories/kasia.webp", quote: "I felt like I was truly starting to understand what yoga is about. All of it made me feel taken care of, relaxed, excited and loved." },
    { name: "Gina Snodgrass", from: "", image: "", quote: "If you're after a yoga retreat that's equal parts chill and challenging, Purna Yoga is the spot. I can't wait to go back!" },
  ],
};

export type Photo = { src: string; alt: string; shape?: "wide" | "tall" };

export const gallery = {
  proverb: "When the lifestyle is wrong medicine is of no use. When the lifestyle is right medicine is of no need.",
  photos: [
    { src: "/images/gallery/g-dsc03993.webp", alt: "Students sitting in a circle in the bamboo shala", shape: "wide" },
    { src: "/images/gallery/g-dsc04387.webp", alt: "Student in prayer pose among the trees", shape: "tall" },
    { src: "/images/gallery/g-rio02801.webp", alt: "Rohil and Ewelina in a standing pose on the beach", shape: "wide" },
    { src: "/images/gallery/g-dsc03862.webp", alt: "Dancer pose beside the pool and rice fields", shape: "tall" },
    { src: "/images/gallery/g-e0d9.webp", alt: "Fresh vegetarian breakfast", shape: "wide" },
    { src: "/images/gallery/g-dsc03947.webp", alt: "Making Balinese offerings with a local guide", shape: "wide" },
    { src: "/images/gallery/g-dsc08307.webp", alt: "Group pose at a waterfall", shape: "wide" },
    { src: "/images/gallery/g-0111.webp", alt: "Circle in the forest", shape: "wide" },
    { src: "/images/gallery/g-dsc08310.webp", alt: "Group hug in the shala", shape: "wide" },
    { src: "/images/gallery/g-dsc03982.webp", alt: "Meditation in the open shala", shape: "wide" },
    { src: "/images/gallery/g-dsc03772.webp", alt: "Temple visit with a Balinese priest", shape: "wide" },
    { src: "/images/gallery/g-dji-0289.webp", alt: "Rice fields and volcano from above", shape: "wide" },
    { src: "/images/gallery/g-dsc08274.webp", alt: "Hands-on adjustment in a standing pose", shape: "wide" },
    { src: "/images/gallery/g-4794.webp", alt: "Pool overlooking the rice fields", shape: "wide" },
    { src: "/images/gallery/g-dsc03967.webp", alt: "Rohil sitting in the jungle", shape: "tall" },
    { src: "/images/gallery/g-dsc08285.webp", alt: "Shared vegetarian feast", shape: "wide" },
    { src: "/images/gallery/g-java.webp", alt: "Bungalow in the tropical garden", shape: "wide" },
    { src: "/images/gallery/g-1821.webp", alt: "Group at a waterfall", shape: "tall" },
    { src: "/images/gallery/g-dsc04039.webp", alt: "Teacher training graduate with certificate", shape: "tall" },
    { src: "/images/gallery/g-anouk-136.webp", alt: "Hut among the gardens from above", shape: "wide" },
  ] satisfies Photo[],
};

export const contact = {
  title: "Get in touch",
  line: "Embark on a journey of self-discovery with our courses.",
  image: "/images/gallery/g-dsc03967.webp",
  newsletter: {
    title: "Sign up to our newsletter",
    line: "Receive our quarterly newsletter and stay up to date with all our offerings.",
  },
};
