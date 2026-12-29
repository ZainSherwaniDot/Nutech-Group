import { useState } from "react";
import {
  ArrowUpRight, ClipboardList, Flag, Globe2, MessagesSquare, Plane, Plus, Send,
} from "lucide-react";
import styles from "./page.module.css";

const setupTopics = [
  {
    title: "Mainland or free zone?",
    detail: "Where will you work, and who will you sell to? We’ll compare mainland and free zone options with your customers, workspace and business activities in mind.",
  },
  {
    title: "Commercial trade licenses",
    detail: "List the products you’ll sell or the services you’ll offer. We’ll help you identify the activities to discuss with the licensing authority and prepare your application documents.",
  },
  {
    title: "Import and export",
    detail: "Tell us about the goods and the countries you’ll trade with. We’ll help you match your plans to trading activities and prepare questions for the licensing authority.",
  },
  {
    title: "Renewals and amendments",
    detail: "Share your renewal date and any changes to your company’s activities or address. We’ll walk you through the paperwork for a renewal or an amendment.",
  },
];

export function BusinessSetup({ onInquire }: { onInquire: () => void }) {
  return (
    <section className={styles.setup} aria-labelledby="setup-title">
      <div>
        <p className={styles.eyebrow}>Business setup</p>
        <h2 id="setup-title">Your company <span>in Dubai.</span></h2>
        <p className={styles.intro}>
          Whether you’re starting a company or updating a trade license,
          One Bridge can help you work out what to file and who to contact.
        </p>
        <div className={styles.actions}>
          <a href="#inquiry-form" onClick={onInquire}>
            Plan your setup <ArrowUpRight aria-hidden="true" size={17} />
          </a>
        </div>
      </div>
      <div className={styles.topics}>
        {setupTopics.map(({ title, detail }, index) => (
          <details key={title} name="setup-topics" open={index === 0}>
            <summary>
              {title}
              <Plus aria-hidden="true" size={22} />
            </summary>
            <p>{detail}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

const destinations = [
  { city: "London", country: "United Kingdom", position: "left top" },
  { city: "Istanbul", country: "Türkiye", position: "center top" },
  { city: "Singapore", country: "Singapore", position: "right top" },
  { city: "Cape Town", country: "South Africa", position: "left bottom" },
  { city: "Paris", country: "France", position: "center bottom" },
  { city: "Kuala Lumpur", country: "Malaysia", position: "right bottom" },
];

const travelOptions = [
  {
    service: "Travel & tourism",
    label: "Plan a trip",
    icon: Plane,
    prompt: "Choose a city to ask about flights, hotels and itineraries",
  },
  {
    service: "Visa assistance",
    label: "Visa assistance",
    icon: Globe2,
    prompt: "Choose a city to ask about tourist or visit visa applications",
  },
];

export function Destinations({ onChoose }: {
  onChoose: (service: string, destination: string) => void;
}) {
  const [interest, setInterest] = useState(travelOptions[0]);

  return (
    <section className={styles.travel} aria-labelledby="travel-title">
      <p className={styles.eyebrow}>Travel &amp; visas</p>
      <div className={styles.travelHeader}>
        <h2 id="travel-title">Where to next?</h2>
        <div className={styles.options} role="group" aria-label="Type of travel inquiry">
          {travelOptions.map((option) => (
            <button
              type="button"
              key={option.service}
              aria-pressed={interest === option}
              onClick={() => setInterest(option)}
            >
              <option.icon aria-hidden="true" size={17} /> {option.label}
            </button>
          ))}
        </div>
      </div>
      <p className={styles.intro}>
        {interest.prompt}, or{" "}
        <a href="#inquiry-form" onClick={() => onChoose(interest.service, "")}>enter another destination</a>.
      </p>
      <div className={styles.gallery}>
        {destinations.map(({ city, country, position }) => {
          const location = city === country ? city : `${city}, ${country}`;
          return (
            <a
              key={city}
              href="#inquiry-form"
              aria-label={`${location} — ${interest.service} inquiry`}
              onClick={() => onChoose(interest.service, location)}
            >
              <span className={styles.photo} style={{ backgroundPosition: position }} />
              <span className={styles.city}>{city}</span>
              <ArrowUpRight aria-hidden="true" size={24} />
            </a>
          );
        })}
      </div>
      <p className={styles.note}>
        These cities are examples. Please confirm availability with our team before booking.
        One Bridge cannot guarantee visa approval or processing times.
      </p>
    </section>
  );
}

const steps = [
  {
    icon: ClipboardList,
    title: "Choose a service",
    text: "Pick a service or use the general inquiry option if you need help with more than one.",
  },
  {
    icon: Send,
    title: "Share your plans",
    text: "Tell us your destination or business activity and the dates you have in mind.",
  },
  {
    icon: MessagesSquare,
    title: "Review your options",
    text: "We’ll confirm what we can arrange and explain which documents to prepare.",
  },
  {
    icon: Flag,
    title: "Confirm the plan",
    text: "Once you choose how to proceed, we’ll coordinate the paperwork or travel arrangements with you.",
  },
];

export function InquirySteps() {
  return (
    <section className={styles.process} aria-labelledby="process-title">
      <p className={styles.eyebrow}>How it works</p>
      <h2 id="process-title">From inquiry to action</h2>
      <ol className={styles.steps}>
        {steps.map(({ icon: Icon, title, text }, index) => (
          <li key={title}>
            <span className={styles.stepIcon}><Icon aria-hidden="true" size={23} /></span>
            <div>
              <h3><span aria-hidden="true">0{index + 1}</span> {title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
