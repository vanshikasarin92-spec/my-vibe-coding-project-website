import { TOOLS, PRACTICES, TEST_SETUP, TEST_SETUP_NOTE } from './data/testing.js';
import RichText from '../../shared/components/RichText.jsx';

// Testing & tools: toolkit table, what to test with on each platform, and testing practices.
export default function Testing() {
  return (
    <section className="view" id="v-testing" aria-labelledby="h-testing">
      <div className="view-head">
        <h2 id="h-testing">Testing and tools</h2>
        <p className="lede">
          Automated scanners find a portion of issues quickly. Keyboard, screen reader and zoom
          passes find the rest. Usability testing with disabled people finds what neither catches.
        </p>
      </div>
      <div className="tablewrap">
        <table>
          <caption>Recommended toolkit</caption>
          <thead>
            <tr>
              <th scope="col">Tool</th>
              <th scope="col">Platform</th>
              <th scope="col">Used by</th>
              <th scope="col">Best for</th>
            </tr>
          </thead>
          <tbody>
            {TOOLS.map((tool) => (
              <tr key={tool.name}>
                <th scope="row">
                  <RichText text={tool.name} />
                </th>
                <td>{tool.platform}</td>
                <td>{tool.usedBy}</td>
                <td>{tool.bestFor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="block">
        <h3 id="h-test-setup">Test with, by platform</h3>
        <div className="cards">
          {TEST_SETUP.map((p) => (
            <div key={p.id} className="card" data-platform={p.id}>
              <h4>{p.label}</h4>
              <ul className="list small">
                {p.items.split(' · ').map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="small muted">{TEST_SETUP_NOTE}</p>
      </div>
      <h3 id="h-practices">Testing practices</h3>
      <div className="cards">
        {PRACTICES.map((p) => (
          <div key={p.title} className="card">
            <h4>{p.title}</h4>
            <p>{p.text}</p>
            {p.link && (
              <p className="meta">
                <a href={p.link.href}>{p.link.label}</a>
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
