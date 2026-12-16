import { useLang } from "../i18n/LangContext.jsx";
import Reveal from "./Reveal/Reveal.jsx";
import "./AboutParky.css";

export default function AboutParky() {
  const { isRTL } = useLang();
  const copy = isRTL ? {
    eyebrow: "عن باركي",
    title: "إدارة أذكى",
    accent: "وجراج أكثر نجاحًا",
    description: "باركي منصة ذكية بتربط جراجك بالسائقين اللي بيدوروا على مكان مناسب. خلّي جراجك أسهل في الوصول، ونظّم الحجوزات، وتابع الإشغال من تجربة رقمية واحدة.",
    primary: "انضم كشريك",
    secondary: "اكتشف المميزات",
    badge: "جراجك على الخريطة",
    statOne: "إدارة أسهل",
    statTwo: "وصول أكبر للسائقين",
    imageAlt: "سيارات داخل جراج حديث بإضاءة باركي الوردية",
    pin: "موقع جراجك",
  } : {
    eyebrow: "ABOUT PARKY",
    title: "Smarter management",
    accent: "for a stronger garage",
    description: "Parky connects your garage with drivers looking for a convenient place to park. Make your garage easier to discover, organize bookings and follow occupancy through one digital experience.",
    primary: "Become a partner",
    secondary: "Explore the benefits",
    badge: "Your garage on the map",
    statOne: "Easier operations",
    statTwo: "More driver reach",
    imageAlt: "Cars inside a modern garage with Parky pink lighting",
    pin: "Your garage location",
  };

  return (
    <section className="about-parky" id="why" dir={isRTL ? "rtl" : "ltr"}>
      <div className="about-parky__glow about-parky__glow--one" />
      <div className="about-parky__glow about-parky__glow--two" />
      <div className="container about-parky__grid">
        <Reveal className="about-parky__copy" variant={isRTL ? "right" : "left"}>
          <span className="about-parky__eyebrow"><i />{copy.eyebrow}<i /></span>
          <h2>{copy.title}<br /><em>{copy.accent}</em></h2>
          <p>{copy.description}</p>
          <div className="about-parky__actions">
            <a className="btn btn--gold btn--lg" href="/partner">{copy.primary}<span aria-hidden="true">↗</span></a>
            <a className="btn btn--glass btn--lg" href="#features">{copy.secondary}</a>
          </div>
          <div className="about-parky__mini-stats">
            <div><span className="about-parky__stat-icon">↗</span><strong>{copy.statOne}</strong></div>
            <div><span className="about-parky__stat-icon">⌖</span><strong>{copy.statTwo}</strong></div>
          </div>
        </Reveal>

        <Reveal className="about-parky__visual" variant="zoom" delay={140}>
          <img src="/hero-cars.jpg" alt={copy.imageAlt} loading="lazy" />
          <div className="about-parky__image-shade" />
          <div className="about-parky__visual-top"><span className="about-parky__live-dot" />{copy.badge}</div>
          <div className="about-parky__pin-wrap" aria-hidden="true">
            <span className="about-parky__pin-pulse" />
            <span className="about-parky__pin"><b>P</b></span>
            <span className="about-parky__pin-ring" />
          </div>
          <div className="about-parky__location"><span>⌖</span><div><small>{copy.pin}</small><strong>PARKY</strong></div></div>
          <div className="about-parky__visual-line" />
        </Reveal>
      </div>
    </section>
  );
}
