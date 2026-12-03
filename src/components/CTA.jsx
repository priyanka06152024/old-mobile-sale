import { ArrowUpRight } from "./Icons";
export default function CTA() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <span className="eyebrow pale">LET’S GET YOU CONNECTED</span>
          <h2>
            Looking for your next
            <br />
            <em>perfect phone?</em>
          </h2>
          <p>Drop by our store or speak with our team today.</p>
        </div>
        <a
          className="btn btn-yellow"
          href="https://wa.me/918527928750"
          target="_blank"
          rel="noreferrer"
        >
          Talk to us <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}
