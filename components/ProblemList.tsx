const problems = [
  {
    chat: "Kak, pesanan saya yang kemarin gimana?",
    answer: "Detailnya dikumpulkan dengan format yang sama, jadi lebih gampang dicek.",
  },
  {
    chat: "Bukanya jam berapa? Alamatnya di mana?",
    answer: "Info yang sering ditanyain dikumpulkan di satu halaman.",
  },
  {
    chat: "Aku punya ide, tapi mulai dari mana?",
    answer: "Kita mulai dari versi kecil, lalu dicoba ke calon pengguna.",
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
