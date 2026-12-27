const steps = [
  { title: "Ngobrol", detail: "Ceritakan kebutuhan dan konteksnya." },
  { title: "Sepakati lingkup", detail: "Apa yang dibuat, apa yang tidak." },
  { title: "Sketsa", detail: "Lihat arah bentuknya sebelum dibangun." },
  {
    title: "Pengerjaan",
    detail: "Saya kerjakan, kamu dapat kabar mingguan.",
  },
  { title: "Uji, perbaikan, online", detail: "Dicek bareng, lalu dipublikasikan." },
];

export default function Process() {
  return (
    <section className="section light-white" aria-labelledby="cara-kerja-title">
      <div className="site-container">
        <p className="eyebrow">Cara kerja</p>
        <h2 id="cara-kerja-title" className="type-h2 section-title">
          Dari ngobrol sampai online.
        </h2>
        <ol className="process-list">
          {steps.map((step, index) => (
            <li key={step.title} className="process-step">
              <span className="process-num type-label" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="type-h3 process-title">{step.title}</h3>
              <p className="process-detail">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
