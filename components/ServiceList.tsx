import { services } from "@/content/services";

export default function ServiceList() {
  return (
    <section className="section light" aria-labelledby="layanan-title">
      <div className="site-container">
        <p className="eyebrow">Layanan</p>
        <h2 id="layanan-title" className="type-h2 section-title">
          Yang bisa saya kerjakan.
        </h2>
        <div className="service-list">
          {services.map((service) => (
            <div key={service.name} className="service-row">
              <h3 className="type-h3 service-name">{service.name}</h3>
              <p className="service-desc">{service.forWho}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
