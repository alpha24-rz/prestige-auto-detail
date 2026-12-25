import { STUDIO, STUDIO_PILLARS } from "@/data/studio";

export function HeritageSection() {
  return (
    <section
      id="tentang"
      className="mission-section"
      aria-labelledby="mission-heading"
    >
      <div className="ghost-watermark" aria-hidden="true">
        {STUDIO.watermark}
      </div>

      <div className="container mission-inner">
        <div className="mission-banner">
          <img
            src={STUDIO.missionImage}
            alt="Visual editorial supercar di dalam studio bersih Prestige Auto Detailer"
            width={1600}
            height={1067}
            loading="lazy"
            className="mission-bg-img"
          />
          <div className="mission-scrim" aria-hidden="true" />

          <div className="mission-copy">
            <p className="mission-kicker">SEJAK {STUDIO.foundedYear}</p>
            <h2 id="mission-heading">Presisi dari Hang Lekir ke Alam Sutera</h2>
            <p>
              Dirintis oleh {STUDIO.founderName} sejak {STUDIO.foundedYear}, Prestige Auto Detailer dipercaya merawat mobil mewah, sportscar, hingga supercar.
            </p>
            <p>
              Dilengkapi ruang isolasi khusus V-KOOL PPF dan telah diulas media otomotif nasional GridOto serta OtoDriver.
            </p>
            <a
              href={STUDIO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mission-link"
            >
              Lihat Dokumentasi YouTube Resmi
            </a>
          </div>
        </div>

        <ol className="pillars-row">
          {STUDIO_PILLARS.map((pillar) => (
            <li key={pillar.index} className="pillar-card">
              <span className="pillar-index" aria-hidden="true">
                {pillar.index}
              </span>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
