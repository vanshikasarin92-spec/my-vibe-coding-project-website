// The Research tab of Latest news and research: studies for the person's role
// first, then the rest. Studies in ./data, ordering in ./logic, the role in ./hooks.
import { useResearch } from './hooks/useResearch.js';

function Cards({ items }) {
  return (
    <div className="cards">
      {items.map((s) => (
        <article key={s.title} className="card">
          <span className="meta">{s.meta}</span>
          <h4>
            <a href={s.href}>{s.title}</a>
          </h4>
          <p className="figure">{s.figure}</p>
          <p>{s.text}</p>
        </article>
      ))}
    </div>
  );
}

export default function ResearchPanel() {
  const { role, roleName, mine, rest } = useResearch();
  return (
    <>
      <p className="lede">
        Studies and datasets to cite in roadmaps, design reviews and business cases. Check the date
        on each before quoting it. Studies by tool vendors are marked as such.
      </p>
      {role ? (
        <>
          <section className="ra-sec" aria-labelledby="h-research-mine">
            <h3 id="h-research-mine">Most useful for your role: {roleName}</h3>
            <p className="small muted">
              Based on your role. <a href="#role">Change your role</a>
            </p>
            <Cards items={mine} />
          </section>
          {rest.length > 0 && (
            <section className="ra-sec" aria-labelledby="h-research-rest">
              <h3 id="h-research-rest">More research</h3>
              <Cards items={rest} />
            </section>
          )}
        </>
      ) : (
        <section className="ra-sec" aria-labelledby="h-research-all">
          <h3 id="h-research-all">All research</h3>
          <p className="small muted">
            <a href="#role">Pick your role</a> to see the research that matters most to you first.
          </p>
          <Cards items={rest} />
        </section>
      )}
    </>
  );
}
