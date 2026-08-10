import { useEffect, useState } from "react";

const videoUrl = "https://www.bilibili.com/video/BV138u56HEq9/";
const detailPages = Array.from(
  { length: 5 },
  (_, index) => `/details/page-${String(index + 49).padStart(2, "0")}.webp`,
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
          <button type="button" className="brand" onClick={backToCover}>中秋 <span>MID-AUTUMN</span></button>
          <p>话说中国节——“中秋”</p>
          <button type="button" className="back-button" onClick={backToCover}>返回封面 <span>↗</span></button>
        </header>

        <section className="video-section" aria-label="中秋项目视频入口">
          <p className="eyebrow">PROJECT FILM / BILIBILI</p>
          <div className="video-artwork">
            <img src="/covers/cover-05-midautumn-video.jpg" alt="话说中国节中秋视频封面，包含观看视频按钮" />
            <a className="video-hotspot" href={videoUrl} target="_blank" rel="noreferrer" aria-label="观看中秋项目视频" />
          </div>
        </section>

        <section className="documentation" aria-label="中秋项目介绍">
          <p className="eyebrow">PROJECT DOCUMENTATION / 49—53</p>
          {detailPages.map((page, index) => (
            <figure className="project-page" key={page}>
              <img src={page} alt={`中秋项目介绍第 ${index + 49} 页`} />
            </figure>
          ))}
        </section>

        <footer className="details-footer">
          <span>FESTIVE CHINA · MID-AUTUMN / 2026</span>
          <button type="button" onClick={backToCover}>返回作品封面 ↑</button>
        </footer>
      </main>
    );
  }

  return (
    <main className="cover-page">
      <header className="cover-header">
        <span>SUMENGJIAO / 2026</span>
        <span>FESTIVE CHINA · MID-AUTUMN</span>
      </header>

      <section className="cover-stage" aria-label="中秋项目封面">
        <div className="cover-artwork">
          <img src="/covers/cover-05.webp" alt="话说中国节中秋项目封面" />
          <button type="button" className="cover-details-hotspot" onClick={openDetails} aria-label="查看项目详情" />
        </div>
      </section>

      <footer className="cover-footer">
        <span>话说中国节——“中秋”</span>
        <button type="button" onClick={openDetails}>SCROLL TO EXPLORE</button>
      </footer>
    </main>
  );
}

export default App;
