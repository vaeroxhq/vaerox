import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useState } from "react";
import { SERVICES } from "@/lib/services-data";

const steps = [
  [
    "Detect",
    "A company starts hiring",
    "A software company posts three sales roles. The workflow saves the job links and checks whether the account is already in your CRM.",
  ],
  [
    "Research",
    "Find the right person",
    "The account brief identifies the sales leader, lists the open roles and flags missing information for your rep to verify.",
  ],
  [
    "Review",
    "Give your rep the final say",
    "Your rep reviews a suggested opener about onboarding new hires, checks the sources and decides whether to reach out.",
  ],
  [
    "Follow up",
    "Keep the next step visible",
    "When a prospect asks to reconnect next quarter, the workflow assigns a reminder to the account owner and pauses further outreach.",
  ],
];
const offers = [
  ["GTM audit", "Find where leads get lost and decide what to fix first."],
  ["Account research", "Give reps a sourced brief on each company and its buyers."],
  ["Personalized outbound", "Prepare relevant messages for your team to review."],
  ["CRM automation", "Route replies, remove duplicates and assign follow-ups."],
  ["Fractional GTM engineering", "Get ongoing engineering support for your sales systems."],
];
export function Hero() {
  const [active, setActive] = useState(0);
  return (
    <>
      <section className="vx-intro">
        <div className="vx-copy">
          <div className="vx-label">
            <i />
            GTM engineering studio
          </div>
          <h1>
            Know who to <br />
            reach out to<span className="text-signal">.</span> <br />
            <span className="text-signal">And when.</span>
          </h1>
          <p>
            We help B2B sales teams spot buying signals, research accounts and track each follow-up
            in their CRM.
          </p>
          <div className="vx-actions">
            <Link to="/contact" search={{ offer: "gtm-systems-audit" }}>
              Request a GTM audit <ArrowUpRight size={18} />
            </Link>
            <a href="#workflow">
              See how it works <ArrowRight size={17} />
            </a>
          </div>
        </div>
        <div className="vx-plot" aria-hidden="true">
          <img src="/signal-field.svg" width="640" height="540" alt="" fetchPriority="high" />
          <span>Hiring signal</span>
        </div>
      </section>
      <section id="workflow" className="vx-section">
        <div>
          <div className="vx-label">01 / Example workflow</div>
          <h2>From a job post to a sales conversation.</h2>
          <Link to="/work" className="vx-more">
            Explore the prototype <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="vx-demo">
          <div className="vx-options">
            {steps.map(([label], i) => (
              <button
                type="button"
                key={label}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="vx-example">
            <span className="vx-label">Step 0{active + 1} / 04</span>
            <h3>{steps[active][1]}</h3>
            <p>{steps[active][2]}</p>
          </div>
        </div>
      </section>
      <section className="vx-section">
        <div>
          <div className="vx-label">02 / Services</div>
          <h2>Where does your sales process slow down?</h2>
          <Link to="/services" className="vx-more">
            Compare services <ArrowRight size={16} />
          </Link>
        </div>
        <div>
          {SERVICES.map((s, i) => (
            <Link key={s.slug} className="vx-offer" to="/services/$slug" params={{ slug: s.slug }}>
              <div>
                <h3>{offers[i][0]}</h3>
                <p>{offers[i][1]}</p>
              </div>
              <ArrowUpRight size={20} />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
