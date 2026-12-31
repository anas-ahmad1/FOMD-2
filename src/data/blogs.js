// Add a new blog by pasting an entry at the TOP of this array (newest first).
//
// {
//   id: "unique-slug",                       // unique, lowercase, no spaces
//   title: "Blog title",
//   category: "Selling Your Home",
//   author: "Post Oak Realty Advisors",
//   date: "2025-11-01",                      // YYYY-MM-DD
//   readTime: 5,                             // minutes
//   thumbnail: "/blog-thumbs/my-blog.webp",  // 16:9 file placed in /public/blog-thumbs, or a full URL
//   thumbnailAlt: "What the picture shows",
//   pdfUrl: "/blog-pdfs/my-blog.pdf",        // file placed in /public/blog-pdfs, or a full URL
//   description: "1-2 keyword-rich sentences. Shown on the card and used for SEO.",
//   topics: ["What the article covers"],     // "In this guide" list on the card: the text search engines read
//   keywords: ["sell house Houston", "low commission realtor"], // used for SEO meta + JSON-LD
// },
//
// Also add the PDF's address to /public/sitemap.xml so search engines find it.
const blogs = [
  {
    id: "is-it-time-to-move-to-senior-living",
    title: "Is It Time to Move to a Senior Living Community?",
    category: "Senior Living",
    author: "Post Oak Realty Advisors",
    date: "2026-12-28",
    readTime: 7,
    thumbnail: "/blog-thumbs/is-it-time-to-move-to-senior-living.webp",
    thumbnailAlt: "Senior couple smiling on a sofa at home",
    pdfUrl: "/blog-pdfs/is-it-time-to-move-to-senior-living.pdf",
    description:
      "How to know when it's time, what senior living costs in the Houston area, and what to ask before choosing a community.",
    topics: [
      "Signs it may be time to consider senior living",
      "Independent living, assisted living, memory care and skilled nursing explained",
      "Approximate monthly senior living costs in the Houston area",
      "Selling your home to help pay for senior living",
      "Questions to ask before choosing a community",
    ],
    keywords: [
      "senior living Houston",
      "cost of senior living in Houston",
      "when to move to senior living",
      "independent living vs assisted living",
      "selling your home to pay for senior living",
    ],
  },
  {
    id: "home-biggest-retirement-asset",
    title: "Your Home May Be Your Biggest Retirement Asset",
    category: "Selling Your Home",
    author: "Post Oak Realty Advisors",
    date: "2026-12-28",
    readTime: 5,
    thumbnail: "/blog-thumbs/home-biggest-retirement-asset.webp",
    thumbnailAlt: "Hand holding the keys to a house",
    pdfUrl: "/blog-pdfs/home-biggest-retirement-asset.pdf",
    description:
      "See how the equity in your home could help fund your next chapter, and whether to renovate or sell as-is.",
    topics: [
      "Understanding the equity in your home",
      "What selling your home could mean for your retirement",
      "Example: estimating your net proceeds from a home sale",
      "Renovate first or sell your home as-is",
      "Selling before or after choosing a senior living community",
    ],
    keywords: [
      "home equity in retirement",
      "selling your home in retirement",
      "sell house as-is or renovate",
      "net proceeds from selling a home",
      "downsizing for seniors",
    ],
  },
];

export default blogs;
