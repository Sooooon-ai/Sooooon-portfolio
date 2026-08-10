import { useEffect, useState } from "react";

const detailPages = Array.from({ length: 9 }, (_, index) =>
  `/details/page-${String(index + 40).padStart(2, "0")}.webp`,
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
            忍冬花 <span>HONEYSUCKLE</span>
          </button>
          <div className="detail-nav__title">平邑金银花 IP 全案设计</div>
          <button className="back-button" onClick={backToCover}>返回封面 <span>↗</span></button>
        </header>

        <section className="project-pages" aria-label="忍冬花项目作品介绍">
          <div className="section-label">PROJECT DOCUMENTATION / 01—09</div>
          {detailPages.map((src, index) => (
            <figure key={src} className="project-page">
              <img src={src} alt={`忍冬花项目介绍第 ${index + 1} 页`} loading={index < 2 ? "eager" : "lazy"} />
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
        <span>HONEYSUCKLE IP CASE DESIGN</span>
      </div>
      <section className="cover-stage">
        <div className="cover-artwork">
          <img src="/covers/cover-01.webp" alt="忍冬花——平邑金银花 IP 全案设计" />
          <button className="cover-details-hotspot" onClick={openDetails} aria-label="查看项目详情" />
        </div>
      </section>
      <div className="cover-page__footer">
        <span>忍冬花 / 平邑金银花 IP 全案设计</span>
        <button onClick={openDetails}>SCROLL TO EXPLORE <i /></button>
      </div>
    </main>
  );
}

export default App;
