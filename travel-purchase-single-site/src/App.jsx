import { useEffect, useState } from "react";

const detailPages = Array.from(
  { length: 15 },
  (_, index) => `/details/page-${String(index + 4).padStart(2, "0")}.webp`,
);

function App() {
  const [showDetails, setShowDetails] = useState(() => window.location.hash === "#details");

  useEffect(() => {
    const syncView = () => setShowDetails(window.location.hash === "#details");
    window.addEventListener("hashchange", syncView);
    return () => window.removeEventListener("hashchange", syncView);
  }, []);

  const openDetails = () => {
    window.location.hash = "details";
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const backToCover = () => {
    window.location.hash = "";
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  if (showDetails) {
    return (
      <main className="details-page">
        <header className="project-header">
          <button type="button" className="brand" onClick={backToCover}>出行购 <span>TRAVEL PURCHASE</span></button>
          <p>中老年人专属出行购物 APP</p>
          <button type="button" className="back-button" onClick={backToCover}>返回封面 <span>↗</span></button>
        </header>

        <section className="documentation" aria-label="出行购项目介绍">
          <p className="eyebrow">PROJECT DOCUMENTATION / 04—18</p>
          {detailPages.map((page, index) => (
            <figure className="project-page" key={page}>
              <img src={page} alt={`出行购项目介绍第 ${index + 4} 页`} />
            </figure>
          ))}
        </section>

        <footer className="details-footer">
          <span>TRAVEL PURCHASE / 2026</span>
          <button type="button" onClick={backToCover}>返回作品封面 ↑</button>
        </footer>
      </main>
    );
  }

  return (
    <main className="cover-page">
      <header className="cover-header">
        <span>SUMENGJIAO / 2026</span>
        <span>TRAVEL PURCHASE APP DESIGN</span>
      </header>

      <section className="cover-stage" aria-label="出行购项目封面">
        <div className="cover-artwork">
          <img src="/covers/cover-03.webp" alt="出行购中老年人专属出行购物 APP 项目封面" />
          <button type="button" className="cover-details-hotspot" onClick={openDetails} aria-label="查看项目详情" />
        </div>
      </section>

      <footer className="cover-footer">
        <span>出行购｜适老化出行购物 APP</span>
        <button type="button" onClick={openDetails}>SCROLL TO EXPLORE</button>
      </footer>
    </main>
  );
}

export default App;
