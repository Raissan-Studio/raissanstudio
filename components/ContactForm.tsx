export default function ContactForm() {
  return (
    <section className="section" id="cerita" aria-labelledby="kontak-title">
      <div className="site-container layout-grid contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">Kontak</p>
          <h2 id="kontak-title" className="type-h2 section-title">
            Cerita aja dulu.
          </h2>
          <p className="contact-lead">
            Ceritakan apa yang lagi kamu pikirkan. Nanti kita lihat bareng
            bentuk bantuannya.
          </p>
        </div>

        <div className="contact-form-wrap">
          <form className="contact-form" action="#" method="post">
            <div className="field-group">
              <label className="field-label" htmlFor="nama">
                Nama
              </label>
              <input
                className="field"
                id="nama"
                name="nama"
                type="text"
                autoComplete="name"
                required
                minLength={2}
                maxLength={60}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="kontak">
                Email atau WhatsApp
              </label>
              <input
                className="field"
                id="kontak"
                name="kontak"
                type="text"
                autoComplete="email"
                required
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="kebutuhan">
                Kebutuhan <span className="field-optional">(opsional)</span>
              </label>
              <select className="field" id="kebutuhan" name="kebutuhan" defaultValue="">
                <option value="">Belum tahu</option>
                <option value="website">Website</option>
                <option value="aplikasi-web">Aplikasi web</option>
                <option value="mvp">MVP</option>
              </select>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="cerita-pesan">
                Cerita
              </label>
              <textarea
                className="field field-textarea"
                id="cerita-pesan"
                name="cerita"
                rows={5}
                required
                minLength={10}
                maxLength={500}
              />
            </div>

            <div className="field-honeypot" aria-hidden="true">
              <label htmlFor="website-url">Website</label>
              <input
                id="website-url"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <p className="form-note type-label">
              Data ini dipakai untuk membalas pesanmu dan diteruskan lewat layanan
              form pihak ketiga.
            </p>

            <button type="submit" className="btn btn-primary form-submit">
              Kirim cerita
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
