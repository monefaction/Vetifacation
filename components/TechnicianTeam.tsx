import Image from "next/image";
import { technicians } from "@/data/technicians";
import styles from "./technician-team.module.css";
export default function TechnicianTeam() {
  return <section className={styles.section} aria-labelledby="technician-team-title">
    <div className={styles.container}>
      <p className={styles.eyebrow}>OUR CARE TEAM</p>
      <h2 id="technician-team-title" className={styles.heading}>Meet Our Veterinary Technicians</h2>
      <div className={styles.grid}>{technicians.map((person) => <article key={person.id} className={styles.card}>
        <div className={styles.photo}><Image src={`/images/team/${person.image}`} alt={person.alt} fill sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1200px) 45vw, 550px" className={styles.image} /></div>
        <div className={styles.body}><h3>{person.name}</h3>
          {person.id === "victoria" && <p className={styles.role}>Veterinary Technician</p>}
          {person.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </article>)}</div>
    </div>
  </section>;
}
