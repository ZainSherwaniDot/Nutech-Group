import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { oneBridge } from "@/data/companies";
import Services from "./Services";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "One Bridge | Business & Travel Services | Nutech Group",
  description: oneBridge.detail,
};

export default function OneBridgePage() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="bridge-title">
        <Image
          src="/one-bridge-dubai.webp"
          className={styles.skyline}
          alt=""
          fill
          sizes="100vw"
          preload
        />
        <div className={styles.copy}>
          <div className={styles.brand}>
            <Image src={oneBridge.iconOnDark ?? oneBridge.icon} alt="" width={80} height={80} />
            <div>
              <strong>{oneBridge.name}</strong>
              <span>By Nutech Group</span>
            </div>
          </div>
          <h1 id="bridge-title">
            Business in Dubai.<br />
            <span>Travel worldwide.</span>
          </h1>
          <p>
            One Bridge helps you start a company in Dubai, handle government
            paperwork, prepare a visa application or plan a trip abroad.
          </p>
          <div className={styles.actions}>
            <Link href="#services">
              Explore services <ArrowDown aria-hidden="true" size={17} />
            </Link>
            <Link href="#inquiry-form">
              Request assistance <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
        <span className={styles.location}>
          <MapPin aria-hidden="true" size={15} /> Business Bay, Dubai
        </span>
      </section>
      <Services />
    </>
  );
}
