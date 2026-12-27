const problems = [
  {
    chat: "Kak, pesanan saya yang kemarin gimana?",
    answer: "Detail pesanan dikumpulkan dalam format yang sama.",
  },
  {
    chat: "Bukanya jam berapa? Alamatnya di mana?",
    answer: "Satu halaman berisi info yang sering ditanyain.",
  },
  {
    chat: "Aku punya ide, tapi mulai dari mana?",
    answer: "Bikin versi kecil dulu, coba ke pengguna.",
  },
];

export default function ProblemList() {
  return (
    <section className="section light" aria-labelledby="masalah-title">
      <div className="site-container">
        <h2 id="masalah-title" className="type-h2 section-title">
          Pernah ngalamin ini?
        </h2>
        <div className="problem-list">
          {problems.map((item) => (
            <div key={item.chat} className="problem-row">
              <p className="problem-chat">
                <span className="problem-bubble">{item.chat}</span>
              </p>
              <p className="problem-a">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
