import { useEffect, useState } from "react";

const bilibiliUrl = "https://www.bilibili.com/video/BV138u56HErL/";
const detailPages = Array.from({ length: 12 }, (_, index) =>
  `/details/page-${String(index + 28).padStart(2, "0")}.webp`,
);

function App() {
  const [view, setView] = useState("cover");

  useEffect(() => {
    const updateFromHash = () => setView(window.location.hash === "#details" ? "details" : "cover");
    updateFromHash();
    window.addEventListener("hashchange", updateFromHash);
    return () => window.removeEventListener("hashchange", updateFromHash);
  }, []);

  const openDetails = () => {
    window.location.hash = "details";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const backToCover = () => {
    window.location.hash = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (view === "details") {
    return (
      <main className="details-page">
        <header className="detail-nav">
          <button className="brand" onClick={backToCover} aria-label="返回作品封面">
            咏絮 <span>YONGSU</span>
          </button>
          <div className="detail-nav__title">江永女书首饰品牌系列设计</div>
          <button className="back-button" onClick={backToCover}>返回封面 <span>↗</span></button>
        </header>

        <section className="film-section" aria-labelledby="film-title">
          <div className="section-label">PROJECT FILM / BILIBILI</div>
          <div className="film-card">
            <img src="/covers/cover-04-yongsu-video.jpg" alt="咏絮项目视频封面" />
            <a
              className="film-image-link"
              href={bilibiliUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="观看咏絮项目视频"
            />
          </div>
          <p id="film-title">点击“观看视频”将在哔哩哔哩打开《咏絮》项目视频。</p>
        </section>

        <section className="project-pages" aria-label="咏絮项目作品介绍">
          <div className="section-label">PROJECT DOCUMENTATION / 01—12</div>
          {detailPages.map((src, index) => (
            <figure key={src} className="project-page">
              <img src={src} alt={`咏絮项目介绍第 ${index + 1} 页`} loading={index < 2 ? "eager" : "lazy"} />
            </figure>
          ))}
        </section>

        <footer className="detail-footer">
          <span>SUMENGJIAO / DESIGN PORTFOLIO</span>
          <button onClick={backToCover}>回到顶部</button>
        </footer>
      </main>
    );
  }

  return (
    <main className="cover-page">
      <div className="cover-page__grain" aria-hidden="true" />
      <div className="cover-page__topline">
        <span>SUMENGJIAO / 2026</span>
        <span>JEWELRY BRAND SERIES DESIGN</span>
      </div>
      <section className="cover-stage">
        <div className="cover-artwork">
          <img src="/covers/cover-04-yongsu.webp" alt="咏絮——江永女书首饰品牌系列设计" />
          <button className="cover-details-hotspot" onClick={openDetails} aria-label="查看项目详情" />
        </div>
      </section>
      <div className="cover-page__footer">
        <span>咏絮 / 江永女书首饰品牌系列设计</span>
        <button onClick={openDetails}>SCROLL TO EXPLORE <i /></button>
      </div>
    </main>
  );
}

export default App;
