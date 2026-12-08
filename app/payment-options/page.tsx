import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { contactConfig } from "@/config/contact";
import { bookingConfig } from "@/config/booking";
import styles from "./payment-options.module.css";
import CherryCalculator from "./CherryCalculator";

export const metadata: Metadata = {
  title: "Payment Options & Pet Insurance",
  description:
    "Understand pet insurance claims, explore payment and financing information, and plan for your pet’s care with Vetifaction in Greater Houston.",
  alternates: { canonical: "/payment-options" },
  openGraph: {
    title: "Payment Options & Pet Insurance | Vetifaction",
    description:
      "Compassionate care. Clear payment options. Insurance documentation and responsible financial planning for your pet’s care.",
    url: "https://vetifaction.com/payment-options",
    type: "website",
  },
};

const assets = "/images/payment-options/";
const steps = [
  {
    title: "Confirm Your Coverage",
    icon: "coverage_document_search",
    text: "Contact your insurer before your appointment to confirm covered services, exclusions, deductibles and reimbursement limits.",
  },
  {
    title: "Receive Veterinary Care",
    icon: "veterinary_stethoscope",
    text: "Your pet receives appropriate veterinary care based on your consultation and the agreed treatment plan.",
  },
  {
    title: "Pay Your Invoice",
    icon: "payment_invoice",
    text: "Plan to pay at the time of service unless a different payment arrangement has been specifically confirmed in advance.",
  },
  {
    title: "Submit Your Claim",
    icon: "submit_claim",
    text: "Submit your itemized invoice and required medical records to your insurer. We can provide the documentation we have available.",
  },
  {
    title: "Receive Eligible Reimbursement",
    icon: "reimbursement_shield_check",
    text: "Your insurer reviews your claim and determines any eligible reimbursement according to your policy’s terms.",
  },
];

function Actions() {
  return (
    <div className={styles.actions}>
      <a href={contactConfig.phoneHref} className={styles.call}>
        <Image
          src={`${assets}phone_white.webp`}
          alt=""
          width={28}
          height={28}
          sizes="28px"
        />
        <span>
          Call Us Now<small>{contactConfig.phone}</small>
        </span>
      </a>
      <a href={bookingConfig.url} className={styles.book}>
        <Image
          src={`${assets}calendar_teal.webp`}
          alt=""
          width={25}
          height={26}
          sizes="25px"
        />
        <span>Book an Appointment</span>
      </a>
    </div>
  );
}

function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="payment-title">
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}>Payment Options &amp; Pet Insurance</p>
        <h1 id="payment-title">
          Compassionate care.
          <br />
          Clear payment options.
        </h1>
        <p>
          At Vetifaction, we understand that veterinary expenses can be
          unexpected. We want you to feel informed about your payment options so
          you can focus on what matters most: your pet’s health, comfort, and
          quality of life.
        </p>
        <Actions />
      </div>
      <div className={styles.heroArt}>
        <Image
          className={styles.heroLeaves}
          src={`${assets}green_leaves_right.webp`}
          alt=""
          width={395}
          height={450}
          sizes="(max-width: 700px) 150px, 220px"
        />
        <Image
          className={styles.heroPets}
          src={`${assets}payment_hero_bulldog_persian_cat.webp`}
          alt="Bulldog and Persian cat resting together on a soft blanket"
          width={1200}
          height={800}
          sizes="(max-width: 700px) 92vw, (max-width: 1200px) 45vw, 560px"
          fetchPriority="high"
          priority
        />
        <Image
          className={styles.heroHeart}
          src={`${assets}heart_orange.webp`}
          alt=""
          width={244}
          height={202}
          sizes="60px"
        />
      </div>
    </section>
  );
}

function Insurance() {
  return (
    <section className={styles.insurance} aria-labelledby="insurance-title">
      <div className={styles.sectionIntro}>
        <Image
          src={`${assets}header_shield_paw.webp`}
          alt=""
          width={80}
          height={80}
          sizes="72px"
        />
        <div>
          <p className={styles.eyebrow}>Pet Insurance</p>
          <h2 id="insurance-title">We welcome clients with pet insurance.</h2>
          <p>
            If your pet is insured, you may submit eligible veterinary expenses
            to your insurance provider. Vetifaction can provide itemized
            invoices and available medical documentation to support your claim.
          </p>
        </div>
      </div>
      <div className={styles.process}>
        <h3>How the insurance process works</h3>
        <ol className={styles.steps}>
          {steps.map((step, index) => (
            <li key={step.icon}>
              <div className={styles.stepVisual}>
                <span className={styles.number} aria-hidden="true">
                  {index + 1}
                </span>
                <Image
                  src={`${assets}icon_${step.icon}_mint_circle.webp`}
                  alt=""
                  width={256}
                  height={256}
                  sizes="88px"
                />
              </div>
              <h4>{step.title}</h4>
              <p>{step.text}</p>
              {index < steps.length - 1 && (
                <span className={styles.arrow} aria-hidden="true">
                  <ArrowRight width={25} height={25} />
                </span>
              )}
            </li>
          ))}
        </ol>
        <aside className={styles.note}>
          <Image
            src={`${assets}important_note_exclamation.webp`}
            alt=""
            width={28}
            height={28}
            sizes="28px"
          />
          <div>
            <h4>Please note</h4>
            <p>
              Coverage and reimbursement are not guaranteed. Most policies
              require you to pay upfront and seek reimbursement. Any
              direct-payment arrangement must be confirmed before your
              appointment. Coverage for hospice, palliative care and euthanasia
              varies by policy; check with your insurer.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Financing() {
  return (
    <section className={styles.financing} aria-labelledby="financing-title">
      <p className={styles.eyebrow}>Explore your options</p>
      <h2 id="financing-title">Payment Plans &amp; Financing</h2>
      <p className={styles.intro}>
        If you need help managing eligible out-of-pocket expenses, you may
        explore the financing providers below. Please review each plan’s terms
        before making a decision.
      </p>
      <div className={styles.financeGrid}>
        <article className={`${styles.financeCard} ${styles.cherry}`}>
          <h3 className={styles.provider}>
            <Image
              src={`${assets}cherry-logo.svg`}
              alt="Cherry"
              width={170}
              height={50}
              unoptimized
            />
          </h3>
          <h4>Flexible payment plans for veterinary care.</h4>
          <p>
            Cherry offers payment plans with different repayment terms.
            Qualifying plans may offer 0% APR, depending on eligibility and the
            offer available.
          </p>
          <div className={styles.financeActions}>
            <a
              href="https://withcherry.com/veterinary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore Cherry Financing <ArrowUpRight aria-hidden="true" width={14} height={14} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href="https://withcherry.com/consumers"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cherry Consumer Information <ArrowUpRight aria-hidden="true" width={14} height={14} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </article>
        <article className={`${styles.financeCard} ${styles.carecredit}`}>
          <h3 className={styles.provider}>
            <Image
              src={`${assets}carecredit-logo.png`}
              alt="CareCredit"
              width={190}
              height={49}
              sizes="190px"
            />
          </h3>
          <h4>Healthcare financing for eligible pet expenses.</h4>
          <p>
            CareCredit is a healthcare credit card that can be used at
            participating veterinary practices. Qualifying purchases may be
            eligible for promotional financing, subject to the offer’s terms.
          </p>
          <div className={styles.financeActions}>
            <a
              href="https://www.carecredit.com/vetmed/"
              target="_blank"
              rel="noopener noreferrer"
            >
              CareCredit Veterinary Financing <ArrowUpRight aria-hidden="true" width={14} height={14} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href="https://www.carecredit.com/apply/"
              target="_blank"
              rel="noopener noreferrer"
            >
              CareCredit Application <ArrowUpRight aria-hidden="true" width={14} height={14} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </article>
      </div>
      <aside className={styles.financeNote}>
        Approval is not guaranteed. Interest rates, fees, repayment periods and
        promotional terms depend on the provider and the specific offer. Some
        CareCredit promotional offers involve deferred interest if the balance
        is not paid in full by the deadline. The Cherry calculator below is configured for Vetifaction PLLC.
        CareCredit participation has not been confirmed. Contact us to confirm
        eligible services and payment arrangements before your appointment.
      </aside>
    </section>
  );
}

function Commitment() {
  return (
    <section className={styles.commitment} aria-labelledby="commitment-title">
      <Image
        src={`${assets}green_heart_healthcare_badge.webp`}
        alt=""
        width={256}
        height={256}
        sizes="(max-width: 700px) 72px, 110px"
      />
      <div>
        <p className={styles.eyebrow}>
          Our Commitment to Responsible Financial Planning
        </p>
        <h2 id="commitment-title">
          We do not recommend interest-based financing.
        </h2>
        <p>
          We understand that veterinary expenses can be stressful, and every
          family’s financial circumstances are different. We encourage clients
          to explore payment options that avoid interest whenever possible.
        </p>
        <p>
          Before entering into a financing agreement, please review all
          repayment terms, fees, and conditions. In particular, understand the
          consequences of missing payments or failing to pay a promotional
          balance in full by its deadline.
        </p>
        <p>
          We also encourage timely payment of veterinary invoices and choosing
          payment arrangements that fit comfortably within your financial means.
        </p>
        <p>
          Our goal is to help you make informed financial decisions while
          keeping your pet’s comfort and wellbeing at the center of care.
        </p>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className={styles.cta} aria-labelledby="payment-help-title">
      <Image
        className={styles.ctaLeaves}
        src={`${assets}green_leaves_left.webp`}
        alt=""
        width={261}
        height={450}
        sizes="130px"
      />
      <div className={styles.ctaPets}>
        <Image
          src={`${assets}pets_bernese_dog_grey_cat.webp`}
          alt="Bernese Mountain Dog and gray cat resting side by side"
          width={950}
          height={601}
          sizes="(max-width: 700px) 85vw, (max-width: 1100px) 35vw, 360px"
        />
      </div>
      <div className={styles.ctaCopy}>
        <p className={styles.eyebrow}>We&apos;re here to help.</p>
        <h2 id="payment-help-title">Need help choosing a payment option?</h2>
        <p>
          Have questions about payment options or insurance documentation?
          Contact Vetifaction before your appointment, and we will be happy to
          explain the available options.
        </p>
        <Actions />
      </div>
      <div className={styles.slogan}>
        <Image
          src={`${assets}heart_orange.webp`}
          alt=""
          width={244}
          height={202}
          sizes="52px"
        />
        <Image
          src={`${assets}decorative_slogan_cutout.webp`}
          alt="Care, comfort and compassion. Unleashed."
          width={363}
          height={307}
          sizes="180px"
        />
      </div>
    </section>
  );
}

const paymentFaqs = [
  {
    "question": "Does Vetifaction accept pet insurance for mobile veterinary visits?",
    "paragraphs": [
      "Vetifaction welcomes clients who have pet insurance. Most pet insurance policies work through reimbursement, meaning you pay for your pet's veterinary care and then submit a claim to your insurance provider. We can provide itemized invoices and available medical documentation to support your claim. Coverage and reimbursement depend on your individual policy."
    ]
  },
  {
    "question": "Does pet insurance cover in-home veterinary visits?",
    "paragraphs": [
      "Some pet insurance policies may cover eligible veterinary services provided during an in-home visit. However, coverage for house-call fees, travel charges, examinations, diagnostics, and treatments varies by insurer and policy. Before scheduling mobile veterinary care in Greater Houston, contact your insurance provider to confirm which expenses may qualify for reimbursement."
    ]
  },
  {
    "question": "How do I submit a pet insurance claim after a Vetifaction appointment?",
    "paragraphs": [
      "After your appointment, request your itemized veterinary invoice and any available medical documentation required by your insurer. Submit these documents through your insurance company's claim process. Your insurer will review your claim and determine whether reimbursement is available based on your policy's coverage, exclusions, deductible, and reimbursement limits."
    ]
  },
  {
    "question": "Do I have to pay upfront if I have pet insurance?",
    "paragraphs": [
      "Yes, you should plan to pay for your Vetifaction appointment at the time of service unless a different payment arrangement has been specifically confirmed in advance. Most pet insurance providers reimburse eligible expenses after a claim is submitted and approved. Having pet insurance does not automatically mean your veterinary bill will be paid directly by your insurer."
    ]
  },
  {
    "question": "Does pet insurance cover in-home euthanasia, hospice, and palliative care?",
    "paragraphs": [
      "Some pet insurance policies may cover certain end-of-life veterinary services, including hospice care, palliative care, or in-home euthanasia. Coverage for cremation and aftercare may differ or be excluded. Because benefits vary significantly between policies, we recommend contacting your insurance provider before your appointment to confirm eligible services and reimbursement requirements."
    ]
  },
  {
    "question": "Does pet insurance cover wellness visits, sick pet care, and diagnostics?",
    "paragraphs": [
      "Coverage depends on your insurance plan. Accident-and-illness policies may cover certain eligible examinations, diagnostic tests, and treatments, while routine wellness and preventive care may require a separate wellness benefit. Senior pet care is generally evaluated according to the specific services provided and your policy's terms. Always verify coverage with your insurer."
    ]
  },
  {
    "question": "Can Vetifaction bill my pet insurance company directly?",
    "paragraphs": [
      "Direct payment arrangements should not be assumed. Most pet insurance claims involve the pet owner paying the veterinary invoice and requesting reimbursement afterward. If your insurer offers direct payment, contact Vetifaction before your appointment to ask whether a specific arrangement can be supported and confirmed."
    ]
  },
  {
    "question": "What payment options are available for Vetifaction mobile veterinary care?",
    "paragraphs": [
      "Payment is generally due at the time of your veterinary visit unless another arrangement has been confirmed in advance. Our Payment Options page also provides general information about Cherry and CareCredit financing programs. The Cherry calculator on this page is configured for Vetifaction PLLC; approval and available terms are determined by Cherry. CareCredit participation has not been confirmed. Please contact us to confirm eligible services and payment arrangements before your appointment."
    ]
  },
  {
    "question": "Can I use CareCredit for an in-home veterinary appointment?",
    "paragraphs": [
      "CareCredit is a healthcare credit card that may be used for eligible veterinary expenses at participating providers. However, Vetifaction's CareCredit participation has not been confirmed. Contact us before applying or planning to use CareCredit for an appointment. Promotional financing terms, credit approval, fees, and potential interest charges are determined by CareCredit."
    ]
  },
  {
    "question": "Does Cherry offer payment plans for veterinary care?",
    "paragraphs": [
      "Cherry offers financing plans for eligible veterinary expenses through participating practices. Repayment terms and interest rates depend on the applicant's eligibility and the available offer. Some qualifying plans may offer 0% APR, but approval and interest-free financing are not guaranteed. Use the Cherry calculator configured for Vetifaction PLLC to explore estimates, and contact us to confirm eligible services before your appointment. Vetifaction does not make credit approval decisions."
    ]
  },
  {
    "question": "Are interest-free payment plans available for veterinary care?",
    "paragraphs": [
      "Some financing providers offer qualifying 0% APR plans or promotional payment arrangements, depending on eligibility and provider participation. However, a deferred-interest promotion is not the same as a true 0% APR offer. If a deferred-interest balance is not paid in full by the promotional deadline, interest may be charged from the original purchase date.",
      "Vetifaction encourages clients to consider payment options that avoid interest whenever possible and to review all financing terms carefully before making a decision."
    ]
  },
  {
    "question": "How much does an in-home veterinarian cost in Greater Houston?",
    "paragraphs": [
      "The cost of mobile veterinary care depends on the services your pet needs, the examination or treatment involved, and any applicable visit-related charges. Vetifaction provides in-home veterinary services across its designated Greater Houston service areas. For information about expected costs and payment arrangements, contact our team before booking an appointment."
    ]
  }
];

function PaymentFAQs() {
  return (
    <section className={styles.faq} aria-labelledby="payment-faq-title">
      <h2 id="payment-faq-title">Frequently Asked Questions</h2>
      <p className={styles.faqIntro}>
        Helpful answers about pet insurance, mobile veterinary care, payment options, and financing.
      </p>
      <div className={styles.faqList}>
        {paymentFaqs.map((faq, index) => (
          <details className={styles.faqItem} key={faq.question}>
            <summary>
              <h3>{index + 1}. {faq.question}</h3>
            </summary>
            <div className={styles.faqAnswer}>
              {faq.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </details>
        ))}
      </div>
      <div className={styles.faqHelp}>
        <p><strong>Have more questions about payment options or pet insurance?</strong></p>
        <p>
          Call Vetifaction at <a href={contactConfig.phoneHref}><strong>+1 (346) 558-0379</strong></a>{" "}
          or <a href={bookingConfig.url}>book an appointment</a> to discuss your pet&apos;s care needs.
        </p>
      </div>
    </section>
  );
}

export default function PaymentOptionsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Hero />
        <Insurance />
        <Financing />
        <section className={styles.calculatorSection} aria-labelledby="cherry-calculator-title">
          <p className={styles.eyebrow}>Optional financing</p>
          <h2 id="cherry-calculator-title">Explore Cherry Payment Plans</h2>
          <p>Explore estimated payment options for eligible veterinary expenses. Review available terms and payment amounts before deciding whether to apply.</p>
          <CherryCalculator />
          <p className={styles.calculatorDisclosure}>Financing is optional. The $750 starting amount is an example, not a Vetifaction service price. Calculator results are estimates, not guaranteed financing offers. Approval is subject to Cherry’s eligibility criteria; APR, repayment periods and available terms may vary. Interest-free offers are not guaranteed. Vetifaction does not make credit approval decisions.</p>
        </section>
        <Commitment />
        <PaymentFAQs />
        <FinalCTA />
      </div>
    </div>
  );
}
