import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./try-on.css";

const copy = {
  title: "AI \u667a\u80fd\u6a21\u62df\u7a7f\u642d",
  subtitle: "\u4e3a\u4e2d\u8001\u5e74\u7528\u6237\u8bbe\u8ba1\u7684\u865a\u62df\u8bd5\u7a7f\u4f53\u9a8c",
  guide: "\u67e5\u770b\u667a\u80fd\u8bd5\u7a7f",
  create: "\u521b\u5efa\u865a\u62df\u5f62\u8c61",
  chooseBody: "\u9009\u62e9\u60a8\u7684\u8eab\u578b",
  chooseHair: "\u9009\u62e9\u60a8\u7684\u53d1\u578b",
  measurements: "\u8eab\u9ad8 / \u4f53\u91cd",
  upload: "\u4e0a\u4f20\u5168\u8eab\u7167",
  makeAvatar: "\u751f\u6210\u6211\u7684\u865a\u62df\u5f62\u8c61",
  generating: "AI \u6b63\u5728\u751f\u6210\u60a8\u7684\u4e2a\u4eba\u5f62\u8c61\u2026\u2026",
  avatar: "\u4eba\u7269\u5f62\u8c61",
  startStyling: "\u5f00\u59cb\u642d\u914d",
  edit: "\u8fd4\u56de\u7f16\u8f91",
  result: "\u6548\u679c\u5c55\u793a",
  recommendation: "\u642d\u914d\u63a8\u8350",
  reset: "\u91cd\u65b0\u521b\u5efa\u5f62\u8c61",
  back: "\u8fd4\u56de",
};
const bodies = ["\u533b\u7597\u8212\u9002", "\u6a19\u51c6\u8eab\u578b", "\u5fae\u4e30\u6ee1", "\u4f11\u95f2\u5bbd\u677e"];
const hairs = ["\u9f50\u8033\u77ed\u53d1", "\u81ea\u7136\u5377\u53d1", "\u77ed\u6b3e\u4fa7\u5206", "\u6e29\u67d4\u4e2d\u77ed\u53d1"];
const categories = ["\u4e0a\u8863", "\u5916\u5957", "\u4e0b\u88c5", "\u978b\u5b50", "\u914d\u9970"];
const looks = ["\u65e5\u5e38\u8212\u9002", "\u96c5\u81f4\u51fa\u884c", "\u8272\u5f69\u6d3b\u529b"];

function PhoneHeader({ title, onBack }) {
  return <header className="phone-header"><button type="button" onClick={onBack} aria-label={copy.back}>?</button><strong>{title}</strong></header>;
}

function Guide({ onNext }) {
  return <div className="phone phone--guide"><img src="/virtual-styling/styling-guide.webp" alt="Clothing area" /><button type="button" className="guide-cta" onClick={onNext}>{copy.guide}<span>?</span></button></div>;
}

function Creator({ onBack, onCreate, body, setBody, hair, setHair, height, setHeight, weight, setWeight, photoUrl, onUpload }) {
  const inputRef = useRef(null);
  return <div className="phone phone--creator"><PhoneHeader title={copy.create} onBack={onBack} /><main className="creator-content">
    <section className="creator-group"><h2>{copy.chooseBody}</h2><div className="body-grid">{bodies.map((item, index) => <button type="button" key={item} className={body === index ? "active" : ""} onClick={() => setBody(index)}><i className={'body-icon body-icon-' + index} /><small>{item}</small></button>)}</div></section>
    <section className="creator-group"><h2>{copy.chooseHair}</h2><div className="hair-grid">{hairs.map((item, index) => <button type="button" key={item} className={hair === index ? "active" : ""} onClick={() => setHair(index)}><i className={'hair-icon hair-icon-' + index} /><small>{item}</small></button>)}</div></section>
    <section className="creator-group measure"><h2>{copy.measurements}</h2><label><input value={height} inputMode="numeric" onChange={(event) => setHeight(event.target.value.replace(/[^0-9]/g, ""))} /><span>cm</span></label><label><input value={weight} inputMode="numeric" onChange={(event) => setWeight(event.target.value.replace(/[^0-9]/g, ""))} /><span>kg</span></label></section>
    <button type="button" className={'upload-card ' + (photoUrl ? "uploaded" : "")} onClick={() => inputRef.current?.click()}>{photoUrl ? <img src={photoUrl} alt="Uploaded preview" /> : <><b>+</b><span>{copy.upload}</span></>}</button><input ref={inputRef} className="file-input" type="file" accept="image/*" onChange={onUpload} />
    <button type="button" className="main-button" onClick={onCreate}>{copy.makeAvatar}</button>
  </main></div>;
}

function Avatar({ height, weight, hair, onBack, onNext }) {
  return <div className="phone phone--avatar"><PhoneHeader title={copy.avatar} onBack={onBack} /><div className="avatar-view"><img src="/virtual-styling/avatar-base.webp" alt="Generated mature user avatar" /><div className="avatar-meta"><span>{height || "160"} cm</span><span>{weight || "53"} kg</span><span>{hairs[hair]}</span></div></div><footer className="avatar-actions"><button type="button" className="light-button" onClick={onBack}>{copy.edit}</button><button type="button" className="main-button" onClick={onNext}>{copy.startStyling}</button></footer></div>;
}

function Styling({ onBack, onRestart, look, setLook, category, setCategory }) {
  return <div className={'phone phone--styling look-' + look}><PhoneHeader title={copy.result} onBack={onBack} /><div className="outfit-view"><img src={look === 0 ? "/virtual-styling/avatar-base.webp" : "/virtual-styling/avatar-styled.webp"} alt="Virtual try-on result" /><span>{looks[look]}</span></div><nav className="category-nav">{categories.map((item) => <button type="button" key={item} className={category === item ? "active" : ""} onClick={() => { setCategory(item); setLook(1); }}>{item}</button>)}</nav><section className="item-row"><strong>{category}</strong><button type="button" onClick={() => setLook(1)}>\u661f\u7a7a\u7d2b\u683c\u7eb9</button><button type="button" onClick={() => setLook(2)}>\u6e29\u6696\u6d3b\u529b\u8272</button></section><section className="recommends"><h2>{copy.recommendation}</h2><div>{looks.map((item, index) => <button type="button" key={item} className={look === index ? "active" : ""} onClick={() => setLook(index)}><img src="/virtual-styling/avatar-styled.webp" alt="" /><span>{item}</span></button>)}</div></section><button type="button" className="restart-button" onClick={onRestart}>{copy.reset}</button></div>;
}

function TryOnApp() {
  const [screen, setScreen] = useState("guide");
  const [body, setBody] = useState(1);
  const [hair, setHair] = useState(2);
  const [height, setHeight] = useState("160");
  const [weight, setWeight] = useState("53");
  const [photoUrl, setPhotoUrl] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [look, setLook] = useState(0);
  const [category, setCategory] = useState(categories[0]);
  const timerRef = useRef(null);
  useEffect(() => () => { window.clearTimeout(timerRef.current); if (photoUrl) URL.revokeObjectURL(photoUrl); }, [photoUrl]);
  const create = () => { setIsGenerating(true); window.clearTimeout(timerRef.current); timerRef.current = window.setTimeout(() => { setIsGenerating(false); setScreen("avatar"); }, 900); };
  const upload = (event) => { const file = event.target.files?.[0]; if (!file) return; if (photoUrl) URL.revokeObjectURL(photoUrl); setPhotoUrl(URL.createObjectURL(file)); };
  let current = <Guide onNext={() => setScreen("creator")} />;
  if (screen === "creator") current = <Creator onBack={() => setScreen("guide")} onCreate={create} body={body} setBody={setBody} hair={hair} setHair={setHair} height={height} setHeight={setHeight} weight={weight} setWeight={setWeight} photoUrl={photoUrl} onUpload={upload} />;
  if (screen === "avatar") current = <Avatar height={height} weight={weight} hair={hair} onBack={() => setScreen("creator")} onNext={() => setScreen("styling")} />;
  if (screen === "styling") current = <Styling onBack={() => setScreen("avatar")} onRestart={() => { setLook(0); setScreen("creator"); }} look={look} setLook={setLook} category={category} setCategory={setCategory} />;
  return <main className="try-on-app"><section className="try-on-copy"><span>SMART DRESSING EXPERIENCE</span><h1>{copy.title}</h1><p>{copy.subtitle}</p><ol><li><b>01</b> \u521b\u5efa\u4e2a\u4eba\u865a\u62df\u5f62\u8c61</li><li><b>02</b> AI \u751f\u6210\u7acb\u4f53\u4eba\u7269\u9884\u89c8</li><li><b>03</b> \u70b9\u51fb\u8bd5\u7a7f\u4e0e\u642d\u914d\u63a8\u8350</li></ol><p className="try-on-copy__tip">\u6240\u6709\u754c\u9762\u53ef\u70b9\u51fb\u64cd\u4f5c\uff1b\u4e0a\u4f20\u7684\u56fe\u7247\u4ec5\u5728\u5f53\u524d\u6d4f\u89c8\u5668\u672c\u5730\u9884\u89c8\u3002</p></section><section className="try-on-stage">{current}{isGenerating && <div className="generation-modal" role="status"><i /><strong>{copy.generating}</strong></div>}</section></main>;
}

createRoot(document.getElementById("root")).render(<TryOnApp />);
