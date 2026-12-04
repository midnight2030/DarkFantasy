import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, Menu, X, ChevronRight, BookOpen, Users, Map, ScrollText, ClipboardList, Scale } from 'lucide-react';
import './style.css';

const sections = {
  world: { label: '세계관', en: 'THE WORLD', icon: BookOpen, intro: '검은 태양 아래 무너져 내린 세계의 기원과 오래된 역사.', entries: ['세계의 기원', '검은 태양', '역사의 단편', '마법과 심연', '종족과 존재'] },
  regions: { label: '지역', en: 'REGIONS', icon: Map, intro: '폐허가 된 왕국과 잊힌 성소, 아직 이름 붙지 않은 땅.', entries: ['멸망한 왕도', '잿빛 황야', '검은 숲', '침묵의 성소', '심연의 경계'] },
  people: { label: '인물', en: 'CHARACTERS', icon: Users, intro: '저마다의 욕망과 저주를 품고 살아가는 이들의 기록.', entries: ['주요 인물', '마법사', '왕과 귀족', '이단자와 추방자', '기록되지 않은 자'] },
  stories: { label: '이야기', en: 'CHRONICLES', icon: ScrollText, intro: '세계 곳곳에 흩어진 비극과 전설, 아직 끝나지 않은 이야기.', entries: ['오래된 전설', '몰락의 기록', '금서의 단편', '생존자의 증언'] },
  roster: { label: '명부', en: 'THE REGISTER', icon: ClipboardList, intro: '이 세계에 이름을 남긴 존재들의 명부.', entries: ['인물 명부', '가문과 혈통', '세력과 집단', '생사 불명자'] },
  rules: { label: '규칙', en: 'THE LAWS', icon: Scale, intro: '이 세계를 움직이는 질서와 금기, 그리고 오래된 법칙.', entries: ['세계의 법칙', '마법의 대가', '금기와 맹약', '세력 간 규율'] }
};

function App() {
  const [active, setActive] = useState('home');
  const [entry, setEntry] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const current = sections[active];
  const navigate = (key) => { setActive(key); setEntry(null); setMobileOpen(false); };
  return <div className="site-shell">
    <header className="topbar">
      <button className="brand" onClick={() => navigate('home')} aria-label="묵시록 홈">
        <img className="brand-logo" src="https://raw.githubusercontent.com/midnight2030/DarkFantasy/main/muksirok-logo.webp" alt="묵시록" />
      </button>
      <nav className={mobileOpen ? 'main-nav open' : 'main-nav'} aria-label="주요 메뉴">
        {Object.entries(sections).map(([key, item]) => <button key={key} className={active === key ? 'nav-link active' : 'nav-link'} onClick={() => navigate(key)}>{item.label}</button>)}
      </nav>
      <button className="login-button" onClick={() => navigate('roster')}>로그인</button>
      <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="메뉴 열기">{mobileOpen ? <X/> : <Menu/>}</button>
    </header>
    <main>
      {active === 'home' ? <section className="hero view-enter">
        <div className="hero-art" aria-hidden="true">
          <div className="blood-sky"/><div className="black-sun"/><div className="distant-ridge"/><div className="ruined-bridge"/><div className="dark-cathedral"><i/><i/><i/><b/></div><div className="foreground"/>
        </div>
        <div className="hero-vignette"/>
        <div className="hero-copy">
          <h1>검은 태양이 떠오른 세계</h1>
          <div className="ornament">◇</div>
          <p className="hero-description">빛이 사라지고, 세상은 서서히 무너져 갔다.</p>
          <button className="hero-button" onClick={() => navigate('world')}>세계관 읽기 <ChevronRight size={15}/></button>
        </div>
      </section> : <section className="archive-view view-enter">
        <div className="archive-backdrop"/>
        <div className="breadcrumb"><button onClick={() => navigate('home')}>묵시록</button><ChevronRight size={12}/><span>{current.en}</span>{entry && <><ChevronRight size={12}/><span>{entry}</span></>}</div>
        <div className="section-heading"><div><p className="section-kicker">{current.en} / RECORDS</p><h1>{entry || current.label}</h1><p>{entry ? '이 기록은 아직 봉인되어 있거나 기록관의 검토를 기다리고 있습니다.' : current.intro}</p></div><div className="section-sigil">{React.createElement(current.icon,{size:30,strokeWidth:1})}</div></div>
        {!entry ? <div className="entry-grid">{current.entries.map((name,index)=><button className="entry-card" key={name} onClick={()=>setEntry(name)}><span>RECORD / {String(index+1).padStart(2,'0')}</span><strong>{name}</strong><small>기록 열람 <ArrowRight size={13}/></small></button>)}</div> : <div className="empty-record"><span>RECORD UNDER PRESERVATION</span><h2>아직 기록이 작성되지 않았습니다.</h2><p>이 항목의 내용은 추후 세계관 기록과 함께 추가됩니다.</p><button onClick={()=>setEntry(null)}>목록으로 돌아가기</button></div>}
      </section>}
    </main>
    {active !== 'home' && <footer className="site-footer"><span>© MUKSIROK — DARK FANTASY</span><span>THE SUN HAS FORGOTTEN US.</span><span>기록은 계속된다.</span></footer>}
  </div>;
}
createRoot(document.getElementById('root')).render(<App />);
