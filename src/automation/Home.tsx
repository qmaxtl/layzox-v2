import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { demos, solutions } from "./data";
import { AuditBanner } from "./Shell";
import StudioScene from "./StudioScene";
import "./home.css";

export default function Home() {
  const [selected, setSelected] = useState(0);
  const example = demos[selected];
  return (
    <div className="lx-home">
      <StudioScene />
      <section className="studio-catalogue" aria-labelledby="practice-title">
        <header><div><p className="lx-kicker">Automation solutions</p><h2 id="practice-title">What does your team<br/>need to automate?</h2></div>
          <Link className="lx-text" to="/solutions">Browse all solutions <ArrowUpRight/></Link></header>
        <div className="practice-columns">{["Operations", "Customer teams", "Connected systems"].map(practice => (
          <section key={practice}><h3>{practice}</h3>{solutions.filter(solution => solution.practice === practice).map(solution => (
            <Link key={solution.slug} to={`/solutions/${solution.slug}`}><solution.icon size={26} aria-hidden="true"/>
              <div><strong>{solution.name}</strong><p>{solution.description}</p></div><ArrowUpRight size={18} aria-hidden="true"/>
            </Link>
          ))}</section>
        ))}</div>
      </section>
      <section className="lx-human">
                  <figure className="lx-portrait">
            <img src="/automation-professional.webp" alt="Professional at a desk with an open laptop" width="1086" height="1448" loading="lazy" />
          </figure>
        <div><p className="lx-kicker">Implementation approach</p><h2>From a manual task to a working system.</h2><ol className="build-method"><li><strong>Map the handoffs</strong><span>Identify the trigger, the owner and the information each person needs.</span></li><li><strong>Connect the tools</strong><span>Build the routing rules, integrations and exception handling.</span></li><li><strong>Review with your team</strong><span>Test the workflow against real operating scenarios before rollout.</span></li></ol><Link className="lx-text" to="/discovery">Map your first workflow <ArrowRight /></Link></div>
      </section>
      <section className="industry-lab">
        <div className="industry-inner"><div className="industry-heading"><p className="lx-kicker">Experience lab</p><h2>Where does work<br/>slow down?</h2><p>Select a team to follow a sample request through its decisions and handoffs.</p></div>
          <div className="lab-switch" role="group" aria-label="Choose team workflow">
            {["Sales","Customer support","Operations","Messaging","Travel","Manufacturing","Education"].map((label,i)=><button type="button" key={label} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{label}</button>)}
          </div>
          <div className="industry-example" key={example.name} aria-live="polite"><div><p className="lx-kicker">Illustrative workflow</p><h3>{example.name}</h3><p>{example.sample}</p><Link className="lx-text" to={`/lab?workflow=${selected}`}>Run simulation <ArrowUpRight/></Link></div>
            <ol>{example.steps.map((step,i)=><li key={step}><strong>{step}</strong><small style={{display:"block",fontSize:".82em",fontWeight:400,marginTop:4}}>{example.details[i]}</small></li>)}</ol></div>
        </div>
      </section>
      <section className="lx-measure"><div><p className="lx-kicker">ROI calculator</p><h2>What is the manual work costing you?</h2></div><Link className="lx-cta" to="/roi">Estimate your savings <ArrowUpRight /></Link></section>
      <AuditBanner />
    </div>
  );
}
