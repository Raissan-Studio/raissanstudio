const problems = [
  {
    problem: "Pesanan tercecer di chat",
    answer: "Form pesanan yang merangkum detail.",
  },
  {
    problem: "Orang susah cari info usahamu",
    answer: "Halaman berisi layanan, jam, lokasi, kontak.",
  },
  {
    problem: "Punya ide tapi bingung mulai",
    answer: "Versi awal dengan fitur terpenting.",
  },
];

export default function ProblemList() {
  return (
    <section className="section light" aria-labelledby="masalah-title">
      <div className="site-container">
        <p className="eyebrow">Masalah</p>
        <h2 id="masalah-title" className="type-h2 section-title">
          Ada yang terasa familiar?
        </h2>
        <div className="problem-list">
          {problems.map((item) => (
            <div key={item.problem} className="problem-row">
              <p className="problem-q type-h3">{item.problem}</p>
              <p className="problem-a">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
