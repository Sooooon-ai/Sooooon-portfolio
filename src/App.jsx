import { useEffect, useRef, useState } from "react";

const makePages = (id, count) =>
  Array.from({ length: count }, (_, index) =>
    "/details/" + id + "/page-" + String(index + 1).padStart(2, "0") + ".webp"
  );

const portfolioPdfPages = (start, end) =>
  Array.from({ length: end - start + 1 }, (_, index) =>
    "/details/portfolio-compressed/page-" + String(start + index).padStart(2, "0") + ".webp"
  );

const travelPurchasePages = portfolioPdfPages(4, 18);
const honeysucklePages = portfolioPdfPages(40, 48);
const midAutumnPages = portfolioPdfPages(49, 53);
const therapyPages = portfolioPdfPages(19, 27);
const yongsuPages = portfolioPdfPages(28, 39);

const communityRobotProject = {
  id: "project-robot",
  number: "O2",
  title: "模块化社区智能服务机器人",
  detailTitle: "模块化社区智能服务机器人",
  english: "MODULAR COMMUNITY SERVICE ROBOT",
  image: "/covers/cover-02.webp",
  buttonTone: "orange",
  pages: makePages("project-02", 12),
};
const projects = [
  {
    id: "project-03",
    number: "01",
    title: "“出行购”适老化 APP",
    detailTitle: "出行购｜中老年人专属出行购物 APP",
    english: "TRAVEL PURCHASE",
    image: "/covers/cover-03.webp",
    buttonTone: "wine",
    pages: travelPurchasePages,
  },
  {
    id: "project-04",
    number: "02",
    title: "咏絮——江永女书首饰品牌",
    detailTitle: "咏絮｜江永女书首饰品牌设计",
    english: "YONGSU JEWELRY BRAND",
    image: "/covers/cover-04-yongsu.webp",
    buttonTone: "white",
    videoCover: "/covers/cover-04-yongsu-video.jpg",
    videoCoverHasButton: true,
    bilibiliUrl: "https://www.bilibili.com/video/BV138u56HErL/",
    pages: yongsuPages,
  },
  {
    id: "project-01",
    number: "03",
    title: "忍冬花 IP 全案设计",
    detailTitle: "忍冬花｜平邑金银花 IP 全案设计",
    english: "PINGYI HONEYSUCKLE IP CASE DESIGN",
    image: "/covers/cover-01.webp",
    buttonTone: "red",
    pages: honeysucklePages,
  },
  {
    id: "project-02",
    number: "04",
    title: "中医养——中医经络理疗仪产品设计",
    detailTitle: "中医养——中医经络理疗仪产品设计",
    english: "TRADITIONAL CHINESE MEDICINE MERIDIAN THERAPY INSTRUMENT",
    image: "/covers/cover-02-therapy.webp",
    buttonTone: "orange",
    detailDescription: "从设计背景与用户调研出发，呈现造型推演、人机分析、功能系统、界面设计及最终使用场景。",
    pages: therapyPages,
  },
  {
    id: "project-05",
    number: "05",
    title: "话说中国节——中秋",
    detailTitle: "话说中国节——“中秋”",
    english: "FESTIVE CHINA · MID-AUTUMN",
    image: "/covers/cover-05.webp",
    buttonTone: "white",
    videoCover: "/covers/cover-05-midautumn-video.jpg",
    videoCoverHasButton: true,
    bilibiliUrl: "https://www.bilibili.com/video/BV138u56HEq9/",
    pages: midAutumnPages,
  },
];
const lifeBreathProject = {
  id: "other-life-breath",
  number: "O1",
  title: "“生命之息”轻量化氛围灯设计",
  detailTitle: "生命之息｜基于 PLA 可降解材料的轻量化氛围灯设计",
  english: "LIFE BREATH · SUSTAINABLE AMBIENT LIGHT",
  image: "/other/life-breath-cover.webp",
  detailDescription: "以下四页依次呈现设计说明、材料循环思路、形态推演与制作过程。",
  pages: Array.from(
    { length: 4 },
    (_, index) => "/details/other-life/page-" + String(index + 1).padStart(2, "0") + ".webp",
  ),
};

const otherProjects = [
  ...Array.from({ length: 5 }, (_, index) => ({ id: "other-lamp-" + String(index + 1).padStart(2, "0"), type: "image", eyebrow: "LIFE BREATH / " + String(index + 1).padStart(2, "0") + " / 05", title: "“生命之息”轻量化氛围灯设计", image: "/other/showcase/lamp-" + String(index + 1).padStart(2, "0") + ".webp" })),
  ...Array.from({ length: 8 }, (_, index) => ({ id: "other-community-robot-" + String(index + 1).padStart(2, "0"), type: "image", eyebrow: "COMMUNITY ROBOT / " + String(index + 1).padStart(2, "0") + " / 08", title: "模块化社区智能服务机器人", image: "/other/showcase/robot-" + String(index + 1).padStart(2, "0") + ".webp" })),
];

const resumeSections = [
  {
    title: "校园经历",
    items: [
      {
        date: "2025.09 — 至今",
        heading: "华东理工大学 · 机械 · 工业设计工程 硕士",
        points: [
          "研究方向聚焦产品创新、用户体验与数字化设计。",
          "持续开展 AI 辅助设计、交互原型和实时三维场景实践。",
        ],
      },
      {
        date: "2021.09 — 2025.06",
        heading: "四川师范大学 · 产品设计 本科",
        points: [
          "GPA 3.67 / 4.00，专业排名 4 / 118。",
          "英语四级，普通话二级甲等。",
          "曾任校级学生会纪律检查部副部长、融媒体网络中心平面设计部部长。",
        ],
      },
    ],
  },
  {
    title: "设计经历",
    items: [
      {
        date: "2024.09 — 2025.09",
        heading: "成都甲乙丙景观设计有限公司 · 产品设计师",
        points: [
          "负责前期调研、需求分析、设计定位与方案策划。",
          "参与产品功能规划、方案设计和优化迭代，协同推进项目实施。",
          "整理创新项目成果与汇报材料，完成设计文件及项目交付。",
        ],
      },
      {
        date: "2026.01 — 2026.04",
        heading: "上海日北至教育科技有限公司 · 设计项目助理",
        points: [
          "跟踪项目进度并协调方案，推进调研分析、概念开发与阶段成果交付。",
          "参与创新竞赛和项目申报，负责逻辑梳理、创新点提炼与材料优化。",
        ],
      },
    ],
  },
  {
    title: "科研与实践经历",
    items: [
      {
        date: "2024",
        heading: "专利与论文",
        points: [
          "发明专利《基于虚拟现实技术的多人异地过节服务系统》授权，第一发明人。",
          "实用新型专利《一种婴幼儿手推车》授权。",
          "《基于荆楚文化凤鸟纹样的首饰设计应用》收录于《动画大王》2024 年第 2 期。",
        ],
      },
    ],
  },
  {
    title: "荣誉证书",
    items: [
      {
        date: "2023 \u2014 2025",
        heading: "获奖竞赛",
        points: [
          "元境杯·元宇宙数字内容创作大赛全国二等奖。",
          "第十五届蓝桥杯全国软件和信息技术专业人才大赛专项赛道全国二等奖。",
          "中国好创意暨全国数字艺术设计大赛省赛一等奖。",
          "中国大学生计算机设计大赛全国三等奖。",
          "全国大学生数字媒体科技作品及创意竞赛国赛三等奖。",
        ],
      },
    ],
  },
];

const strengths = [
  {
    index: "A1",
    icon: "ai",
    title: "AI 与数字化设计",
    text: "使用 ChatGPT、Gemini 等 AI 工具辅助信息整理、概念探索、内容生成与产品研究，让创意验证更快发生。",
    tools: "ChatGPT / Gemini / AI Workflow",
  },
  {
    index: "A2",
    icon: "research",
    title: "用户洞察与体验策略",
    text: "从访谈、问卷、竞品分析到用户画像与旅程图，把复杂问题转化为明确的设计机会。",
    tools: "Research / Journey Map / Strategy",
  },
  {
    index: "A3",
    icon: "brand",
    title: "品牌与交互表达",
    text: "连接产品逻辑、视觉语言与交互反馈，构建从品牌识别到数字触点的一致体验。",
    tools: "Figma / Photoshop / Prototyping",
  },
  {
    index: "A4",
    icon: "spatial",
    title: "三维与场景叙事",
    text: "通过产品建模、角色塑造与实时场景，建立有情绪、有空间感、可被记住的设计表达。",
    tools: "UE5 / Rhino / Maya / ZBrush",
  },
];

const software = [
  {
    code: "Ps",
    name: "Adobe Photoshop",
    type: "视觉设计",
    description: "用于图像精修、场景合成、主视觉和项目封面设计。",
    projects: "忍冬花、出行购、咏絮、中秋",
    color: "#246bce",
  },
  {
    code: "Ai",
    name: "Adobe Illustrator",
    type: "品牌与矢量",
    description: "用于 IP 角色、品牌标志、图形系统和包装延展。",
    projects: "忍冬花、咏絮",
    color: "#f39b22",
  },
  {
    code: "Fi",
    name: "Figma",
    type: "交互原型",
    description: "用于信息架构、界面设计、组件系统与交互原型验证。",
    projects: "出行购、个人作品集网站",
    color: "#9a4df0",
  },
  {
    code: "Rh",
    name: "Rhino",
    type: "产品建模",
    description: "用于产品结构推敲、三维建模和造型方案验证。",
    projects: "社区机器人、咏絮、中秋",
    color: "#222222",
  },
  {
    code: "My",
    name: "Maya",
    type: "角色与动画",
    description: "用于角色建模、骨骼动画和数字场景资产制作。",
    projects: "忍冬花、中秋",
    color: "#3ca6a8",
  },
  {
    code: "UE",
    name: "Unreal Engine 5",
    type: "实时交互",
    description: "用于实时场景搭建、镜头叙事、灯光和交互视频制作。",
    projects: "话说中国节——中秋",
    color: "#202c45",
  },
  {
    code: "ZB",
    name: "ZBrush",
    type: "数字雕刻",
    description: "用于角色细节雕刻、造型深化与高精度模型表现。",
    projects: "忍冬花、中秋",
    color: "#d34b42",
  },
  {
    code: "GPT",
    name: "ChatGPT",
    type: "AI 工作流",
    description: "用于研究资料整理、策略推演、文案结构和概念发散。",
    projects: "产品研究、品牌策略、网站搭建",
    color: "#168f78",
  },
  {
    code: "Gm",
    name: "Gemini",
    type: "AI 研究",
    description: "用于多模态资料分析、竞品归纳和设计方向探索。",
    projects: "用户研究、概念设计",
    color: "#5978db",
  },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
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
function ProjectDetail({ project, onClose, onExternalVideoOpen }) {
  return (
    <div className="project-detail" role="dialog" aria-modal="true" aria-label={(project.detailTitle || project.title) + "项目详情"}>
      <header className="project-detail__bar">
        <div>
          <span>PROJECT {project.number}</span>
          <strong>{project.detailTitle || project.title}</strong>
        </div>
        <button type="button" onClick={onClose} autoFocus aria-label="关闭项目详情">
          关闭 <span aria-hidden="true">×</span>
        </button>
      </header>

      <main className="project-detail__content">
        <section className="project-detail__intro">
          <span>{project.english}</span>
          <h2>{project.detailTitle || project.title}</h2>
          <p>{project.detailDescription || "以下内容整理自个人作品集 PDF，可向下滚动查看完整项目过程。"}</p>
        </section>

        {project.video && (
          <section className="project-detail__video">
            <div className="project-detail__label">INTERACTIVE VIDEO / UE5</div>
            <video
              controls
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={project.image}
            >
              <source src={project.video} type="video/mp4" />
            </video>
          </section>
        )}

        {project.videoCover && (
          <section
            className={
              "project-detail__video-cover" +
              (project.videoCoverHasButton ? " project-detail__video-cover--baked-button" : "") +
              (project.id === "project-04" ? " project-detail__video-cover--yongsu" : "") +
              (project.id === "project-05" ? " project-detail__video-cover--midautumn" : "")
            }
            aria-label={project.title + "视频入口"}
          >
            <img src={project.videoCover} alt={project.title + "项目封面"} />
            <a href={project.bilibiliUrl} target="_blank" rel="noreferrer" onClick={onExternalVideoOpen}>
              观看视频 <Arrow />
            </a>
          </section>
        )}

        {project.bilibiliEmbed && (
          <section className="project-detail__embed" aria-label="中秋项目视频播放">
            <div className="project-detail__label">PROJECT FILM / BILIBILI</div>
            <iframe
              src={project.bilibiliEmbed}
              title={project.title + "哔哩哔哩视频"}
              scrolling="no"
              frameBorder="0"
              allow="autoplay; fullscreen"
              allowFullScreen
            />
            <a href={project.bilibiliUrl} target="_blank" rel="noreferrer" onClick={onExternalVideoOpen}>
              观看视频 <Arrow />
            </a>
          </section>
        )}

        <section className="project-detail__pages" aria-label="作品集详细页面">
          {project.pages.map((page, index) => (
            <figure key={page}>
              <img
                src={page}
                alt={project.title + "作品集第 " + (index + 1) + " 页"}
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
  const resumeMusicOnReturnRef = useRef(false);
  const musicMutedRef = useRef(false);
  const musicInitializedRef = useRef(false);
  const softwareSectionRef = useRef(null);
  const softwareTrackRef = useRef(null);
  const softwareAnimationRef = useRef(null);
  const softwareDirectionRef = useRef(1);
  const softwarePreviousFrameRef = useRef(null);
  const softwareHoveredRef = useRef(false);
  const softwareResumeTimerRef = useRef(null);
  const softwarePauseUntilRef = useRef(0);
  const otherTrackRef = useRef(null);
  const otherAnimationRef = useRef(null);
  const otherDirectionRef = useRef(1);
  const otherPreviousFrameRef = useRef(null);
  const otherResumeTimerRef = useRef(null);
  const otherPauseUntilRef = useRef(0);
  const moonCardRef = useRef(null);
  const moonVideoRef = useRef(null);
  const moonManualPausedRef = useRef(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [activeProject, setActiveProject] = useState(() => {
    const requestedProjectId = new URLSearchParams(window.location.search).get("project");
    return projects.find((project) => project.id === requestedProjectId) ?? null;
  });
  const [musicMuted, setMusicMuted] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [moonMuted, setMoonMuted] = useState(true);
  const [moonPlaying, setMoonPlaying] = useState(false);
  const [softwareProgress, setSoftwareProgress] = useState(0);
  const [otherProgress, setOtherProgress] = useState(0);
  const [heroIntroDelayFinished, setHeroIntroDelayFinished] = useState(false);
  const [heroVideoReady, setHeroVideoReady] = useState(false);
  const heroVideoRef = useRef(null);
  const otherSectionRef = useRef(null);
  const otherHoveredRef = useRef(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setHeroIntroDelayFinished(true), 3000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return undefined;

    const markVideoReady = () => setHeroVideoReady(true);
    video.poster = "/hero/contents-intro.png";
    video.addEventListener("canplay", markVideoReady, { once: true });
    if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) markVideoReady();

    return () => video.removeEventListener("canplay", markVideoReady);
  }, []);

  const showHeroIntro = !heroIntroDelayFinished || !heroVideoReady;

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
      if (event.key === "Escape") {
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.delete("project");
        window.history.pushState({}, "", nextUrl);
        setActiveProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject]);

  useEffect(() => {
    const syncProjectFromAddress = () => {
      const requestedProjectId = new URLSearchParams(window.location.search).get("project");
      setActiveProject(projects.find((project) => project.id === requestedProjectId) ?? null);
    };
    window.addEventListener("popstate", syncProjectFromAddress);
    return () => window.removeEventListener("popstate", syncProjectFromAddress);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;
    audio.volume = 0.06;
    // 先以静音状态发起播放，兼容浏览器对自动播放的限制，再恢复低音量。
    audio.muted = true;

    const playMusic = () => {
      audio.play()
        .then(() => {
          musicInitializedRef.current = true;
          audio.muted = musicMutedRef.current;
          setMusicPlaying(!musicMutedRef.current);
        })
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
    musicMutedRef.current = musicMuted;
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.06;
    try {
      window.localStorage.setItem("portfolio-bgm-muted", String(musicMuted));
    } catch {
      // Playback still works when browser storage is unavailable.
    }
    if (!musicInitializedRef.current) return;

    audio.muted = musicMuted;
    if (!musicMuted) {
      audio.play()
        .then(() => setMusicPlaying(true))
        .catch(() => setMusicPlaying(false));
    }
  }, [musicMuted]);

  useEffect(() => {
    const resumeMusic = () => {
      if (document.visibilityState !== "visible" || !resumeMusicOnReturnRef.current || musicMuted) return;
      const audio = audioRef.current;
      if (!audio) return;
      audio.muted = false;
      audio.play()
        .then(() => {
          resumeMusicOnReturnRef.current = false;
          setMusicPlaying(true);
        })
        .catch(() => setMusicPlaying(false));
    };

    window.addEventListener("focus", resumeMusic);
    document.addEventListener("visibilitychange", resumeMusic);
    return () => {
      window.removeEventListener("focus", resumeMusic);
      document.removeEventListener("visibilitychange", resumeMusic);
    };
  }, [musicMuted]);

  const toggleMusic = () => {
    const nextMuted = !musicMuted;
    setMusicMuted(nextMuted);
    const audio = audioRef.current;
    if (nextMuted) {
      resumeMusicOnReturnRef.current = false;
      audio?.pause();
      setMusicPlaying(false);
    } else {
      musicInitializedRef.current = true;
      if (audio) audio.muted = false;
      audio?.play()
        .then(() => setMusicPlaying(true))
        .catch(() => setMusicPlaying(false));
    }
  };

  const pauseMusicForExternalVideo = () => {
    const audio = audioRef.current;
    if (!audio || musicMuted) return;
    resumeMusicOnReturnRef.current = true;
    audio.pause();
    setMusicPlaying(false);
  };
  const moveHeroLight = (event) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect || !heroRef.current) return;
    heroRef.current.style.setProperty("--mx", event.clientX - rect.left + "px");
    heroRef.current.style.setProperty("--my", event.clientY - rect.top + "px");
  };

  const openProject = (project) => {
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("project", project.id);
    window.history.pushState({}, "", nextUrl);
    setActiveProject(project);
  };

  const closeProject = () => {
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.delete("project");
    window.history.pushState({}, "", nextUrl);
    setActiveProject(null);
  };

  const syncSoftwareProgress = () => {
    const track = softwareTrackRef.current;
    if (!track) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    setSoftwareProgress(maxScroll ? (track.scrollLeft / maxScroll) * 100 : 0);
  };

  const stopSoftwareAuto = () => {
    if (softwareAnimationRef.current) {
      cancelAnimationFrame(softwareAnimationRef.current);
      softwareAnimationRef.current = null;
    }
    softwarePreviousFrameRef.current = null;
    softwarePauseUntilRef.current = 0;
    softwareTrackRef.current?.classList.remove("is-auto-scrolling");
  };

  const startSoftwareAuto = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || softwareAnimationRef.current) return;
    softwareTrackRef.current?.classList.add("is-auto-scrolling");
    const tick = (timestamp) => {
      const track = softwareTrackRef.current;
      if (!track) {
        softwareAnimationRef.current = null;
        return;
      }
      const previous = softwarePreviousFrameRef.current ?? timestamp;
      const elapsed = Math.min(timestamp - previous, 32);
      softwarePreviousFrameRef.current = timestamp;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      if (maxScroll <= 0) {
        softwareAnimationRef.current = requestAnimationFrame(tick);
        return;
      }
      if (timestamp < softwarePauseUntilRef.current) {
        softwareAnimationRef.current = requestAnimationFrame(tick);
        return;
      }

      if (track.scrollLeft >= maxScroll - 1) {
        track.scrollLeft = 0;
        softwarePreviousFrameRef.current = timestamp;
      } else {
        track.scrollLeft = Math.min(maxScroll, track.scrollLeft + elapsed * 0.12);
        if (track.scrollLeft >= maxScroll - 1) softwarePauseUntilRef.current = timestamp + 1300;
      }
      setSoftwareProgress((track.scrollLeft / maxScroll) * 100);
      softwareAnimationRef.current = requestAnimationFrame(tick);
    };
    softwareAnimationRef.current = requestAnimationFrame(tick);
  };

  const queueSoftwareAuto = () => {
    window.clearTimeout(softwareResumeTimerRef.current);
    softwareResumeTimerRef.current = window.setTimeout(() => {
      if (!softwareHoveredRef.current) startSoftwareAuto();
    }, 700);
  };

  const moveSoftware = (direction) => {
    const track = softwareTrackRef.current;
    if (!track) return;
    stopSoftwareAuto();
    track.scrollBy({
      left: direction * Math.min(560, track.clientWidth * 0.78),
      behavior: 'smooth',
    });
    queueSoftwareAuto();
  };

  useEffect(() => {
    const section = softwareSectionRef.current;
    if (!section) return undefined;
    const updateSoftwareAuto = () => {
      const rect = section.getBoundingClientRect();
      const visible = rect.bottom > 80 && rect.top < window.innerHeight - 80;
      if (visible && !softwareHoveredRef.current) startSoftwareAuto();
      else stopSoftwareAuto();
    };
    updateSoftwareAuto();
    window.addEventListener('scroll', updateSoftwareAuto, { passive: true });
    window.addEventListener('resize', updateSoftwareAuto);
    return () => {
      window.removeEventListener('scroll', updateSoftwareAuto);
      window.removeEventListener('resize', updateSoftwareAuto);
      window.clearTimeout(softwareResumeTimerRef.current);
      stopSoftwareAuto();
    };
  }, []);

  const moveOtherProjects = (direction) => {
    const track = otherTrackRef.current;
    if (!track) return;
    stopOtherAuto();
    track.scrollBy({
      left: direction * Math.min(780, track.clientWidth * 0.76),
      behavior: 'smooth',
    });
    queueOtherAuto();
  };

  const stopOtherAuto = () => {
    if (otherAnimationRef.current) {
      cancelAnimationFrame(otherAnimationRef.current);
      otherAnimationRef.current = null;
    }
    otherPreviousFrameRef.current = null;
    otherPauseUntilRef.current = 0;
    otherTrackRef.current?.classList.remove("is-auto-scrolling");
  };

  const syncOtherProgress = () => {
    const track = otherTrackRef.current;
    if (!track) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    setOtherProgress(maxScroll ? (track.scrollLeft / maxScroll) * 100 : 0);
  };

  const queueOtherAuto = () => {
    window.clearTimeout(otherResumeTimerRef.current);
    otherResumeTimerRef.current = window.setTimeout(() => {
      if (!otherHoveredRef.current) startOtherAuto();
    }, 700);
  };

  const startOtherAuto = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || otherHoveredRef.current || otherAnimationRef.current) return;
    otherTrackRef.current?.classList.add("is-auto-scrolling");
    const tick = (timestamp) => {
      const track = otherTrackRef.current;
      if (!track || otherHoveredRef.current) {
        otherAnimationRef.current = null;
        return;
      }
      const previous = otherPreviousFrameRef.current ?? timestamp;
      const elapsed = Math.min(timestamp - previous, 32);
      otherPreviousFrameRef.current = timestamp;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);

      if (maxScroll <= 0) {
        otherAnimationRef.current = requestAnimationFrame(tick);
        return;
      }

      if (timestamp < otherPauseUntilRef.current) {
        otherAnimationRef.current = requestAnimationFrame(tick);
        return;
      }

      if (track.scrollLeft >= maxScroll - 1) {
        if (otherPauseUntilRef.current) {
          track.scrollLeft = 0;
          otherPauseUntilRef.current = 0;
          otherPreviousFrameRef.current = timestamp;
        } else {
          track.scrollLeft = maxScroll;
          if (!moonManualPausedRef.current) {
            moonVideoRef.current?.play().then(() => setMoonPlaying(true)).catch(() => setMoonPlaying(false));
          }
          otherPauseUntilRef.current = timestamp + 3600;
        }
      } else {
        track.scrollLeft = Math.min(maxScroll, track.scrollLeft + elapsed * 0.1);
      }
      setOtherProgress((track.scrollLeft / maxScroll) * 100);
      otherAnimationRef.current = requestAnimationFrame(tick);
    };
    otherAnimationRef.current = requestAnimationFrame(tick);
  };

  const toggleMoonSound = () => {
    const nextMuted = !moonMuted;
    setMoonMuted(nextMuted);
    if (moonVideoRef.current) moonVideoRef.current.muted = nextMuted;
  };

  const toggleMoonPlayback = () => {
    const video = moonVideoRef.current;
    if (!video) return;
    if (video.paused) {
      moonManualPausedRef.current = false;
      video.play()
        .then(() => setMoonPlaying(true))
        .catch(() => setMoonPlaying(false));
    } else {
      moonManualPausedRef.current = true;
      video.pause();
      setMoonPlaying(false);
    }
  };

  useEffect(() => {
    const card = moonCardRef.current;
    const video = moonVideoRef.current;
    const track = otherTrackRef.current;
    if (!card || !video || !track) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.58) {
          if (!moonManualPausedRef.current) {
            video.play()
              .then(() => setMoonPlaying(true))
              .catch(() => setMoonPlaying(false));
          }
        } else {
          video.pause();
          setMoonPlaying(false);
          moonManualPausedRef.current = false;
        }
      },
      { root: track, threshold: [0, 0.58, 0.85] },
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = otherSectionRef.current;
    if (!section) return undefined;

    const updateOtherAuto = () => {
      const rect = section.getBoundingClientRect();
      const visible = rect.bottom > 80 && rect.top < window.innerHeight - 80;
      if (visible && !otherHoveredRef.current) startOtherAuto();
      else stopOtherAuto();
    };

    updateOtherAuto();
    window.addEventListener("scroll", updateOtherAuto, { passive: true });
    window.addEventListener("resize", updateOtherAuto);
    return () => {
      window.removeEventListener("scroll", updateOtherAuto);
      window.removeEventListener("resize", updateOtherAuto);
      stopOtherAuto();
    };
  }, []);

  return (
    <>
      <audio ref={audioRef} autoPlay defaultMuted loop preload="auto" aria-hidden="true">
        <source src="/audio/pretty-much.mp3" type="audio/mpeg" />
      </audio>
      <div className="progress" style={{ width: scrollProgress + "%" }} />
      <header className={"nav" + (scrolled ? " nav--solid" : "")}>
        <div className="nav__start">
          <a className="brand" href="#top" aria-label="返回首页">
            SMJ<span>●</span>
          </a>
          <button
            className={"sound-toggle" + (musicMuted ? " is-muted" : "")}
            type="button"
            onClick={toggleMusic}
            aria-pressed={musicMuted}
            aria-label={musicMuted ? "开启背景音乐" : "关闭背景音乐"}
            title={musicMuted ? "开启背景音乐" : "关闭背景音乐"}
            data-playing={musicPlaying ? "true" : "false"}
          >
            <span className="sound-toggle__icon" aria-hidden="true"><i /><i /><i /></span>
            <span>{musicMuted ? "BGM OFF" : "BGM ON"}</span>
          </button>
        </div>
        <nav className="nav__links" aria-label="主导航">
          <a href="#about">关于我</a>
          <a href="#strengths">{"\u80fd\u529b"}</a>
          <a href="#projects">{"\u9879\u76ee"}</a>
        </nav>
        <a className="contact-pill" href="mailto:smj1824484511@163.com">
          联系我 <Arrow />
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
            ref={heroVideoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="作品集展示视频"
            poster="/hero/contents-intro.png"
            onCanPlay={() => setHeroVideoReady(true)}
          >
            <source src="/hero/portfolio-motion-web.mp4" type="video/mp4" />
          </video>
          <img
            className={`hero__intro${showHeroIntro ? "" : " hero__intro--hidden"}`}
            src="/hero/contents-intro.png"
            alt="作品集目录"
          />
          <div className="hero__veil" />
          <div className="hero__light" />
          <div className="hero__content shell">
            <div className="hero__eyebrow">SUMENGJIAO / DESIGN PORTFOLIO 2026</div>
            <a className="scroll-cue" href="#about">
              <span>SCROLL TO EXPLORE</span>
              <i />
            </a>
            <div className="hero__meta" aria-label="设计方向">
              <span>产品创新</span>
              <span>品牌设计</span>
              <span>用户体验</span>
              <span>交互设计</span>
            </div>
          </div>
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
                  <img src="/images/portrait-id.webp" alt="苏孟姣证件照" />
                  <span className="portrait-label">BASED IN SHANGHAI</span>
                </div>
                <div className="profile-card__identity">
                  <h2><strong>苏孟姣</strong><span>Sumengjiao</span></h2>
                  <p>产品创新 · 品牌设计 · 用户体验</p>
                </div>
                <dl className="profile-card__details">
                  <div><dt>学校</dt><dd>华东理工大学</dd></div>
                  <div><dt>专业</dt><dd>工业设计工程方向</dd></div>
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
          </div>
        </section>

        <section className="strengths section" id="strengths">
          <div className="shell">
            <div className="strengths__header reveal">
              <div className="section-kicker">
                <span>03</span>
                <span>DESIGN STRENGTHS</span>
              </div>
              <div className="strengths__headline">
                <h2>从洞察到表达，<br />也从想法走向落地。</h2>
                <p>FROM INSIGHT TO EXPRESSION, FROM IDEAS TO REAL IMPACT.</p>
              </div>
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
              ref={softwareSectionRef}
              aria-label="软件技能"
            >
              <header className="software-showcase__header">
                <div>
                  <span>SOFTWARE & WORKFLOW</span>
                  <h3>软件如何参与我的设计过程</h3>
                </div>
                <div className="software-showcase__controls">
                  <button type="button" onClick={() => moveSoftware(-1)} aria-label="向左浏览软件">←</button>
                  <button type="button" onClick={() => moveSoftware(1)} aria-label="向右浏览软件">→</button>
                </div>
              </header>
              <div
                className="software-track"
                ref={softwareTrackRef}
                onScroll={syncSoftwareProgress}
              >
                {software.map((item) => (
                  <article className="software-card" key={item.name}>
                    <div className="software-card__top">
                      <span className="software-card__icon" style={{ background: item.color }}>{item.code}</span>
                      <span>{item.type}</span>
                    </div>
                    <h4>{item.name}</h4>
                    <p>{item.description}</p>
                    <div className="software-card__projects">
                      <span>项目应用</span>
                      <strong>{item.projects}</strong>
                    </div>
                  </article>
                ))}
              </div>
              <label className="software-showcase__progress" aria-label={'software browse progress'}>
                <span>{'\u6d4f\u89c8\u8fdb\u5ea6'}</span>
                <input type="range" min="0" max="100" value={softwareProgress} onChange={(event) => {
                  const track = softwareTrackRef.current;
                  if (!track) return;
                  stopSoftwareAuto();
                  const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
                  const progress = Number(event.target.value);
                  track.scrollLeft = maxScroll * progress / 100;
                  setSoftwareProgress(progress);
                  queueSoftwareAuto();
                }} />
              </label>
            </section>
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="shell">
            <div className="projects__heading reveal">
              <div className="section-kicker section-kicker--light">
                <span>02</span>
                <span>SELECTED PROJECTS</span>
              </div>
              <h2>项目介绍</h2>
            </div>

            <div className="project-list project-list--covers">
              {projects.map((project) => (
                <article
                  className={"project-cover project-cover--" + project.id + " reveal"}
                  key={project.id}
                >
                  <div className="project-cover__canvas">
                    <img
                      className="project-cover__image"
                      src={project.image}
                      alt={project.title + "项目完整封面"}
                      loading="lazy"
                    />

                    <button
                      className={"project-detail-button project-detail-button--" + project.buttonTone}
                      type="button"
                      onClick={(event) => { event.preventDefault(); event.stopPropagation(); openProject(project); }}
                      aria-label={"查看" + project.title + "详细内容"}
                    >
                      查看详情 <Arrow />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <section
              className="other-projects reveal"
              aria-label={"其他项目展示"} ref={otherSectionRef}
            >
              <header className="other-projects__header"><div><span>MORE WORKS</span><h3>{"其他项目展示"}</h3></div><div className="other-projects__controls"><button type="button" onClick={() => moveOtherProjects(-1)} aria-label={"向左浏览其他项目"}>{"\u2190"}</button><button type="button" onClick={() => moveOtherProjects(1)} aria-label={"向右浏览其他项目"}>{"\u2192"}</button></div></header>
              <div className="other-projects__track" ref={otherTrackRef} onScroll={syncOtherProgress}
                onPointerEnter={() => { otherHoveredRef.current = true; stopOtherAuto(); }}
                onPointerLeave={() => { otherHoveredRef.current = false; startOtherAuto(); }}
              >
                {otherProjects.map((item) => (<article className={"other-project-card other-project-card--" + item.id} key={item.id} ref={item.id === "other-robot-video" ? moonCardRef : undefined}>
                  {item.type === "video" ? (<video ref={moonVideoRef} muted={moonMuted} loop playsInline preload="metadata" onPlay={() => setMoonPlaying(true)} onPause={() => setMoonPlaying(false)} aria-label={item.title + "视频"}><source src={item.video} type="video/mp4" /></video>) : <img src={item.image} alt={item.title + "作品页"} loading="lazy" />}
                  <div className="other-project-card__caption"><span>{item.eyebrow}</span><h4>{item.title}</h4></div>
                  {item.type === "video" && <div className="other-project-card__media-controls"><button type="button" onClick={toggleMoonSound} aria-label={moonMuted ? "打开视频声音" : "静音视频"}>{moonMuted ? "静音" : "有声"}</button><button type="button" onClick={toggleMoonPlayback} aria-label={moonPlaying ? "暂停" : "播放"}>{moonPlaying ? "暂停" : "播放"}</button></div>}
                </article>))}
              </div>
              <label className="other-projects__progress" aria-label={"其他项目浏览进度"}><span>{"浏览进度"}</span><input type="range" min="0" max="100" value={otherProgress} onChange={(event) => { const track = otherTrackRef.current; if (!track) return; stopOtherAuto(); const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth); const progress = Number(event.target.value); track.scrollLeft = maxScroll * progress / 100; setOtherProgress(progress); queueOtherAuto(); }} /></label>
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
            <span className="footer__animated-line"><AnimatedText text="让好的想法，" /></span>
            <em className="footer__animated-line"><AnimatedText text="成为被感知的体验。" start={6} /></em>
          </h2>
          <p className="footer__translation">TURN GOOD IDEAS INTO EXPERIENCES THAT CAN BE FELT.</p>
          <p className="footer__intro">
            如果你正在寻找兼顾产品逻辑、品牌表达与交互体验的设计者，欢迎与我联系。
          </p>
          <a className="footer__mail" href="mailto:smj1824484511@163.com">
            <span>发送合作邮件</span>
            <strong>smj1824484511@163.com</strong>
            <Arrow />
          </a>
          <div className="footer__bottom">
            <span>SU MENGJIAO © 2026</span>
            <span>PRODUCT · BRAND · EXPERIENCE</span>
            <a href="#top">BACK TO TOP ↑</a>
          </div>
        </div>
      </footer>

      {activeProject && (
        <ProjectDetail
          project={activeProject}
          onClose={closeProject}
          onExternalVideoOpen={pauseMusicForExternalVideo}
        />
      )}
    </>
  );
}

export default App;
