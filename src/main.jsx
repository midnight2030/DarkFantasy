import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownRight, ArrowLeft, BookOpen, ChevronRight, Compass, FileText, Menu, ScrollText, Shield, Users, X } from 'lucide-react';
import './style.css';

const sections = {
  world: { label: '세계관', en: 'THE WORLD', icon: Compass, intro: '세계의 기원과 역사, 그 너머에 감춰진 진실을 기록합니다.', entries: ['세계의 개요', '기원과 역사', '지리와 지역', '종족과 생명체', '마법과 신비', '신화와 전설'] },
  rules: { label: '규칙', en: 'THE LAWS', icon: ScrollText, intro: '이 세계를 움직이는 질서와 그것을 거스를 때 치러야 할 대가.', entries: ['기본 규칙', '캐릭터 규칙', '마법 규칙', '전투 규칙', '행동 규칙', '금지 사항'] },
  factions: { label: '집단', en: 'FACTIONS', icon: Shield, intro: '각자의 신념과 욕망을 좇아 움직이는 세력들의 기록.', entries: ['국가와 왕국', '종교와 교단', '기사단과 군대', '마법사 조직', '비밀 결사', '적대 세력'] },
  register: { label: '명부', en: 'THE REGISTER', icon: Users, intro: '이 세계에 발을 디딘 이들. 기억되는 자와 잊힌 자의 명부.', entries: ['주요 인물', '일반 인물', '역사적 인물', '미확인 인물'] }
};

function App() {
  const [active, setActive] = useState('home');
  const [entry, setEntry] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const current = sections[active];

  const navigate = (key) => { setActive(key); setEntry(null); setMobileOpen(false); };
  const openEntry = (name) => setEntry(name);
  const goBack = () => entry ? setEntry(null) : navigate('home');

  return <div className="site-shell">
    <div className="grain" aria-hidden="true" />
    <header className="topbar">
      <button className="brand" onClick={() => navigate('home')} aria-label="닼판 홈">
        <span className="brand-mark">D.</span><span><strong>DAKPAN</strong><small>ARCHIVE OF A DARK WORLD</small></span>
      </button>
      <nav className={mobileOpen ? 'main-nav open' : 'main-nav'} aria-label="주요 목차">
        {Object.entries(sections).map(([key, item]) => <button key={key} className={active === key ? 'nav-link active' : 'nav-link'} onClick={() => navigate(key)}>{item.label}<span>{item.en}</span></button>)}
      </nav>
      <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="메뉴 열기">{mobileOpen ? <X /> : <Menu />}</button>
    </header>

    <main className="main-frame">
      {active === 'home' ? <section className="landing view-enter">
        <div className="landing-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> ARCHIVE No. 0001 <span className="eyebrow-line" /></div>
          <p className="kicker">A WORLD BENEATH THE SHADOW</p>
          <h1>어둠 속에 남겨진<br/><em>세계의 기록.</em></h1>
          <p className="lead">이곳은 세계의 역사와 질서, 수많은 집단과 인물들의 흔적을 보관하는 기록 보관소입니다.</p>
          <button className="enter-button" onClick={() => navigate('world')}>기록 열람하기 <ArrowDownRight size={17}/></button>
        </div>
        <div className="landing-art" aria-label="안개에 잠긴 고성의 실루엣">
          <div className="moon" /><div className="mountain mountain-back" /><div className="castle"><i/><i/><i/><b/></div><div className="mountain mountain-front" />
          <div className="art-caption">FIG. 01 — THE FORGOTTEN DOMAIN</div>
        </div>
        <div className="landing-foot"><span>EST. UNKNOWN</span><span>ALL RECORDS ARE FRAGMENTARY</span><span>VOL. I</span></div>
      </section> : <section className="archive-view view-enter">
        <div className="section-heading">
          <div className="breadcrumb"><button onClick={() => navigate('home')}>ARCHIVE</button><ChevronRight size={12}/><span>{current.en}</span>{entry && <><ChevronRight size={12}/><span>{entry}</span></>}</div>
          <div className="heading-row"><div><p className="kicker">{current.en} / RECORDS</p><h1>{entry || current.label}</h1><p className="section-intro">{entry ? '아직 기록이 봉인되어 있거나, 기록관의 검토를 기다리고 있습니다.' : current.intro}</p></div><div className="section-seal">{React.createElement(current.icon, {size:30, strokeWidth:1})}<span>DAKPAN<br/>ARCHIVE</span></div></div>
        </div>
        {!entry ? <div className="entry-grid">{current.entries.map((name, index) => <button className="entry-card" key={name} onClick={() => openEntry(name)}><span className="entry-number">RECORD / {String(index + 1).padStart(2, '0')}</span><strong>{name}</strong><span className="entry-bottom">기록 열람 <ArrowDownRight size={15}/></span></button>)}</div> : <div className="empty-record"><FileText size={28} strokeWidth={1}/><span className="eyebrow">RECORD UNDER PRESERVATION</span><h2>아직 기록이 작성되지 않았습니다.</h2><p>이 항목의 내용은 추후 세계관 기록과 함께 추가됩니다.</p><button className="back-button" onClick={goBack}><ArrowLeft size={15}/> 목록으로 돌아가기</button></div>}
        {!entry && <div className="section-foot"><span>INDEX / {Object.keys(sections).indexOf(active) + 1}.0</span><span>SELECT A RECORD TO CONTINUE <ArrowDownRight size={13}/></span></div>}
      </section>}
    </main>
    <footer className="site-footer"><span>© DAKPAN ARCHIVE</span><span>THE TRUTH IS BURIED IN THE DARK.</span><span>기록은 계속된다.</span></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);