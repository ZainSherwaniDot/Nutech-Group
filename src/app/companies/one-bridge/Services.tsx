"use client";

import { useState } from "react";
import { ArrowRight, BriefcaseBusiness, Globe2, Landmark, Plane } from "lucide-react";
import FinalCTA from "@/components/FinalCTA/FinalCTA";
import { BusinessSetup, Destinations, InquirySteps } from "./Guides";
import styles from "./page.module.css";

const services = [
  {
    icon: BriefcaseBusiness,
    title: "Business setup",
    description: "Compare mainland and free zone options for your business in Dubai.",
    support: ["Company formation", "Trade licenses and renewals", "Trading, import and export activities"],
    action: "Discuss setup",
  },
  {
    icon: Globe2,
    title: "Visa assistance",
    description: "Check what help is available for your destination and travel plans.",
    support: ["Tourist and visit visas", "Document checklists", "Application assistance"],
    action: "Ask about a visa",
  },
  {
    icon: Plane,
    title: "Travel & tourism",
    description: "Plan a business trip or holiday around your dates and budget.",
    support: ["Flight options", "Hotel arrangements", "Itineraries and holiday packages"],
    action: "Plan a trip",
  },
  {
    icon: Landmark,
    title: "Government & PRO",
    description: "Get help with the administrative work involved in running a business.",
    support: ["Government forms", "Business documentation", "Public relations officer (PRO) support"],
    action: "Ask about paperwork",
  },
];

export default function Services() {
  const [service, setService] = useState("");
  const [destination, setDestination] = useState("");
  const isTravel = service === "Visa assistance" || service === "Travel & tourism";

  return (
    <>
      <section id="services" className={styles.services} aria-labelledby="services-title">
        <p className={styles.eyebrow}>One Bridge services</p>
        <h2 id="services-title">How can we help?</h2>
        <div className={styles.grid}>
          {services.map(({ icon: Icon, title, description, support, action }) => (
            <article key={title}>
              <Icon aria-hidden="true" size={32} strokeWidth={1.6} />
              <h3>{title}</h3>
              <p>{description}</p>
              <ul>
                {support.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <a href="#inquiry-form" onClick={() => setService(title)}>
                {action} <ArrowRight aria-hidden="true" size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>
      <BusinessSetup onInquire={() => setService("Business setup")} />
      <Destinations onChoose={(interest, location) => {
        setService(interest);
        setDestination(location);
      }} />
      <InquirySteps />
      <FinalCTA
        theme="bridge"
        serviceField={
          <>
            <input type="hidden" name="area" value="One Bridge" />
            <select name="service" value={service} onChange={(event) => setService(event.target.value)}>
              <option value="">General One Bridge inquiry</option>
              {services.map(({ title }) => (
                <option key={title} value={title}>{title}</option>
              ))}
            </select>
          </>
        }
        destinationField={isTravel && (
          <input
            type="text"
            name="destination"
            placeholder="City or country"
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
          />
        )}
      />
    </>
  );
}
