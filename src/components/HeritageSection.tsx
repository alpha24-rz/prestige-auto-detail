import { HERITAGE_PILLARS, STUDIO } from "@/data/studio";

export function HeritageSection() {
  return (
    <section
      id="tentang"
      className="heritage-section on-dark"
      aria-labelledby="heritage-heading"
    >
      <div className="container">
        <div className="heritage-grid">
          <div>
            <div className="motif-line" aria-hidden="true">
              <span className="motif-bar motif-bar-dark" />
              <span className="motif-label motif-label-dark">
                REKAM JEJAK SEJAK {STUDIO.foundedYear}
              </span>
            </div>

            <h2 id="heritage-heading" className="section-heading">
              Dibangun dari ketelitian, tumbuh lewat <em>kepercayaan</em> pemilik.
            </h2>

            <p className="heritage-desc">
              Didirikan pada tahun {STUDIO.foundedYear} oleh {STUDIO.founderName} di kawasan Hang Lekir, Jakarta Selatan, Prestige Auto Detailer berawal dari ketekunan di dunia otomotif dan modifikasi hingga berkembang menjadi studio rujukan bagi pemilik mobil premium, sportscar, dan supercar.
            </p>

            <ol className="heritage-pillars">
              {HERITAGE_PILLARS.map((pillar) => (
                <li key={pillar.index} className="heritage-pillar-item">
                  <span className="pillar-num" aria-hidden="true">
                    {pillar.index}
                  </span>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="heritage-actions">
              <a href="#studio" className="btn btn-light">
                Lihat Kedua Studio
              </a>
              <a
                href={STUDIO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-action-link text-action-link-dark"
              >
                Tonton Dokumentasi di YouTube Resmi
              </a>
            </div>
          </div>

          <div className="heritage-visual-frame">
            <div className="heritage-img-box">
              <img
                src={STUDIO.heritageImage}
                alt="Ilustrasi editorial mobil sport klasik hitam berkilau dengan pencahayaan hangat"
                width={1400}
                height={2489}
                loading="lazy"
              />
            </div>

            <div className="heritage-quote-plate">
              <p>
                &ldquo;One Stop Detailing &amp; Protection untuk menjaga nilai estetika dan kondisi cat kendaraan jangka panjang.&rdquo;
              </p>
              <span className="heritage-quote-meta">
                Prestige Auto Detailer · Hang Lekir &amp; Alam Sutera · Diulas GridOto &amp; OtoDriver
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

