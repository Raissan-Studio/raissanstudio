const services = [
  {
    name: "Website",
    desc: "Biar orang kenal usahamu dan gampang menghubungi.",
    sketch: "page" as const,
  },
  {
    name: "Aplikasi web",
    desc: "Biar data dan kerjaan nggak tercecer.",
    sketch: "table" as const,
  },
  {
    name: "MVP",
    desc: "Biar idemu bisa dicoba sebelum dibangun penuh.",
    sketch: "phone" as const,
  },
];

function Sketch({ kind }: { kind: "page" | "table" | "phone" }) {
  if (kind === "page") {
    return (
      <div className="sketch sketch-page" aria-hidden="true">
        <div className="sk-bar">
          <span />
          <span />
          <span />
        </div>
        <div className="sk-hero" />
        <div className="sk-line" />
        <div className="sk-line short" />
        <div className="sk-btn" />
      </div>
    );
  }
  if (kind === "table") {
    return (
      <div className="sketch sketch-table" aria-hidden="true">
        <div className="sk-table-head">
          <span />
          <span />
          <span />
        </div>
        <div className="sk-table-row">
          <span />
          <span />
          <span className="sk-pill" />
        </div>
        <div className="sk-table-row">
          <span />
          <span />
          <span className="sk-pill muted" />
        </div>
        <div className="sk-table-row">
          <span />
          <span />
          <span className="sk-pill" />
        </div>
      </div>
    );
  }
  return (
    <div className="sketch sketch-phone" aria-hidden="true">
      <div className="sk-phone">
        <div className="sk-phone-notch" />
        <div className="sk-phone-line" />
        <div className="sk-phone-line short" />
        <div className="sk-phone-block" />
        <div className="sk-phone-btn" />
      </div>
    </div>
  );
}

export default function ServiceList() {
  return (
    <section className="section light" aria-labelledby="layanan-title">
      <div className="site-container">
        <h2 id="layanan-title" className="type-h2 section-title">
          Mau dibikinin yang mana?
        </h2>
        <div className="service-grid">
          {services.map((service) => (
            <div key={service.name} className="service-card">
              <Sketch kind={service.sketch} />
              <h3 className="type-h3 service-name">{service.name}</h3>
              <p className="service-desc">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
