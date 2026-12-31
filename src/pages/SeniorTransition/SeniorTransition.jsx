import "../HomeEvaluation/HomeEvaluation.css";
import "../CashOffer/CashOffer.css";
import "./SeniorTransition.css";
import FormMobile from "../../assets/mobile-form.webp";
import FormEmail from "../../assets/email-form.webp";
import { useState } from "react";
import emailjs from "emailjs-com";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Helmet } from "react-helmet";
const socialImage = "https://postoakrealtytx.com/og-image.png";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  message: "",
};

const SeniorTransition = () => {
  const [formValues, setFormValues] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((values) => ({ ...values, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    // Shares the Free Home Evaluation email template; formType tells them apart
    const formData = {
      formType: "Senior Transition Services",
      firstName: formValues.name,
      lastName: "",
      email: formValues.email,
      phone: formValues.phone,
      address: formValues.address,
      message: formValues.message,
    };

    emailjs
      .send(
        "service_4yqxnak",
        "template_2pttyok",
        formData,
        "EvhYKixT-IsRt0PbT"
      )
      .then(
        () => {
          toast.success("Form submitted successfully!", {
            position: "top-right",
            autoClose: 3000,
          });

          setFormValues(emptyForm);
          setIsSubmitting(false);
        },
        (error) => {
          console.error("EmailJS send failed:", error?.status, error?.text);
          toast.error("Failed to send email. Please try again!", {
            position: "top-right",
            autoClose: 3000,
          });

          setIsSubmitting(false);
        }
      );
  };

  return (
    <>
      <Helmet>
        <title>Senior Transition Services | Post Oak Realty Advisors</title>

        <meta
          name="description"
          content="We specialize in helping seniors and their families navigate the move from a longtime family home with clarity, compassion, and confidence."
        />

        <meta
          name="keywords"
          content="senior transition services, senior downsizing, senior moving assistance, senior home sale, senior living community"
        />

        <link
          rel="canonical"
          href="https://postoakrealtytx.com/senior-transition-services"
        />

        <meta
          property="og:title"
          content="Senior Transition Services | Post Oak Realty Advisors"
        />
        <meta
          property="og:description"
          content="From preparing your home for sale to coordinating your move, we help manage the details so you and your family can focus on what's next."
        />
        <meta
          property="og:url"
          content="https://postoakrealtytx.com/senior-transition-services"
        />
        <meta property="og:site_name" content="Post Oak Realty Advisors" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={socialImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_US" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Senior Transition Services | Post Oak Realty Advisors"
        />
        <meta
          name="twitter:description"
          content="From preparing your home for sale to coordinating your move, we help manage the details so you and your family can focus on what's next."
        />
        <meta name="twitter:image" content={socialImage} />

        <script type="application/ld+json">
          {`
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "serviceType": "Senior Transition Services",
        "provider": {
          "@type": "LocalBusiness",
          "name": "Post Oak Realty Advisors",
          "areaServed": ["Houston", "Pearland", "Friendswood", "Clear Lake", "League City"],
          "url": "https://postoakrealtytx.com/senior-transition-services"
        },
        "description": "From preparing your home for sale to coordinating your move, we help manage the details so you and your family can focus on what's next."
      }
    `}
        </script>
      </Helmet>

      <div className="contact-us-container">
        <div className="contact-us-left-container">
          <h1 className="contact-us-heading">Senior Transition Services</h1>
          <div className="contact-us-text-secondary">
            Moving from a longtime family home can be an emotional and
            complicated decision. We specialize in helping seniors and their
            families navigate this transition with clarity, compassion, and
            confidence. From evaluating your home&apos;s value and preparing it
            for sale to coordinating renovations and moving assistance,
            we&apos;re here to help make every step easier.
          </div>
          <div className="contact-us-text-secondary cash-offer-points senior-services">
            <h2>A Move Made Easier</h2>
            <p>
              From preparing your home for sale to coordinating your move, we
              help manage the details so you and your family can focus on
              what&apos;s next.
            </p>
            <ul>
              <li>Home preparation and sale</li>
              <li>Downsizing and transition planning</li>
              <li>Moving assistance and coordination</li>
              <li>Guidance finding your next home or senior living community</li>
            </ul>
          </div>
        </div>

        <div className="contact-us-right-container senior-form-container">
          <div className="contact-us-form">
            <form onSubmit={handleSubmit}>
              <div className="contact-us-form-heading">Get in Touch</div>
              <div className="contact-us-form-text-secondary">
                You can reach us any time
              </div>
              <div className="form-row">
                <div className="input-container">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your Name"
                    aria-label="Your Name"
                    autoComplete="name"
                    required
                    value={formValues.name}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="input-container">
                  <img
                    src={FormEmail}
                    alt="Envelope icon representing email field"
                  />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Your Email"
                    aria-label="Your Email"
                    autoComplete="email"
                    required
                    value={formValues.email}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="input-container">
                  <img
                    src={FormMobile}
                    alt="Phone icon representing mobile field"
                  />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Phone Number"
                    aria-label="Phone Number"
                    autoComplete="tel"
                    required
                    value={formValues.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="input-container">
                  <input
                    type="text"
                    id="address"
                    name="address"
                    placeholder="Address (optional)"
                    aria-label="Address (optional)"
                    autoComplete="street-address"
                    value={formValues.address}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-row message-row">
                <div className="input-container">
                  <textarea
                    style={{ resize: "none" }}
                    id="message"
                    name="message"
                    rows="4"
                    cols="50"
                    placeholder="How can we help?"
                    aria-label="How can we help?"
                    value={formValues.message}
                    onChange={handleChange}
                  ></textarea>
                </div>
              </div>
              <div className="form-row">
                <button className="form-button" disabled={isSubmitting}>
                  {isSubmitting ? <span className="spinner"></span> : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
        <ToastContainer />
      </div>
    </>
  );
};

export default SeniorTransition;
