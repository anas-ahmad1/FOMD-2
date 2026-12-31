import teamMember1 from "../../assets/teamMember1.webp";
import teamMember2 from "../../assets/teamMember2.webp";
import teamMember3 from "../../assets/teamMember3.webp";
import teamMember4 from "../../assets/teamMember4.webp";
import { Helmet } from "react-helmet";
import "./AboutUs.css";
const socialImage = "https://postoakrealtytx.com/og-image.png";

const teamMembers = [
  {
    name: "Neal Birak",
    role: "Co-Founder",
    image: teamMember1,
    bio: [
      "Neal Birak is a seasoned passionate real estate professional and co-founder of Post Oak Realty Advisors, bringing years of experience in buying, selling, developing and investing in homes.",
      "Known for his honesty, integrity, and boutique approach, Neal provides personalized guidance that helps homeowners maximize equity, navigate complex sales, and make confident, informed decisions.",
      "He also has extensive knowledge of construction and design and has been consulting on new construction projects, giving him a unique ability to evaluate properties and advise clients on renovations or investments.",
      "Beyond real estate, Neal is an active community leader and youth coach, dedicated to mentoring and giving back, and he approaches everything he does with passion, energy, and unwavering commitment. Neal's mission is to make buying or selling a home stress-free, profitable, and personal, while positively impacting the community along the way.",
    ],
  },
  {
    name: "Puja Birak",
    role: "Co-Founder",
    image: teamMember2,
    bio: [
      "Puja Birak is a dedicated real estate professional and co-founder of Post Oak Realty Advisors, committed to providing a boutique, ethical, and highly personalized experience for every client.",
      "Puja has a sharp eye for unlocking a home's full potential through strategic renovations, ensuring clients not only sell but sell smart. Known for a hands-on approach, Puja often invests personal time and resources into properties to maximize client returns, elevating homes so they stand out in the market.",
      "With a background in counseling, Puja brings strong interpersonal skills to every transaction and leverages this expertise in extensive, strategic negotiations that protect client interests.",
      "Passionate, dedicated, and attentive, Puja tailors strategies to each client's unique needs, providing guidance, care, and expertise that make every real estate journey smooth, profitable, and stress-free.",
    ],
  },
  {
    name: "Eagle Star Contracting",
    role: "Exclusive Remodeling Partner",
    image: teamMember3,
    bio: [
      "Eagle Star Contracting is the exclusive home remodeling partner for our clients, specializing in custom interior and exterior renovations. With over 20 years of experience, they bring meticulous craftsmanship, attention to detail, and reliable service to every project. Eagle Star Contracting provides tailored solutions and expert guidance to ensure your home reaches its full potential. As our trusted partner, they combine integrity, professionalism, and exceptional skill to deliver beautiful, lasting results every time.",
    ],
  },
  {
    name: "Cathy Grilli",
    role: "Home Staging Partner",
    image: teamMember4,
    bio: [
      "Cathy Grilli is an award-winning home staging company based in Seabrook, Texas. She is one of only two certified Master Stagers in the state of Texas. Before establishing Funkswank Design, Cathy gained hands-on experience by renovating and reselling homes, which gave her a deep understanding of how staged homes can significantly enhance buyer appeal. This expertise allows her to transform vacant or underwhelming spaces into inviting, market-ready environments that help properties sell faster and at top dollar.",
    ],
  },
];

const AboutUs = () => {
  return (
    <>
      <Helmet>
        <title>
          About Us | Post Oak Realty Advisors — Ethical, Full-Service Realtors in
          Houston
        </title>

        <meta
          name="description"
          content="Post Oak Realty Advisors is a Houston-based, ethical real estate company offering full-service realtor services, fair cash offers, and full-service renovation-to-sale solutions. Meet the team committed to transparency, value, and helping homeowners sell for top dollar."
        />

        <meta
          name="keywords"
          content="ethical real estate company, Houston realtor, full service realtor, fair honest cash offer, cash home buyers Houston, renovate before you sell, Houston real estate experts"
        />

        <link rel="canonical" href="https://postoakrealtytx.com/about-us" />

        <meta
          property="og:title"
          content="Meet the Team: The Ethical Houston Realtors of Post Oak Realty Advisors"
        />
        <meta
          property="og:description"
          content="Learn about Neal, Puja, and our partners. We are Houston's trusted real estate experts committed to transparency, value, and maximizing your home sale profit."
        />
        <meta property="og:url" content="https://postoakrealtytx.com/about-us" />
        <meta property="og:site_name" content="Post Oak Realty Advisors" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={socialImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_US" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Houston Real Estate Experts: Meet the Post Oak Realty Advisors Team"
        />
        <meta
          name="twitter:description"
          content="Our co-founders and partners bring expertise in renovations, home sales, and ethical real estate investing to every client."
        />
        <meta name="twitter:image" content={socialImage} />

        <script type="application/ld+json">
          {`{
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Post Oak Realty Advisors",
      "url": "https://postoakrealtytx.com/about-us",
      "telephone": "+1-713-497-6931",
      "description": "Post Oak Realty Advisors is a Houston-based real estate company offering full-service realtor services, cash home purchases, and renovation-first selling strategies with transparent fees.",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Clear Lake City",
        "addressRegion": "TX",
        "addressCountry": "US"
      },
      "areaServed": ["Houston","Pearland","Friendswood","Clear Lake","League City","Sugar Land"],
      "sameAs": ["https://postoakrealtytx.com/"]
    }`}
        </script>
      </Helmet>
      <main className="about-page">
        <div className="about-inner">
          <h1>About Our Team</h1>

          {teamMembers.map((person) => (
            <article key={person.name} className="about-person">
              <img src={person.image} alt={person.name} />
              <div>
                <h2>{person.name}</h2>
                <p className="about-role">{person.role}</p>
                {person.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
};

export default AboutUs;
