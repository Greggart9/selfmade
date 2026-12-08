export interface JournalPost {
  id: string;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  href: string;
  tags?: string[];
  content?: string[];
}

export const ALL_JOURNAL_POSTS: JournalPost[] = [
  {
    id: "streetwear-and-culture",
    slug: "streetwear-and-culture",
    category: "CULTURE",
    title: "Why Streetwear Is More Than Just What You Wear",
    excerpt:
      "Style is personal. Culture is collective. Discover why streetwear has become a language of identity, creativity and self-expression across London and the globe.",
    date: "NOVEMBER 14, 2026",
    readTime: "5 min read",
    author: "Jalil Bancey",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=90",
    href: "/journal#streetwear-and-culture",
    tags: ["Culture", "Identity", "London"],
    content: [
      "In an era where fast fashion creates uniform identities, authentic streetwear remains a defiant medium of self-expression. Streetwear was never about mass validation; it was born in skate parks, underground music clubs, and inner-city London studio spaces.",
      "At Selfmade, every garment carries the gravity of genuine scarcity. When you wear a piece that is strictly 1 of 101 ever produced, you aren't participating in a trend cycle—you are preserving a cultural artifact.",
      "Fashion is transient, but the conviction of building something personal and unapologetic is timeless."
    ],
  },
  {
    id: "being-selfmade",
    slug: "being-selfmade",
    category: "GROWTH",
    title: "The Real Meaning of Being Selfmade",
    excerpt:
      "It's not about where you start. It's about what you build, the choices you make and the discipline to reject mass dilution along the way.",
    date: "NOVEMBER 04, 2026",
    readTime: "4 min read",
    author: "Selfmade Studio",
    image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=85",
    href: "/journal#being-selfmade",
    tags: ["Mindset", "Discipline", "Growth"],
    content: [
      "The phrase 'Selfmade' is often misunderstood as isolation. True self-reliance isn't refusing support; it is having the courage to define your own standards before the world tells you who to be.",
      "Our London atelier was founded on a simple commitment: do fewer things, but execute them with uncompromising mastery. Releasing exactly 101 numbered pieces per edition means walking away from easy scale in favor of enduring integrity.",
      "Real growth is measured by the quality of what you create and the discipline to protect it."
    ],
  },
  {
    id: "personal-style",
    slug: "personal-style",
    category: "STYLE",
    title: "Building a Wardrobe That Speaks for You",
    excerpt:
      "Forget following every seasonal micro-trend. Find your silhouette, own your identity and wear every piece with intention and permanence.",
    date: "OCTOBER 24, 2026",
    readTime: "6 min read",
    author: "Design Lead",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
    href: "/journal#personal-style",
    tags: ["Style", "Tailoring", "Minimalism"],
    content: [
      "Wardrobe fatigue stems from buying things meant for an algorithm rather than your actual life. A resilient personal style relies on silhouettes that command space without shouting.",
      "We build our garments from 480GSM heavyweight loopback cotton, engineered with drop-shoulder proportioning and reinforced collar ribs that never sag. The result is clothing you return to year after year.",
      "When your wardrobe is built on numbered, intentional editions, you never have to think about dressing for anyone else."
    ],
  },
  {
    id: "community-in-progress",
    slug: "community-in-progress",
    category: "COMMUNITY",
    title: "More Than a Brand. A Community in Progress.",
    excerpt:
      "The people, studio dialogues and creative energy behind a movement that continues to grow with every numbered capsule drop.",
    date: "OCTOBER 10, 2026",
    readTime: "3 min read",
    author: "London Atelier",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=85",
    href: "/journal#community-in-progress",
    tags: ["Community", "London", "Creative"],
    content: [
      "Every time a numbered Selfmade piece is delivered, the ledger of 101 collectors expands. Our community spans independent artists, founders, musicians, and thinkers united by a refusal to settle for generic conformity.",
      "We host private atelier sessions and direct advisory calls where the next drop concepts are debated and refined with the people who wear them.",
      "This is not a top-down brand; it is an ongoing cultural exchange in real time."
    ],
  },
  {
    id: "craft-of-heavyweight-fleece",
    slug: "craft-of-heavyweight-fleece",
    category: "CRAFT",
    title: "The Architecture of 480GSM Loopback Cotton",
    excerpt:
      "Why custom-milled British fleece matters. An inside look at the tactile weight, density, and longevity engineered into every silhouette.",
    date: "SEPTEMBER 28, 2026",
    readTime: "5 min read",
    author: "Production Atelier",
    image: "/assets/season-1-hover.jpg",
    href: "/journal#craft-of-heavyweight-fleece",
    tags: ["Craft", "Textiles", "Quality"],
    content: [
      "Weight is not just a spec; it is the physical architecture of presence. A 480GSM loopback knit holds its geometric drape, shields against harsh winds, and softens naturally with every wash.",
      "Unlike synthetic polyester blends that pill and degrade after a few cycles, pure high-twist cotton fibers breathe and mature like fine denim.",
      "Craft is our first line of defense against disposable fashion culture."
    ],
  },
  {
    id: "scarcity-as-philosophy",
    slug: "scarcity-as-philosophy",
    category: "PHILOSOPHY",
    title: "The Immutable Law: Why Exactly 101 Pieces",
    excerpt:
      "When piece #101 sells, the pattern is permanently retired. Why genuine luxury requires authentic, irreversible scarcity.",
    date: "SEPTEMBER 12, 2026",
    readTime: "4 min read",
    author: "Jalil Bancey",
    image: "/assets/alt-hoodie.jpg",
    href: "/journal#scarcity-as-philosophy",
    tags: ["Scarcity", "Philosophy", "Atelier"],
    content: [
      "Modern luxury brands manufacture artificial scarcity through price, while mass-producing hundreds of thousands of units behind closed doors. We inverted this equation.",
      "By setting an absolute legal limit of 101 numbered pieces per edition, each collector holds a verified stake in the London archive. Once gone, it will never be restocked.",
      "Scarcity gives meaning to ownership."
    ],
  },
];

// The latest 4 journal posts guaranteed to be shared with BlogSection.tsx
export const LATEST_JOURNAL_POSTS = ALL_JOURNAL_POSTS.slice(0, 4);
