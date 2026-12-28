import React, { useState } from 'react';
import { PETS, TIERS, USER } from './data.js';
import './styles.css';

const Paw = () => (
  <svg className="paw-mark" viewBox="0 0 40 40" fill="#7D4528">
    <ellipse cx="20" cy="28" rx="9.5" ry="8"/>
    <circle cx="8" cy="17" r="4.2"/><circle cx="15.5" cy="10.5" r="4.2"/>
    <circle cx="24.5" cy="10.5" r="4.2"/><circle cx="32" cy="17" r="4.2"/>
  </svg>
);
const StatusIcons = () => (
  <div className="status-icons">
    <svg width="17" height="13" viewBox="0 0 17 13" fill="#4A2E1F"><rect x="0" y="9" width="3" height="4" rx="1"/><rect x="4.5" y="6" width="3" height="7" rx="1"/><rect x="9" y="3" width="3" height="10" rx="1"/><rect x="13.5" y="0" width="3" height="13" rx="1"/></svg>
    <svg width="16" height="13" viewBox="0 0 16 13" fill="none" stroke="#4A2E1F" strokeWidth="1.8" strokeLinecap="round"><path d="M1 4.5a10 10 0 0 1 14 0"/><path d="M3.8 7.5a6 6 0 0 1 8.4 0"/><circle cx="8" cy="11" r="1.2" fill="#4A2E1F" stroke="none"/></svg>
    <svg width="24" height="13" viewBox="0 0 24 13"><rect x="0.8" y="0.8" width="20" height="11.4" rx="3" fill="none" stroke="#4A2E1F" strokeWidth="1.6"/><rect x="2.8" y="2.8" width="16" height="7.4" rx="1.6" fill="#4A2E1F"/><rect x="21.5" y="4" width="2" height="5" rx="1" fill="#4A2E1F"/></svg>
  </div>
);
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
    <circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>
  </svg>
);
const FilterIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.4"/><circle cx="8" cy="17" r="2.4"/>
  </svg>
);
const BellIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 16v-5a6 6 0 1 1 12 0v5l1.6 2.2H4.4L6 16z"/><path d="M10 20.2a2 2 0 0 0 4 0"/>
  </svg>
);
const HeartIcon = () => (
  <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
    <path d="M12 20.9s-7.4-4.6-9.3-9.1C1 8.3 3 4.8 6.5 4.8c2 0 3.9 1.1 4.7 2.8.8-1.7 2.7-2.8 4.7-2.8 3.5 0 5.5 3.5 3.8 7C18.1 16.3 12 20.9 12 20.9z"/>
  </svg>
);
const MenuIcon = ({ name }) => {
  const p = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (name === 'heart') return <svg {...p}><path d="M12 20.5s-7-4.4-8.9-8.8C1.4 8.4 3.3 5.2 6.5 5.2c1.9 0 3.7 1.1 4.5 2.7.8-1.6 2.6-2.7 4.5-2.7 3.2 0 5.1 3.2 3.4 6.5-1.9 4.4-8.9 8.8-8.9 8.8z"/></svg>;
  if (name === 'record') return <svg {...p}><path d="M8.5 6.5h11M8.5 12h11M8.5 17.5h11"/><circle cx="4.4" cy="6.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="4.4" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="4.4" cy="17.5" r="1.2" fill="currentColor" stroke="none"/></svg>;
  if (name === 'bell') return <BellIcon/>;
  if (name === 'device') return <svg {...p}><rect x="5.5" y="5.5" width="13" height="13" rx="3.4"/><circle cx="12" cy="12" r="2.4"/><path d="M9 2.8v2.4M15 2.8v2.4M9 18.8v2.4M15 18.8v2.4M2.8 9h2.4M2.8 15h2.4M18.8 9h2.4M18.8 15h2.4"/></svg>;
  return <svg {...p}><circle cx="12" cy="12" r="8.6"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.7 2.2c-.8.5-1.3 1-1.3 1.9"/><circle cx="12" cy="16.4" r="1" fill="currentColor" stroke="none"/></svg>;
};
const TabIcon = ({ name }) => {
  if (name === 'discover') return <svg viewBox="0 0 24 24"><ellipse cx="12" cy="16" rx="5" ry="4"/><circle cx="5" cy="10" r="2"/><circle cx="9.5" cy="6.5" r="2"/><circle cx="14.5" cy="6.5" r="2"/><circle cx="19" cy="10" r="2"/></svg>;
  if (name === 'feed') return <svg viewBox="0 0 24 24"><path d="M4 4h16v13H10l-6 4z"/></svg>;
  return <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0z"/></svg>;
};

export default function App() {
  const [page, setPage] = useState(() => window.location.hash.slice(1) || 'discover');
  const [petId, setPetId] = useState('orange');
  const [tierId, setTierId] = useState('high');
  const [filter, setFilter] = useState('all');
  const [feedFilter, setFeedFilter] = useState('all');
  const [favorites, setFavorites] = useState([]);
  const [msg, setMsg] = useState('');

  const pet = PETS.find(p => p.id === petId) || PETS[0];
  const tier = TIERS.find(t => t.id === tierId) || TIERS[2];
  const isSub = ['detail', 'tiers', 'success', 'petdevice'].includes(page);
  const navTab = page === 'feed' ? 'feed' : page === 'mine' ? 'mine' : 'discover';

  const go = (p, text) => {
    setPage(p);
    window.location.hash = p;
    if (text) { setMsg(text); clearTimeout(go._t); go._t = setTimeout(() => setMsg(''), 1700); }
  };
  const toggleFav = id => setFavorites(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id]);
  const openPet = id => { setPetId(id); go('detail'); };

  const list = PETS.filter(p => filter === 'all' || p.type === filter);
  const feedList = PETS.filter(p => feedFilter === 'all' || p.id === feedFilter);

  return (
    <div className="phone">
      <div className="panel">
        <div className="top-zone">
          <div className="statusbar"><span>9:41</span><StatusIcons/></div>
          <img className="peek-img" src="/assets/peek-plush.png" alt=""/>
          <div className="top-divider"/>
        </div>

        <div className="content" key={page}>
        {/* ① 遇见毛孩 */}
        {page === 'discover' && <>
          <div className="head"><div className="h1"><Paw/>遇见毛孩</div><button className="icon-btn" onClick={() => go('feed')} aria-label="搜索"><SearchIcon/></button></div>
          <div className="chips">
            {[['all','全部'],['cat','猫咪'],['dog','狗狗']].map(([k,label]) =>
              <button key={k} className={'chip' + (filter === k ? ' on' : '')} onClick={() => setFilter(k)}>{label}</button>
            )}
            <button className="chip filter" onClick={() => go('feed')} aria-label="筛选"><FilterIcon/></button>
          </div>
          <div className="grid">
            {list.map(p => <div className="wavy pet-card" key={p.id} onClick={() => openPet(p.id)}>
              <div className="photo-box">
                <img src={p.photo} alt={p.name}/>
                <button className={'heart-btn' + (favorites.includes(p.id) ? '' : ' off')}
                  onClick={e => { e.stopPropagation(); toggleFav(p.id); }} aria-label="收藏"><HeartIcon/></button>
              </div>
              <div className="pet-meta">
                <div className="pet-row"><span className="pet-name">{p.name}</span><span className="sex">{p.sex}</span><span className="age">{p.age}</span></div>
                <div className="shelter">⌂ {p.shelter}</div>
              </div>
            </div>)}
          </div>
        </>}

        {/* ② 毛孩档案 */}
        {page === 'detail' && <>
          <div className="back-row"><button className="back-btn" onClick={() => go('discover')}>‹</button><span className="page-title">{pet.name}的档案</span></div>
          <div className="wavy hero">
            <div className="photo-box"><img src={pet.photo} alt={pet.name}/>
              <button className={'heart-btn' + (favorites.includes(pet.id) ? '' : ' off')} onClick={() => toggleFav(pet.id)} aria-label="收藏"><HeartIcon/></button>
            </div>
          </div>
          <div className="wavy detail-info">
            <div className="d-name">{pet.name}<span className="sex">{pet.sex}</span></div>
            <div className="d-sub">⌂ {pet.shelter}</div>
            <div className="pills">
              <div className="pill"><b>{pet.age}</b><span>年龄</span></div>
              <div className="pill"><b>{pet.sex === '♂' ? '弟弟' : '妹妹'}</b><span>性别</span></div>
              <div className="pill"><b>{pet.health[0]}</b><span>健康</span></div>
            </div>
            <div className="d-desc">{pet.desc}</div>
          </div>
          <div className="sec-title">近期动态<small>基地更新</small></div>
          {pet.updates.map((u, i) => <div className="wavy upd" key={i}>
            <img src={pet.photo} alt=""/>
            <div><div className="upd-date">{u.date}</div><div className="upd-text">{u.text}</div></div>
          </div>)}
        </>}

        {/* ③ 认养选档 */}
        {page === 'tiers' && <>
          <div className="back-row"><button className="back-btn" onClick={() => go('detail')}>‹</button><span className="page-title">云收养{pet.name}</span></div>
          {TIERS.map(t => <button className={'wavy tier' + (tierId === t.id ? ' sel' : '')} key={t.id}
            onClick={() => setTierId(t.id)}>
            {t.gift && <span className="ribbon">♥ 赠桌宠</span>}
            <div className="tier-h"><b>{t.name}</b><span>¥{t.price}<small>/月</small></span></div>
            <p>{t.desc}</p>
            <div className="perks">{t.perks.map(k => <span className={'perk' + (t.gift && k === '专属桌宠' ? ' gift' : '')} key={k}>{k}</span>)}</div>
          </button>)}
          <div className="notice">月费专款用于{pet.name}的口粮与照护，认养后可随时查看基地上传的状态与影像</div>
        </>}

        {/* ④ 认养成功 */}
        {page === 'success' && <>
          <div className="head"><div className="h1" style={{fontSize:'30px',width:'100%',justifyContent:'center'}}>认养成功</div></div>
          <div className="wavy success-hero">
            <span className="success-badge">♥ 已认养</span>
            <div className="round-photo"><img src={pet.photo} alt={pet.name}/></div>
            <div className="success-title">谢谢你给{pet.name}一个家</div>
          </div>
          <div className="wavy success-info">
            <div className="info-row"><span>🐾 认养方案</span><span>{tier.name}</span></div>
            <div className="info-row"><span>🐾 月费</span><span className="price">¥{tier.price}/月</span></div>
            <div className="info-row"><span>🐾 费用去向</span><span>专款用于{pet.name}的口粮与照护</span></div>
          </div>
          <div className="notice">{tier.gift ? '专属毛绒桌宠已安排寄出，绑定后同步' + pet.name + '每日状态' : '已开通电子档案，可在「动态」查看' + pet.name + '的近况'}</div>
        </>}

        {/* ⑤ 桌宠 */}
        {page === 'petdevice' && <>
          <div className="head"><div className="h1" style={{justifyContent:'center',width:'100%'}}>{pet.name}的小桌宠</div></div>
          <div className="device">
            <div className="device-round"><img src={pet.photo} alt={pet.name}/><b>{pet.name}的桌宠</b><span>今天很开心，谢谢你来看我～</span></div>
            <div className="device-label">ESP32 毛绒桌宠 · 实时同步</div>
          </div>
          <div className="device-acts">
            {['摸摸头','打招呼','远程投喂'].map(a => <button className="dbtn" key={a}
              onClick={() => go('petdevice', pet.name + '：' + a + ' 成功 🐾')}>{a}</button>)}
          </div>
          <div className="sec-title">最新状态<small>基地同步</small></div>
          <div className="wavy upd"><img src={pet.photo} alt=""/><div>
            <div className="upd-date">今天 14:30</div><div className="upd-text">{pet.name}今天晒了太阳，体重 4.2kg</div>
          </div></div>
          <div className="wavy upd"><img src={pet.photo} alt=""/><div>
            <div className="upd-date">新照片 · 刚刚</div><div className="upd-text">基地上传了{pet.name}的新照片，点击查看 →</div>
          </div></div>
        </>}

        {/* ⑥ 动态 */}
        {page === 'feed' && <>
          <div className="head"><div className="h1">收养动态</div><button className="icon-btn" onClick={() => go('feed', '暂无新通知')} aria-label="通知"><BellIcon/></button></div>
          <div className="avatars">
            <button className={'av' + (feedFilter === 'all' ? ' on' : '')} onClick={() => setFeedFilter('all')}>
              <span className="av-all"><Paw/></span><span>全部</span></button>
            {PETS.map(p => <button className={'av' + (feedFilter === p.id ? ' on' : '')} key={p.id} onClick={() => setFeedFilter(p.id)}>
              <img src={p.photo} alt={p.name}/><span>{p.name}</span></button>)}
          </div>
          {feedList.map((p, idx) => <div className="wavy feed" key={p.id}>
            <div className="feed-top"><img src={p.photo} alt=""/><div><b>{p.name}</b><small>{p.updates[0]?.date || '今天'}</small></div></div>
            <div className="feed-txt">{p.updates[0]?.text || p.desc}</div>
            <div className="feed-media"><img src={p.photo} alt=""/>{idx % 2 === 0 && <span className="play">▶</span>}</div>
            <div className="feed-foot"><span>♥ {126 - idx * 9}</span><span>💬 {28 - idx * 3}</span></div>
          </div>)}
        </>}

        {/* ⑦ 我的 */}
        {page === 'mine' && <>
          <div className="profile"><img src={PETS[0].photo} alt=""/><div><b>{USER.name}</b><small>已陪伴 {USER.days} 天 · {USER.shelter}</small></div></div>
          <div className="wavy" style={{marginBottom:'14px'}}>
            <div className="sec-title" style={{margin:'0 0 6px'}}>我的云收养<span style={{marginLeft:'auto',fontSize:'13px',color:'var(--muted)'}}>›</span></div>
            <div className="mine-pets">
              {[PETS[1], PETS[2]].map((p,i) => <button className="mine-pet" key={p.id} onClick={() => go('petdevice')}>
                <img src={p.photo} alt={p.name}/><b>{p.name}</b><span>已陪伴 {i ? 42 : 68} 天</span></button>)}
            </div>
          </div>
          <div className="wavy menu">
            {[['heart','我的收藏'],['record','收养记录'],['bell','消息通知'],['device','桌宠绑定'],['help','帮助与反馈']].map(([id,label],i) =>
              <div className="menu-row" key={id} onClick={() => i === 3 ? go('petdevice') : go('feed', label)}><span className="mrow-ic"><MenuIcon name={id}/></span>{label}<span className="arr">›</span></div>)}
          </div>
        </>}
      </div>

        {/* 子页面底部主按钮 */}
        {isSub && <div className="subbar">
          {page === 'detail' && <button className="cta" onClick={() => go('tiers')}>🐾 云收养{pet.name}</button>}
          {page === 'tiers' && <button className="cta" onClick={() => go('success', '认养成功 · ' + tier.name + ' ¥' + tier.price + '/月')}>确认认养 · ¥{tier.price}/月</button>}
          {page === 'success' && <button className="cta" onClick={() => go('petdevice')}>去看看{pet.name}的小桌宠</button>}
          {page === 'petdevice' && <button className="cta" onClick={() => go('feed')}>查看{pet.name}的最新动态</button>}
        </div>}

        {/* 主导航：真实组件，选中态随页面变化 */}
        {!isSub && <nav className="tabbar">
          {[['discover','遇见'],['feed','动态'],['mine','我的']].map(([id,label]) =>
            <button key={id} className={'tab' + (navTab === id ? ' on' : '')} onClick={() => go(id)}>
              <span className="ic"><TabIcon name={id}/></span><span>{label}</span>
            </button>)}
        </nav>}
      </div>
      <div className={'toast' + (msg ? ' show' : '')}>{msg}</div>
    </div>
  );
}
