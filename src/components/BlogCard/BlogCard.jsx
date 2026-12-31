import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiList, FiX } from "react-icons/fi";
import "./BlogCard.css";

const HOVER_DELAY = 150;

const formatDate = (iso) => {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
};

const ReadLink = ({ blog }) => (
  <a
    className="blog-read"
    href={blog.pdfUrl}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Read article: ${blog.title} (PDF, opens in a new tab)`}
  >
    Read article
    <FiArrowUpRight aria-hidden="true" />
  </a>
);

// The front shows the essentials. The "In this guide" button flips the card on
// hover (mouse) or on click/tap/Enter. Both sides stay in the page, so search
// engines can read the topics.
const BlogCard = ({ blog }) => {
  const [flipped, setFlipped] = useState(false);
  const cardRef = useRef(null);
  const openRef = useRef(null);
  const closeRef = useRef(null);
  const moveFocus = useRef(false);
  const hoverTimer = useRef(null);
  const hasTopics = blog.topics?.length > 0;

  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  // After a click, tap or key press, keep keyboard focus on the visible side
  // and bring the whole card into view (its top may be scrolled off on phones)
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (flipped ? closeRef : openRef).current?.focus({ preventScroll: true });
    cardRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [flipped]);

  const flip = (next) => {
    clearTimeout(hoverTimer.current);
    if (next === flipped) return;
    moveFocus.current = true;
    setFlipped(next);
  };

  const handleButtonEnter = (e) => {
    if (e.pointerType !== "mouse") return;
    hoverTimer.current = setTimeout(() => setFlipped(true), HOVER_DELAY);
  };

  const handleCardLeave = (e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(hoverTimer.current);
    setFlipped(false);
  };

  return (
    <article
      ref={cardRef}
      className={`blog-card ${flipped ? "flipped" : ""}`}
      onPointerLeave={handleCardLeave}
      onKeyDown={(e) => {
        if (e.key === "Escape" && flipped) flip(false);
      }}
    >
      <div className="blog-card-inner">
        <div className="blog-face blog-front">
          <div className="blog-thumb">
            <img
              src={blog.thumbnail}
              alt={blog.thumbnailAlt || blog.title}
              loading="lazy"
            />
            {blog.category && (
              <span className="blog-category">{blog.category}</span>
            )}
          </div>
          <div className="blog-body">
            <div className="blog-meta">
              <time dateTime={blog.date}>{formatDate(blog.date)}</time>
              {blog.readTime && (
                <>
                  <span aria-hidden="true">•</span>
                  <span>{blog.readTime} min read</span>
                </>
              )}
            </div>
            <h2>{blog.title}</h2>
            <p>{blog.description}</p>
            <div className="blog-actions">
              <ReadLink blog={blog} />
              {hasTopics && (
                <button
                  type="button"
                  ref={openRef}
                  className="blog-guide-btn"
                  aria-expanded={flipped}
                  onPointerEnter={handleButtonEnter}
                  onPointerLeave={() => clearTimeout(hoverTimer.current)}
                  onClick={() => flip(true)}
                >
                  <FiList aria-hidden="true" />
                  In this guide
                </button>
              )}
            </div>
          </div>
        </div>

        {hasTopics && (
          <div className="blog-face blog-back">
            <button
              type="button"
              ref={closeRef}
              className="blog-close"
              aria-label="Back to card"
              onClick={() => flip(false)}
            >
              <FiX aria-hidden="true" />
            </button>
            <h3>In this guide</h3>
            <ul>
              {blog.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
            <div className="blog-back-footer">
              <span className="blog-author">By {blog.author}</span>
              <div className="blog-actions">
                <ReadLink blog={blog} />
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};

export default BlogCard;
