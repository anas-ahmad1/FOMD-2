import { Link } from "react-router-dom";
import "./WhatWeDo.css";
import imgDesktop from "../../assets/dashboard-bg-img.webp";
import imgMobile from "../../assets/dashboard-bg-img-mobile.webp";

const WhatWeDo = () => {
  const boxes = [
    {
      title: "Sell with Confidence",
      text: "When you call Post Oak Realty Advisors, you’ll speak directly with Neal or Puja—no middlemen. We believe real estate should be personal, not transactional, so we provide one-on-one guidance every step of the way. Whether you’re selling, upgrading, or downsizing, we combine market expertise with genuine care to help you make the best decisions. Our fair, transparent compensation of 1.5–2% ensures you keep more of what’s yours.",
      linkText: "Get a Free Home Evaluation",
      to: "/home-evaluation",
    },
    {
      title: "Upgrade Before You Sell",
      text: "We make upgrading your home before the sale simple—no upfront costs, no stress. Using our trusted network of skilled, low-cost contractors, we manage the entire process from start to finish. Our approach helps you unlock your home’s full potential and achieve the highest possible return while protecting your hard-earned equity.",
      linkText: "Meet Our Team & Partners",
      to: "/about-us",
    },
    {
      title: "Fair & Honest Cash Offer",
      text: "By working with us, you deal directly with the buyer—no agents, no showings, no delays. This eliminates complications and allows us to move much faster. If you want a fair, straightforward offer and a smooth process, we’re here to make it happen.",
      linkText: "Get Your Fair Cash Offer",
      to: "/cash-offer",
    },
    {
      title: "A Move Made Easier",
      text: "Moving from a longtime family home can be an emotional and complicated decision. We specialize in helping seniors and their families navigate this transition with clarity, compassion, and confidence. From preparing your home for sale to coordinating your move, we help manage the details so you and your family can focus on what’s next.",
      linkText: "Explore Senior Transition Services",
      to: "/senior-transition-services",
    },
  ];

  return (
    <section
      className="info-section"
      aria-labelledby="whatwedo-heading"
    >
      <img
        src={imgDesktop}
        srcSet={`${imgMobile} 768w, ${imgDesktop} 1200w`}
        sizes="(max-width: 768px) 768px, 1200px"
        alt="Home renovation and real estate services background"
        className="info-bg-image"
        loading="lazy"
        decoding="async"
      />

      <div className="info-overlay">
        <div className="info-container">
          {boxes.map((box, index) => (
            <article key={index} className="info-box">
              <h3 className="info-title">{box.title}</h3>
              <p className="info-text">{box.text}</p>
              <Link to={box.to} className="info-link">
                {box.linkText}
                <span className="info-link-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
