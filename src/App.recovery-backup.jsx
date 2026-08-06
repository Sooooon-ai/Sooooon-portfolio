import { useEffect, useRef, useState } from "react";
import "./yongsu-carousel.css";

const makePages = (id, count) =>
  Array.from({ length: count }, (_, index) =>
    "/details/" + id + "/page-" + String(index + 1).padStart(2, "0") + ".webp"
  );

const yongsuPages = [
  "/details/project-04-yongsu/page-cover.png",
  ...Array.from(
    { length: 10 },
    (_, index) => "/details/project-04-yongsu/page-" + String(index + 1).padStart(2, "0") + ".png",
  ),
];

const travelPurchasePages = [
  "/details/project-03/page-cover.png",
  ...makePages("project-03", 15).slice(1),
];

const honeysucklePages = [
  "/details/project-01/page-cover.png",
  ...makePages("project-01", 9).slice(1),
];

const midAutumnPages = [
  "/details/project-05/page-cover.png",
  ...makePages("project-05", 5).slice(1),
];

const therapyPages = Array.from(
  { length: 9 },
  (_, index) => "/details/project-02-therapy-new/page-" + String(index + 1).padStart(2, "0") + ".png",
);

const projects = [
  {
    id: "project-03",
    number: "01",
    title: "鈥滃嚭琛岃喘鈥濋€傝€佸寲 APP",
    detailTitle: "鍑鸿璐綔涓€佸勾浜轰笓灞炲嚭琛岃喘鐗?APP",
    english: "TRAVEL PURCHASE",
    image: "/covers/cover-03.png",
    buttonTone: "wine",
    pages: travelPurchasePages,
  },
  {
    id: "project-04",
    number: "02",
    title: "鍜忕诞鈥斺€旀睙姘稿コ涔﹂楗板搧鐗?,
    detailTitle: "鍜忕诞锝滄睙姘稿コ涔﹂楗板搧鐗岃璁?,
    english: "YONGSU JEWELRY BRAND",
    image: "/covers/cover-04-yongsu.png",
    buttonTone: "white",
    video: "/video/yongsu-demo.mp4",
    videoLabel: "YONGSU JEWELRY BRAND / MOTION VIDEO",
    pages: yongsuPages,
  },
  {
    id: "project-01",
    number: "03",
    title: "蹇嶅啲鑺?IP 鍏ㄦ璁捐",
    detailTitle: "蹇嶅啲鑺憋綔骞抽倯閲戦摱鑺?IP 鍏ㄦ璁捐",
    english: "PINGYI HONEYSUCKLE IP CASE DESIGN",
    image: "/covers/cover-01.png",
    buttonTone: "red",
    pages: honeysucklePages,
  },
  {
    id: "project-02",
    number: "04",
    title: "涓尰鍏烩€斺€斾腑鍖荤粡缁滅悊鐤椾华浜у搧璁捐",
    detailTitle: "涓尰鍏烩€斺€斾腑鍖荤粡缁滅悊鐤椾华浜у搧璁捐",
    english: "TRADITIONAL CHINESE MEDICINE MERIDIAN THERAPY INSTRUMENT",
    image: "/covers/cover-02-therapy.png",
    buttonTone: "orange",
    detailDescription: "浠庤璁¤儗鏅笌鐢ㄦ埛璋冪爺鍑哄彂锛屽憟鐜伴€犲瀷鎺ㄦ紨銆佷汉鏈哄垎鏋愩€佸姛鑳界郴缁熴€佺晫闈㈣璁″強鏈€缁堜娇鐢ㄥ満鏅€?,
    pages: therapyPages,
  },
  {
    id: "project-05",
    number: "05",
    title: "璇濊涓浗鑺傗€斺€斾腑绉?,
    detailTitle: "璇濊涓浗鑺傗€斺€斺€滀腑绉嬧€?,
    english: "FESTIVE CHINA 路 MID-AUTUMN",
    image: "/covers/cover-05.png",
    buttonTone: "white",
    video: "/video/mid-autumn.mp4",
    pages: midAutumnPages,
  },
];
const lampShowcasePages = Array.from({ length: 5 }, (_, index) => ({
  id: "other-lamp-" + String(index + 1).padStart(2, "0"),
  type: "image",
  eyebrow: "OTHER PROJECT 01 路 SUSTAINABLE PRODUCT",
  title: "鈥滅敓鍛戒箣鎭€濊交閲忓寲姘涘洿鐏璁?,
  pageLabel: "鐏叿 " + String(index + 1).padStart(2, "0") + " / 05",
  image: "/other/showcase/lamp-" + String(index + 1).padStart(2, "0") + ".png",
}));

const robotShowcasePages = Array.from({ length: 8 }, (_, index) => ({
  id: "other-robot-" + String(index + 1).padStart(2, "0"),
  type: "image",
  eyebrow: "OTHER PROJECT 02 路 PRODUCT SYSTEM",
  title: "妯″潡鍖栫ぞ鍖烘櫤鑳芥湇鍔℃満鍣ㄤ汉",
  pageLabel: "鏈哄櫒浜?" + String(index + 1).padStart(2, "0") + " / 08",
  image: "/other/showcase/robot-" + String(index + 1).padStart(2, "0") + ".png",
}));

const otherProjects = [
  ...lampShowcasePages,
  ...robotShowcasePages,
  {
    id: "other-robot-video",
    type: "video",
    eyebrow: "OTHER PROJECT 02 路 MOTION DEMO",
    title: "鈥滄槦娌崇瓚姊︹€斺€斾汉绫绘帰绱㈡湀鐞冭鍒掆€濆姩鎬佹紨绀?,
    pageLabel: "婕旂ず瑙嗛",
    video: "/other/showcase/robot-demo.mp4",
  },
];

const resumeSections = [
  {
    title: "鏍″洯缁忓巻",
    items: [
      {
        date: "2025.09 鈥?鑷充粖",
        heading: "鍗庝笢鐞嗗伐澶у 路 鏈烘 路 宸ヤ笟璁捐宸ョ▼ 纭曞＋",
        points: [
          "鐮旂┒鏂瑰悜鑱氱劍浜у搧鍒涙柊銆佺敤鎴蜂綋楠屼笌鏁板瓧鍖栬璁°€?,
          "鎸佺画寮€灞?AI 杈呭姪璁捐銆佷氦浜掑師鍨嬪拰瀹炴椂涓夌淮鍦烘櫙瀹炶返銆?,
        ],
      },
      {
        date: "2021.09 鈥?2025.06",
        heading: "鍥涘窛甯堣寖澶у 路 浜у搧璁捐 鏈",
        points: [
          "GPA 3.67 / 4.00锛屼笓涓氭帓鍚?4 / 118銆?,
          "鑻辫鍥涚骇锛屾櫘閫氳瘽浜岀骇鐢茬瓑銆?,
          "鏇句换鏍＄骇瀛︾敓浼氱邯寰嬫鏌ラ儴鍓儴闀裤€佽瀺濯掍綋缃戠粶涓績骞抽潰璁捐閮ㄩ儴闀裤€?,
        ],
      },
    ],
  },
  {
    title: "璁捐缁忓巻",
    items: [
      {
        date: "2024.09 鈥?2025.09",
        heading: "鎴愰兘鐢蹭箼涓欐櫙瑙傝璁℃湁闄愬叕鍙?路 浜у搧璁捐甯?,
        points: [
          "璐熻矗鍓嶆湡璋冪爺銆侀渶姹傚垎鏋愩€佽璁″畾浣嶄笌鏂规绛栧垝銆?,
          "鍙備笌浜у搧鍔熻兘瑙勫垝銆佹柟妗堣璁″拰浼樺寲杩唬锛屽崗鍚屾帹杩涢」鐩疄鏂姐€?,
          "鏁寸悊鍒涙柊椤圭洰鎴愭灉涓庢眹鎶ユ潗鏂欙紝瀹屾垚璁捐鏂囦欢鍙婇」鐩氦浠樸€?,
        ],
      },
      {
        date: "2026.01 鈥?2026.04",
        heading: "涓婃捣鏃ュ寳鑷虫暀鑲茬鎶€鏈夐檺鍏徃 路 璁捐椤圭洰鍔╃悊",
        points: [
          "璺熻釜椤圭洰杩涘害骞跺崗璋冩柟妗堬紝鎺ㄨ繘璋冪爺鍒嗘瀽銆佹蹇靛紑鍙戜笌闃舵鎴愭灉浜や粯銆?,
          "鍙備笌鍒涙柊绔炶禌鍜岄」鐩敵鎶ワ紝璐熻矗閫昏緫姊崇悊銆佸垱鏂扮偣鎻愮偧涓庢潗鏂欎紭鍖栥€?,
        ],
      },
    ],
  },
  {
    title: "绉戠爺涓庡疄璺电粡鍘?,
    items: [
      {
        date: "2024",
        heading: "涓撳埄涓庤鏂?,
        points: [
          "鍙戞槑涓撳埄銆婂熀浜庤櫄鎷熺幇瀹炴妧鏈殑澶氫汉寮傚湴杩囪妭鏈嶅姟绯荤粺銆嬫巿鏉冿紝绗竴鍙戞槑浜恒€?,
          "瀹炵敤鏂板瀷涓撳埄銆婁竴绉嶅┐骞煎効鎵嬫帹杞︺€嬫巿鏉冦€?,
          "銆婂熀浜庤崋妤氭枃鍖栧嚖楦熺汗鏍风殑棣栭グ璁捐搴旂敤銆嬫敹褰曚簬銆婂姩鐢诲ぇ鐜嬨€?024 骞寸 2 鏈熴€?,
        ],
      },
    ],
  },
  {
    title: "鑽ｈ獕璇佷功",
    items: [
      {
        date: "2023 鈥?2024",
        heading: "鑾峰绔炶禌",
        points: [
          "鍏冨鏉峰厓瀹囧畽鏁板瓧鍐呭鍒涗綔澶ц禌鍏ㄥ浗浜岀瓑濂栥€?,
          "绗崄浜斿眾钃濇ˉ鏉叏鍥借蒋浠跺拰淇℃伅鎶€鏈笓涓氫汉鎵嶅ぇ璧涗笓椤硅禌閬撳叏鍥戒簩绛夊銆?,
          "涓浗濂藉垱鎰忔毃鍏ㄥ浗鏁板瓧鑹烘湳璁捐澶ц禌鐪佽禌涓€绛夊銆?,
          "涓浗澶у鐢熻绠楁満璁捐澶ц禌鍏ㄥ浗涓夌瓑濂栥€?,
        ],
      },
    ],
  },
];

const strengths = [
  {
    index: "A1",
    icon: "ai",
    title: "AI 涓庢暟瀛楀寲璁捐",
    text: "浣跨敤 ChatGPT銆丟emini 绛?AI 宸ュ叿杈呭姪淇℃伅鏁寸悊銆佹蹇垫帰绱€佸唴瀹圭敓鎴愪笌浜у搧鐮旂┒锛岃鍒涙剰楠岃瘉鏇村揩鍙戠敓銆?,
    tools: "ChatGPT / Gemini / AI Workflow",
  },
  {
    index: "A2",
    icon: "research",
    title: "鐢ㄦ埛娲炲療涓庝綋楠岀瓥鐣?,
    text: "浠庤璋堛€侀棶鍗枫€佺珵鍝佸垎鏋愬埌鐢ㄦ埛鐢诲儚涓庢梾绋嬪浘锛屾妸澶嶆潅闂杞寲涓烘槑纭殑璁捐鏈轰細銆?,
    tools: "Research / Journey Map / Strategy",
  },
  {
    index: "A3",
    icon: "brand",
    title: "鍝佺墝涓庝氦浜掕〃杈?,
    text: "杩炴帴浜у搧閫昏緫銆佽瑙夎瑷€涓庝氦浜掑弽棣堬紝鏋勫缓浠庡搧鐗岃瘑鍒埌鏁板瓧瑙︾偣鐨勪竴鑷翠綋楠屻€?,
    tools: "Figma / Photoshop / Prototyping",
  },
  {
    index: "A4",
    icon: "spatial",
    title: "涓夌淮涓庡満鏅彊浜?,
    text: "閫氳繃浜у搧寤烘ā銆佽鑹插閫犱笌瀹炴椂鍦烘櫙锛屽缓绔嬫湁鎯呯华銆佹湁绌洪棿鎰熴€佸彲琚浣忕殑璁捐琛ㄨ揪銆?,
    tools: "UE5 / Rhino / Maya / ZBrush",
  },
];

const software = [
  {
    code: "Ps",
    name: "Adobe Photoshop",
    type: "瑙嗚璁捐",
    description: "鐢ㄤ簬鍥惧儚绮句慨銆佸満鏅悎鎴愩€佷富瑙嗚鍜岄」鐩皝闈㈣璁°€?,
    projects: "蹇嶅啲鑺便€佸嚭琛岃喘銆佸拸绲€佷腑绉?,
    color: "#246bce",
  },
  {
    code: "Ai",
    name: "Adobe Illustrator",
    type: "鍝佺墝涓庣煝閲?,
    description: "鐢ㄤ簬 IP 瑙掕壊銆佸搧鐗屾爣蹇椼€佸浘褰㈢郴缁熷拰鍖呰寤跺睍銆?,
    projects: "蹇嶅啲鑺便€佸拸绲?,
    color: "#f39b22",
  },
  {
    code: "Fi",
    name: "Figma",
    type: "浜や簰鍘熷瀷",
    description: "鐢ㄤ簬淇℃伅鏋舵瀯銆佺晫闈㈣璁°€佺粍浠剁郴缁熶笌浜や簰鍘熷瀷楠岃瘉銆?,
    projects: "鍑鸿璐€佷釜浜轰綔鍝侀泦缃戠珯",
    color: "#9a4df0",
  },
  {
    code: "Rh",
    name: "Rhino",
    type: "浜у搧寤烘ā",
    description: "鐢ㄤ簬浜у搧缁撴瀯鎺ㄦ暡銆佷笁缁村缓妯″拰閫犲瀷鏂规楠岃瘉銆?,
    projects: "绀惧尯鏈哄櫒浜恒€佸拸绲€佷腑绉?,
    color: "#222222",
  },
  {
    code: "My",
    name: "Maya",
    type: "瑙掕壊涓庡姩鐢?,
    description: "鐢ㄤ簬瑙掕壊寤烘ā銆侀楠煎姩鐢诲拰鏁板瓧鍦烘櫙璧勪骇鍒朵綔銆?,
    projects: "蹇嶅啲鑺便€佷腑绉?,
    color: "#3ca6a8",
  },
  {
    code: "UE",
    name: "Unreal Engine 5",
    type: "瀹炴椂浜や簰",
    description: "鐢ㄤ簬瀹炴椂鍦烘櫙鎼缓銆侀暅澶村彊浜嬨€佺伅鍏夊拰浜や簰瑙嗛鍒朵綔銆?,
    projects: "璇濊涓浗鑺傗€斺€斾腑绉?,
    color: "#202c45",
  },
  {
    code: "ZB",
    name: "ZBrush",
    type: "鏁板瓧闆曞埢",
    description: "鐢ㄤ簬瑙掕壊缁嗚妭闆曞埢銆侀€犲瀷娣卞寲涓庨珮绮惧害妯″瀷琛ㄧ幇銆?,
    projects: "蹇嶅啲鑺便€佷腑绉?,
    color: "#d34b42",
  },
  {
    code: "GPT",
    name: "ChatGPT",
    type: "AI 宸ヤ綔娴?,
    description: "鐢ㄤ簬鐮旂┒璧勬枡鏁寸悊銆佺瓥鐣ユ帹婕斻€佹枃妗堢粨鏋勫拰姒傚康鍙戞暎銆?,
    projects: "浜у搧鐮旂┒銆佸搧鐗岀瓥鐣ャ€佺綉绔欐惌寤?,
    color: "#168f78",
  },
  {
    code: "Gm",
    name: "Gemini",
    type: "AI 鐮旂┒",
    description: "鐢ㄤ簬澶氭ā鎬佽祫鏂欏垎鏋愩€佺珵鍝佸綊绾冲拰璁捐鏂瑰悜鎺㈢储銆?,
    projects: "鐢ㄦ埛鐮旂┒銆佹蹇佃璁?,
    color: "#5978db",
  },
];

function Arrow() {
  return <span aria-hidden="true">鈫?/span>;
}

function AnimatedText({ text, start = 0 }) {
  return (
    <>
      {Array.from(text).map((character, index) => (
        <span
          className="footer__char"
          style={{ "--char-index": start + index }}
          key={character + index}
        >
          {character === " " ? "\u00A0" : character}
        </span>
      ))}
    </>
  );
}

function YongsuHorizontalPages({ project, eyebrow = "YONGSU JEWELRY BRAND / PROJECT PAGES" }) {
  const trackRef = useRef(null);
  const animationRef = useRef(null);
  const previousFrameRef = useRef(null);
  const pausedRef = useRef(false);
  const lastUiUpdateRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const stopAuto = () => {
    if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
    animationRef.current = null;
    previousFrameRef.current = null;
  };

  const syncProgress = (force = false) => {
    const track = trackRef.current;
    if (!track) return;
    const maximum = Math.max(0, track.scrollWidth - track.clientWidth);
    const nextProgress = maximum > 0 ? Math.max(0, Math.min(100, (track.scrollLeft / maximum) * 100)) : 0;
    const now = performance.now();
    if (!force && now - lastUiUpdateRef.current < 90) return;
    lastUiUpdateRef.current = now;
    setProgress(nextProgress);
    setActiveIndex(Math.min(project.pages.length - 1, Math.round((nextProgress / 100) * (project.pages.length - 1))));
  };

  const startAuto = () => {
    if (pausedRef.current || animationRef.current !== null) return;
    const tick = (timestamp) => {
      const track = trackRef.current;
      if (!track || pausedRef.current) {
        animationRef.current = null;
        previousFrameRef.current = null;
        return;
      }
      const previous = previousFrameRef.current ?? timestamp;
      const elapsed = Math.min(timestamp - previous, 34);
      previousFrameRef.current = timestamp;
      const maximum = Math.max(0, track.scrollWidth - track.clientWidth);
      if (maximum > 0) {
        const nextLeft = track.scrollLeft + elapsed * 0.12;
        track.scrollLeft = nextLeft >= maximum ? 0 : nextLeft;
        syncProgress();
      }
      animationRef.current = requestAnimationFrame(tick);
    };
    animationRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const refresh = () => {
      syncProgress(true);
      startAuto();
    };
    const imageNodes = Array.from(track.querySelectorAll("img"));
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(refresh);
    observer?.observe(track);
    imageNodes.forEach((image) => image.addEventListener("load", refresh));
    track.addEventListener("scroll", syncProgress, { passive: true });
    window.addEventListener("resize", refresh);
    const timer = window.setTimeout(refresh, 80);
    refresh();
    return () => {
      window.clearTimeout(timer);
      stopAuto();
      observer?.disconnect();
      imageNodes.forEach((image) => image.removeEventListener("load", refresh));
      track.removeEventListener("scroll", syncProgress);
      window.removeEventListener("resize", refresh);
    };
  }, [project.pages.length]);

  const pauseAuto = () => {
    pausedRef.current = true;
    stopAuto();
    syncProgress(true);
  };

  const resumeAuto = () => {
    pausedRef.current = false;
    syncProgress(true);
    startAuto();
  };

  const changeProgress = (event) => {
    const track = trackRef.current;
    if (!track) return;
    const next = Number(event.target.value);
    const maximum = Math.max(0, track.scrollWidth - track.clientWidth);
    track.scrollLeft = (next / 100) * maximum;
    lastUiUpdateRef.current = performance.now();
    setProgress(next);
    setActiveIndex(Math.min(project.pages.length - 1, Math.round((next / 100) * (project.pages.length - 1))));
  };

  return (
    <section className="yongsu-pages" aria-label="Yongsu portfolio pages">
      <header className="yongsu-pages__header">
        <span>{eyebrow}</span>
        <strong>{String(activeIndex + 1).padStart(2, "0")} / {String(project.pages.length).padStart(2, "0")}</strong>
      </header>
      <div
        className="yongsu-pages__track"
        ref={trackRef}
        style={{ scrollSnapType: "none", scrollBehavior: "auto" }}
        onPointerEnter={pauseAuto}
        onPointerLeave={resumeAuto}
      >
        {project.pages.map((page, index) => (
          <figure className="yongsu-pages__card" key={page} onPointerEnter={pauseAuto} onPointerLeave={resumeAuto}>
            <img src={page} alt={project.title + " page " + (index + 1)} loading={index < 2 ? "eager" : "lazy"} />
            <figcaption>{String(index + 1).padStart(2, "0")} / {String(project.pages.length).padStart(2, "0")}</figcaption>
          </figure>
        ))}
      </div>
      <div className="yongsu-pages__scrubber">
        <input
          type="range"
          min="0"
          max="100"
          step="0.1"
          value={progress}
          onChange={changeProgress}
          onPointerDown={pauseAuto}
          onPointerUp={resumeAuto}
          onPointerCancel={resumeAuto}
          aria-label="Adjust Yongsu project page progress"
        />
        <span>HOVER TO PAUSE 路 DRAG TO BROWSE</span>
      </div>
    </section>
  );
}

function ProjectVideo({ project }) {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);

  const toggleSound = () => {
    const video = videoRef.current;
    const nextMuted = !muted;
    if (video) {
      video.muted = nextMuted;
      if (!nextMuted) video.play().catch(() => {});
    }
    setMuted(nextMuted);
  };

  return (
    <section className="project-detail__video">
      <div className="project-detail__label">{project.videoLabel || "INTERACTIVE VIDEO / UE5"}</div>
      <div style={{ position: "relative" }}>
        <video
          ref={videoRef}
          controls
          autoPlay
          muted={muted}
          loop
          playsInline
          preload="metadata"
          poster={project.image}
        >
          <source src={project.video} type="video/mp4" />
        </video>
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={!muted}
          aria-label={muted ? "寮€鍚棰戝０闊? : "鍏抽棴瑙嗛澹伴煶"}
          style={{
            position: "absolute",
            right: "16px",
            bottom: "58px",
            zIndex: 2,
            padding: "10px 14px",
            color: "#ffffff",
            background: "rgba(0, 0, 0, 0.74)",
            border: "1px solid rgba(255, 255, 255, 0.62)",
            borderRadius: "999px",
            fontSize: "12px",
            fontWeight: 800,
            cursor: "pointer",
          }}
        >
          {muted ? "寮€鍚０闊? : "鍏抽棴澹伴煶"}
        </button>
      </div>
    </section>
  );
}

function ProjectDetail({ project, onClose }) {
  return (
    <div className="project-detail" role="dialog" aria-modal="true" aria-label={(project.detailTitle || project.title) + "椤圭洰璇︽儏"}>
      <header className="project-detail__bar">
        <div>
          <span>PROJECT {project.number}</span>
          <strong>{project.detailTitle || project.title}</strong>
        </div>
        <button type="button" onClick={onClose} autoFocus aria-label="鍏抽棴椤圭洰璇︽儏">
          鍏抽棴 <span aria-hidden="true">脳</span>
        </button>
      </header>

      <main className="project-detail__content">
        <section className="project-detail__intro">
          <span>{project.english}</span>
          <h2>{project.detailTitle || project.title}</h2>
          <p>{project.detailDescription || "浠ヤ笅鍐呭鏁寸悊鑷釜浜轰綔鍝侀泦 PDF锛屽彲鍚戜笅婊氬姩鏌ョ湅瀹屾暣椤圭洰杩囩▼銆?}</p>
        </section>

        {project.video && <ProjectVideo project={project} />}

        <section className="project-detail__pages" aria-label="Portfolio pages">
          {project.pages.map((page, index) => (
            <figure key={page}>
              <img
                src={page}
                alt={project.title + " page " + (index + 1)}
                loading={index < 2 ? "eager" : "lazy"}
              />
              <figcaption>{String(index + 1).padStart(2, "0")} / {String(project.pages.length).padStart(2, "0")}</figcaption>
            </figure>
          ))}
        </section>
      </main>
    </div>
  );
}

function App() {
  const heroRef = useRef(null);
  const audioRef = useRef(null);
  const softwareTrackRef = useRef(null);
  const softwareAnimationRef = useRef(null);
  const softwareDirectionRef = useRef(1);
  const softwarePreviousFrameRef = useRef(null);
  const otherSectionRef = useRef(null);
  const otherTrackRef = useRef(null);
  const otherAnimationRef = useRef(null);
  const otherPreviousFrameRef = useRef(null);
  const otherSectionVisibleRef = useRef(false);
  const otherReachedEndRef = useRef(false);
  const showcaseVideoRef = useRef(null);
  const showcaseVideoManualPausedRef = useRef(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [musicMuted, setMusicMuted] = useState(() => {
    try {
      return window.localStorage.getItem("portfolio-bgm-muted") === "true";
    } catch {
      return false;
    }
  });
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [otherProgress, setOtherProgress] = useState(0);
  const [otherActiveIndex, setOtherActiveIndex] = useState(0);
  const [showcaseMuted, setShowcaseMuted] = useState(true);
  const [showcasePlaying, setShowcasePlaying] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      setScrolled(window.scrollY > 30);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!activeProject) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;
    audio.muted = musicMuted;

    const playMusic = () => {
      audio.play()
        .then(() => setMusicPlaying(true))
        .catch(() => setMusicPlaying(false));
    };

    playMusic();
    window.addEventListener("pointerdown", playMusic, { once: true });
    window.addEventListener("keydown", playMusic, { once: true });

    return () => {
      window.removeEventListener("pointerdown", playMusic);
      window.removeEventListener("keydown", playMusic);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = musicMuted;
    try {
      window.localStorage.setItem("portfolio-bgm-muted", String(musicMuted));
    } catch {
      // Playback still works when browser storage is unavailable.
    }
    if (!musicMuted) {
      audio.play()
        .then(() => setMusicPlaying(true))
        .catch(() => setMusicPlaying(false));
    }
  }, [musicMuted]);

  const toggleMusic = () => {
    const nextMuted = !musicMuted;
    setMusicMuted(nextMuted);
    if (!nextMuted) {
      audioRef.current?.play()
        .then(() => setMusicPlaying(true))
        .catch(() => setMusicPlaying(false));
    }
  };
  const moveHeroLight = (event) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect || !heroRef.current) return;
    heroRef.current.style.setProperty("--mx", event.clientX - rect.left + "px");
    heroRef.current.style.setProperty("--my", event.clientY - rect.top + "px");
  };

  const openProject = (project) => {
    setActiveProject(project);
  };

  const moveSoftware = (direction) => {
    const track = softwareTrackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * Math.min(560, track.clientWidth * 0.78),
      behavior: "smooth",
    });
  };

  const stopSoftwareAuto = () => {
    if (softwareAnimationRef.current) {
      cancelAnimationFrame(softwareAnimationRef.current);
      softwareAnimationRef.current = null;
    }
    softwarePreviousFrameRef.current = null;
  };

  const startSoftwareAuto = () => {
    stopSoftwareAuto();
    const tick = (timestamp) => {
      const track = softwareTrackRef.current;
      if (!track) return;
      const previous = softwarePreviousFrameRef.current ?? timestamp;
      const elapsed = Math.min(timestamp - previous, 32);
      softwarePreviousFrameRef.current = timestamp;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);

      if (track.scrollLeft >= maxScroll - 1) softwareDirectionRef.current = -1;
      if (track.scrollLeft <= 1) softwareDirectionRef.current = 1;

      track.scrollLeft = Math.max(
        0,
        Math.min(maxScroll, track.scrollLeft + softwareDirectionRef.current * elapsed * 0.075),
      );
      softwareAnimationRef.current = requestAnimationFrame(tick);
    };
    softwareAnimationRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => stopSoftwareAuto(), []);

  const stopOtherAuto = () => {
    if (otherAnimationRef.current) {
      cancelAnimationFrame(otherAnimationRef.current);
      otherAnimationRef.current = null;
    }
    otherPreviousFrameRef.current = null;
  };

  const startOtherAuto = () => {
    const track = otherTrackRef.current;
    if (!track || !otherSectionVisibleRef.current || otherAnimationRef.current) return;

    const tick = (timestamp) => {
      const activeTrack = otherTrackRef.current;
      if (!activeTrack || !otherSectionVisibleRef.current) {
        stopOtherAuto();
        return;
      }

      const previous = otherPreviousFrameRef.current ?? timestamp;
      const elapsed = Math.min(timestamp - previous, 32);
      otherPreviousFrameRef.current = timestamp;
      const maxScroll = Math.max(0, activeTrack.scrollWidth - activeTrack.clientWidth);

      if (maxScroll <= 0 || activeTrack.scrollLeft >= maxScroll - 1) {
        activeTrack.scrollLeft = maxScroll;
        stopOtherAuto();
        return;
      }

      activeTrack.scrollLeft = Math.min(maxScroll, activeTrack.scrollLeft + elapsed * 0.18);
      otherAnimationRef.current = requestAnimationFrame(tick);
    };

    otherAnimationRef.current = requestAnimationFrame(tick);
  };

  const handleOtherProgressChange = (event) => {
    const track = otherTrackRef.current;
    if (!track) return;
    const nextProgress = Number(event.target.value);
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    setOtherProgress(nextProgress);
    track.scrollLeft = (nextProgress / 100) * maxScroll;
  };

  const toggleShowcaseSound = () => {
    const nextMuted = !showcaseMuted;
    setShowcaseMuted(nextMuted);
    if (showcaseVideoRef.current) showcaseVideoRef.current.muted = nextMuted;
  };

  const toggleShowcasePlayback = () => {
    const video = showcaseVideoRef.current;
    if (!video) return;
    if (video.paused) {
      showcaseVideoManualPausedRef.current = false;
      video.play()
        .then(() => setShowcasePlaying(true))
        .catch(() => setShowcasePlaying(false));
    } else {
      showcaseVideoManualPausedRef.current = true;
      video.pause();
      setShowcasePlaying(false);
    }
  };

  useEffect(() => {
    const track = otherTrackRef.current;
    const video = showcaseVideoRef.current;
    if (!track || !video) return undefined;

    const syncProgress = () => {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const progress = maxScroll > 0 ? (track.scrollLeft / maxScroll) * 100 : 0;
      const clampedProgress = Math.max(0, Math.min(100, progress));
      const nextIndex = Math.min(
        otherProjects.length - 1,
        Math.round((clampedProgress / 100) * (otherProjects.length - 1)),
      );
      const atEnd = maxScroll > 0 && track.scrollLeft >= maxScroll - 2;

      setOtherProgress(clampedProgress);
      setOtherActiveIndex(nextIndex);

      if (atEnd && !otherReachedEndRef.current) {
        showcaseVideoManualPausedRef.current = false;
        video.muted = true;
        setShowcaseMuted(true);
      }

      if (atEnd && otherSectionVisibleRef.current && !showcaseVideoManualPausedRef.current) {
        video.play()
          .then(() => setShowcasePlaying(true))
          .catch(() => setShowcasePlaying(false));
      } else if (!atEnd) {
        video.pause();
        video.currentTime = 0;
        showcaseVideoManualPausedRef.current = false;
        setShowcasePlaying(false);
      }

      otherReachedEndRef.current = atEnd;
    };

    syncProgress();
    track.addEventListener("scroll", syncProgress, { passive: true });
    window.addEventListener("resize", syncProgress);
    return () => {
      track.removeEventListener("scroll", syncProgress);
      window.removeEventListener("resize", syncProgress);
    };
  }, []);

  useEffect(() => {
    const section = otherSectionRef.current;
    const video = showcaseVideoRef.current;
    if (!section || !video) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        otherSectionVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          if (otherReachedEndRef.current && !showcaseVideoManualPausedRef.current) {
            video.play()
              .then(() => setShowcasePlaying(true))
              .catch(() => setShowcasePlaying(false));
          } else {
            startOtherAuto();
          }
        } else {
          stopOtherAuto();
          video.pause();
          setShowcasePlaying(false);
        }
      },
      { threshold: 0.16 },
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      stopOtherAuto();
    };
  }, []);

  return (
    <>
      <audio ref={audioRef} autoPlay loop preload="auto" aria-hidden="true">
        <source src="/audio/pretty-much.mp3" type="audio/mpeg" />
      </audio>
      <div className="progress" style={{ width: scrollProgress + "%" }} />
      <header className={"nav" + (scrolled ? " nav--solid" : "")}>
        <div className="nav__start">
          <a className="brand" href="#top" aria-label="杩斿洖棣栭〉">
            SMJ<span>鈼?/span>
          </a>
          <button
            className={"sound-toggle" + (musicMuted ? " is-muted" : "")}
            type="button"
            onClick={toggleMusic}
            aria-pressed={musicMuted}
            aria-label={musicMuted ? "寮€鍚儗鏅煶涔? : "鍏抽棴鑳屾櫙闊充箰"}
            title={musicMuted ? "寮€鍚儗鏅煶涔? : "鍏抽棴鑳屾櫙闊充箰"}
            data-playing={musicPlaying ? "true" : "false"}
          >
            <span className="sound-toggle__icon" aria-hidden="true"><i /><i /><i /></span>
            <span>{musicMuted ? "BGM OFF" : "BGM ON"}</span>
          </button>
        </div>
        <nav className="nav__links" aria-label="涓诲鑸?>
          <a href="#about">鍏充簬鎴?/a>
          <a href="#projects">椤圭洰</a>
          <a href="#strengths">鑳藉姏</a>
        </nav>
        <a className="contact-pill" href="mailto:smj1824484511@163.com">
          鑱旂郴鎴?<Arrow />
        </a>
      </header>

      <main>
        <section
          className="hero"
          id="top"
          ref={heroRef}
          onMouseMove={moveHeroLight}
        >
          <video
            className="hero__video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/details/project-05/page-01.webp"
            aria-label="涓鏁板瓧鍦烘櫙浣滃搧鐗囨"
          >
            <source src="/video/portfolio-intro.mp4" type="video/mp4" />
          </video>
          <div className="hero__veil" />
          <div className="hero__light" />
          <div className="hero__content shell">
            <div className="hero__eyebrow">SUMENGJIAO / DESIGN PORTFOLIO 2026</div>
            <div className="hero__meta" aria-label="璁捐鏂瑰悜">
              <span>浜у搧鍒涙柊</span>
              <span>鍝佺墝璁捐</span>
              <span>鐢ㄦ埛浣撻獙</span>
              <span>浜や簰璁捐</span>
            </div>
          </div>
          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <i />
          </a>
        </section>

        <section className="about section" id="about">
          <div className="shell">
            <div className="section-kicker reveal">
              <span>01</span>
              <span>ABOUT / EXPERIENCE</span>
            </div>

            <div className="resume-layout">
              <aside className="profile-card reveal">
                <div className="portrait-wrap">
                  <img src="/images/portrait-id.jpg" alt="鑻忓瓱濮ｈ瘉浠剁収" />
                  <span className="portrait-label">BASED IN SHANGHAI</span>
                </div>
                <div className="profile-card__identity">
                  <h2><strong>鑻忓瓱濮?/strong><span>Sumengjiao</span></h2>
                  <p>浜у搧鍒涙柊 路 鍝佺墝璁捐 路 鐢ㄦ埛浣撻獙</p>
                </div>
                <dl className="profile-card__details">
                  <div><dt>瀛︽牎</dt><dd>鍗庝笢鐞嗗伐澶у</dd></div>
                  <div><dt>涓撲笟</dt><dd>宸ヤ笟璁捐宸ョ▼鏂瑰悜</dd></div>
                  <div><dt>E-mail</dt><dd><a href="mailto:smj1824484511@163.com">smj1824484511@163.com</a></dd></div>
                  <div><dt>Tel</dt><dd><a href="tel:+8615098475128">+86 150 9847 5128</a></dd></div>
                  <div><dt>WeChat</dt><dd>shuiguowushi1228</dd></div>
                </dl>
              </aside>

              <div className="resume-panel reveal">
                {resumeSections.map((section) => (
                  <section className="resume-block" key={section.title}>
                    <h2>{section.title}</h2>
                    <div className="resume-block__list">
                      {section.items.map((item) => (
                        <article className="resume-entry" key={item.date + item.heading}>
                          <time>{item.date}</time>
                          <div>
                            <h3>{item.heading}</h3>
                            <ul>
                              {item.points.map((point) => <li key={point}>{point}</li>)}
                            </ul>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>

            <section className="strengths section" id="strengths">
            <div className="strengths__header reveal">
              <div className="section-kicker">
                <span>02</span>
                <span>DESIGN STRENGTHS</span>
              </div>
              <div className="strengths__headline">
                <h2>浠庢礊瀵熷埌琛ㄨ揪锛?br />涔熶粠鎯虫硶璧板悜钀藉湴銆?/h2>
                <p>FROM INSIGHT TO EXPRESSION, FROM IDEAS TO REAL IMPACT.</p>
              </div>
              <p className="strengths__summary">鐮旂┒銆佺瓥鐣ャ€佽瑙夈€佷氦浜掍笌鏁板瓧鎶€鏈紝鏄垜瑙ｅ喅璁捐闂鐨勪簲绉嶈瑷€銆?/p>
            </div>

            <div className="strength-grid">
              {strengths.map((strength) => (
                <article className="strength-card reveal" key={strength.index}>
                  <span className="strength-card__index">{strength.index}</span>
                  <div
                    className={"strength-card__icon strength-card__icon--" + strength.icon}
                    aria-hidden="true"
                  >
                    {strength.icon === "ai" && <span>AI</span>}
                    {strength.icon === "brand" && <span />}
                  </div>
                  <h3>{strength.title}</h3>
                  <p>{strength.text}</p>
                  <div className="strength-card__tools">{strength.tools}</div>
                </article>
              ))}
            </div>

            <section
              className="software-showcase reveal"
              aria-label="杞欢鎶€鑳?
              onMouseEnter={startSoftwareAuto}
              onMouseLeave={stopSoftwareAuto}
            >
              <header className="software-showcase__header">
                <div>
                  <span>SOFTWARE & WORKFLOW</span>
                  <h3>杞欢濡備綍鍙備笌鎴戠殑璁捐杩囩▼</h3>
                </div>
                <div className="software-showcase__controls">
                  <button type="button" onClick={() => moveSoftware(-1)} aria-label="鍚戝乏娴忚杞欢">鈫?/button>
                  <button type="button" onClick={() => moveSoftware(1)} aria-label="鍚戝彸娴忚杞欢">鈫?/button>
                </div>
              </header>
              <div className="software-track" ref={softwareTrackRef}>
                {software.map((item) => (
                  <article className="software-card" key={item.name}>
                    <div className="software-card__top">
                      <span className="software-card__icon" style={{ background: item.color }}>{item.code}</span>
                      <span>{item.type}</span>
                    </div>
                    <h4>{item.name}</h4>
                    <p>{item.description}</p>
                    <div className="software-card__projects">
                      <span>椤圭洰搴旂敤</span>
                      <strong>{item.projects}</strong>
                    </div>
                  </article>
                ))}
              </div>
            </section>
            </section>
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="shell">
            <div className="projects__heading reveal">
              <div className="section-kicker section-kicker--light">
                <span>03</span>
                <span>SELECTED PROJECTS</span>
              </div>
              <h2>椤圭洰浠嬬粛</h2>
            </div>

            <div className="project-list project-list--covers">
              {projects.map((project) => (
                <article
                  className={"project-cover project-cover--" + project.id + " reveal"}
                  key={project.id}
                >
                  <div
  className="project-cover__canvas"
  role={project.id === "project-02" ? "button" : undefined}
  tabIndex={project.id === "project-02" ? 0 : undefined}
  onClick={project.id === "project-02" ? () => openProject(project) : undefined}
  onKeyDown={project.id === "project-02" ? (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(project);
    }
  } : undefined}
  aria-label={project.id === "project-02" ? "鏌ョ湅涓尰鍏烩€斺€斾腑鍖荤粡缁滅悊鐤椾华浜у搧璁捐璇︾粏鍐呭" : undefined}
  style={project.id === "project-02" ? { cursor: "pointer" } : undefined}
>
                    <img
                      className="project-cover__image"
                      src={project.image}
                      alt={project.title + "椤圭洰瀹屾暣灏侀潰"}
                      loading="lazy"
                    />

                    <button
                      className={"project-detail-button project-detail-button--" + project.buttonTone}
                      type="button"
                      onClick={(event) => { event.stopPropagation(); openProject(project); }}
                      aria-label={"鏌ョ湅" + project.title + "璇︾粏鍐呭"}
                    >
                      鏌ョ湅璇︽儏 <Arrow />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <section
              className="other-projects reveal"
              aria-label="鍏朵粬椤圭洰灞曠ず"
              ref={otherSectionRef}
            >
              <header className="other-projects__header">
                <div>
                  <span>MORE WORKS</span>
                  <h3>鍏朵粬浣滃搧灞曠ず</h3>
                </div>
                <div className="other-projects__counts" aria-label="椤圭洰椤垫暟">
                  <span><strong>05</strong> 杞婚噺鍖栫伅鍏?/span>
                  <span><strong>08</strong> 绀惧尯鏈哄櫒浜?/span>
                  <span><strong>01</strong> 婕旂ず瑙嗛</span>
                </div>
              </header>

              <div
                className="other-projects__track"
                ref={otherTrackRef}
                onPointerDown={stopOtherAuto}
                onPointerUp={startOtherAuto}
                onPointerCancel={startOtherAuto}
              >
                {otherProjects.map((item) => (
                  <article
                    className={"other-project-card other-project-card--" + item.type}
                    key={item.id}
                    data-showcase-id={item.id}
                  >
                    <div className="other-project-card__media">
                      {item.type === "video" ? (
                        <>
                          <video
                            ref={showcaseVideoRef}
                            muted={showcaseMuted}
                            loop
                            playsInline
                            preload="metadata"
                            onCanPlay={() => {
                              if (otherReachedEndRef.current && !showcaseVideoManualPausedRef.current) {
                                showcaseVideoRef.current?.play()
                                  .then(() => setShowcasePlaying(true))
                                  .catch(() => setShowcasePlaying(false));
                              }
                            }}
                            onPlay={() => setShowcasePlaying(true)}
                            onPause={() => setShowcasePlaying(false)}
                            aria-label={item.title + "瑙嗛"}
                          >
                            <source src={item.video} type="video/mp4" />
                          </video>
                          <div className="other-project-card__media-controls">
                            <button
                              type="button"
                              onClick={toggleShowcaseSound}
                              aria-pressed={!showcaseMuted}
                              aria-label={showcaseMuted ? "鎵撳紑绀惧尯鏈哄櫒浜鸿棰戝０闊? : "闈欓煶绀惧尯鏈哄櫒浜鸿棰?}
                            >
                              {showcaseMuted ? "闈欓煶 路 鐐瑰嚮寮€鍚０闊? : "鏈夊０ 路 鐐瑰嚮闈欓煶"}
                            </button>
                            <button
                              type="button"
                              onClick={toggleShowcasePlayback}
                              aria-label={showcasePlaying ? "鏆傚仠绀惧尯鏈哄櫒浜鸿棰? : "鎾斁绀惧尯鏈哄櫒浜鸿棰?}
                            >
                              {showcasePlaying ? "鏆傚仠" : "鎾斁"}
                            </button>
                          </div>
                        </>
                      ) : (
                        <img src={item.image} alt={item.title + " " + item.pageLabel} loading="lazy" />
                      )}
                    </div>

                    <div className="other-project-card__caption">
                      <div>
                        <span>{item.eyebrow}</span>
                        <h4>{item.title}</h4>
                      </div>
                      <strong>{item.pageLabel}</strong>
                    </div>
                  </article>
                ))}
              </div>

              <div className="other-projects__scrubber">
                <div className="other-projects__scrubber-copy">
                  <span>{String(otherActiveIndex + 1).padStart(2, "0")} / {String(otherProjects.length).padStart(2, "0")}</span>
                  <span>{otherProjects[otherActiveIndex]?.pageLabel}</span>
                </div>
                <input
                  className="other-projects__range"
                  type="range"
                  min="0"
                  max="100"
                  step="0.1"
                  value={otherProgress}
                  onChange={handleOtherProgressChange}
                  onPointerDown={stopOtherAuto}
                  onPointerUp={startOtherAuto}
                  onPointerCancel={startOtherAuto}
                  aria-label="璋冩暣鍏朵粬浣滃搧灞曠ず杩涘害"
                />
                <span className="other-projects__drag-hint">鎷栧姩鍦嗙偣娴忚 路 鑷姩鍚戝彸鎾斁</span>
              </div>
            </section>
          </div>
        </section>

      </main>

      <footer className="footer" id="contact">
        <div className="footer__shape footer__shape--one" />
        <div className="footer__shape footer__shape--two" />
        <div className="shell footer__inner reveal">
          <div className="section-kicker section-kicker--light">
            <span>04</span>
            <span>LET'S WORK TOGETHER</span>
          </div>
          <h2>
            <span className="footer__animated-line"><AnimatedText text="璁╁ソ鐨勬兂娉曪紝" /></span>
            <em className="footer__animated-line"><AnimatedText text="鎴愪负琚劅鐭ョ殑浣撻獙銆? start={6} /></em>
          </h2>
          <p className="footer__translation">TURN GOOD IDEAS INTO EXPERIENCES THAT CAN BE FELT.</p>
          <p className="footer__intro">
            濡傛灉浣犳鍦ㄥ鎵惧吋椤句骇鍝侀€昏緫銆佸搧鐗岃〃杈句笌浜や簰浣撻獙鐨勮璁¤€咃紝娆㈣繋涓庢垜鑱旂郴銆?          </p>
          <a className="footer__mail" href="mailto:smj1824484511@163.com">
            <span>鍙戦€佸悎浣滈偖浠?/span>
            <strong>smj1824484511@163.com</strong>
            <Arrow />
          </a>
          <div className="footer__bottom">
            <span>SU MENGJIAO 漏 2026</span>
            <span>PRODUCT 路 BRAND 路 EXPERIENCE</span>
            <a href="#top">BACK TO TOP 鈫?/a>
          </div>
        </div>
      </footer>

      {activeProject && (
        <ProjectDetail project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </>
  );
}

export default App;













