export default function TidyMotion() {
  return (
    <div className="tidy-motion" aria-label="Contoh: chat pesanan yang berantakan disusun menjadi satu ringkasan.">
      <p className="tidy-label type-label">Contoh</p>
      <div className="tidy-stage">
        <div className="tidy-bubbles" aria-hidden="true">
          <span className="tidy-bubble b1">Kak, harganya?</span>
          <span className="tidy-bubble b2">Buat tanggal 5 ya</span>
          <span className="tidy-bubble b3">Alamatnya nyusul</span>
          <span className="tidy-bubble b4">Eh, jadinya 30 porsi</span>
        </div>
        <div className="tidy-card" aria-hidden="true">
          <p className="tidy-card-title">
            Pesanan
            <span className="tidy-dot" />
          </p>
          <dl className="tidy-rows">
            <div className="tidy-row">
              <dt>Tanggal</dt>
              <dd>5 Mei</dd>
            </div>
            <div className="tidy-row">
              <dt>Porsi</dt>
              <dd>30</dd>
            </div>
            <div className="tidy-row">
              <dt>Alamat</dt>
              <dd>Jl. Melati 12</dd>
            </div>
            <div className="tidy-row">
              <dt>Total</dt>
              <dd>Rp750.000</dd>
            </div>
          </dl>
        </div>
      </div>
      <span className="sr-only">
        Contoh: chat pesanan yang berantakan disusun menjadi satu ringkasan.
      </span>
    </div>
  );
}
