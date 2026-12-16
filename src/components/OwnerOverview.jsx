import { useLang } from "../i18n/LangContext.jsx";
import Reveal from "./Reveal/Reveal.jsx";
import "./OwnerOverview.css";

const ICONS = [
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5m0 14h16M7 15l4-4 3 2 5-6" /></svg>,
  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h6M7 16h4"/></svg>,
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4.5 6v5.5c0 4.5 3 7.5 7.5 9.5 4.5-2 7.5-5 7.5-9.5V6L12 3Z"/><path d="m9 12 2 2 4-4"/></svg>,
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18M5 20V8l7-4 7 4v12M9 20v-6h6v6M8 10h.01M16 10h.01"/></svg>,
];

export default function OwnerOverview() {
  const { t, isRTL } = useLang();
  const o = t.ownerOverview;
  return (
    <>
      <section className="owner-intro" id="features" dir={isRTL ? "rtl" : "ltr"}>
        <div className="container">
          <Reveal className="owner-intro__heading">
            <span className="owner-kicker">{o.eyebrow}</span>
            <h2>{o.title} <em>{o.accent}</em></h2>
            <p>{o.description}</p>
          </Reveal>
          <div className="owner-cards">
            {o.cards.map((card, i) => (
              <Reveal as="article" className="owner-card" key={card.title} delay={i * 90}>
                <span className="owner-card__icon">{ICONS[i]}</span>
                <span className="owner-card__number">0{i + 1}</span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="owner-steps" id="how" dir={isRTL ? "rtl" : "ltr"}>
        <div className="container owner-steps__inner">
          <Reveal className="owner-steps__heading">
            <span className="owner-kicker">{o.stepsEyebrow}</span>
            <h2>{o.stepsTitle}</h2>
            <p>{o.stepsDescription}</p>
          </Reveal>
          <ol className="owner-steps__list">
            {o.steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 110}>
                <span className="owner-steps__index">0{i + 1}</span>
                <div><h3>{step.title}</h3><p>{step.text}</p></div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
