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
// Decorative regions from the 1774 × 887 design sheet, scaled to the container.
function Patch({ box: [x, y, w, h], className = '' }) {
  return <div aria-hidden="true" className={'patch ' + className} style={{
    aspectRatio: w / h, backgroundSize: 177400 / w + '% auto',
    backgroundPosition: (100 * x / (1774 - w)) + '% ' + (100 * y / (887 - h)) + '%'
  }}/>
}
const headers = {
  discover: [12,0,425,124],
  feed: [894,0,425,119], mine: [1338,0,425,256]
}
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
    <circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>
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
  if (name === 'privacy') return <svg {...p}><path d="M12 2L3 6v6q0 6 9 10 9-4 9-10V6zM8 12l3 3 5-6"/></svg>;
  if (name === 'device') return <svg {...p}><rect x="5.5" y="5.5" width="13" height="13" rx="3.4"/><circle cx="12" cy="12" r="2.4"/><path d="M9 2.8v2.4M15 2.8v2.4M9 18.8v2.4M15 18.8v2.4M2.8 9h2.4M2.8 15h2.4M18.8 9h2.4M18.8 15h2.4"/></svg>;
  return <svg {...p}><circle cx="12" cy="12" r="8.6"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.7 2.2c-.8.5-1.3 1-1.3 1.9"/><circle cx="12" cy="16.4" r="1" fill="currentColor" stroke="none"/></svg>;
};
const TabIcon = ({ name }) => {
  if (name === 'discover') return <svg viewBox="0 0 24 24"><ellipse cx="12" cy="16" rx="5" ry="4"/><circle cx="5" cy="10" r="2"/><circle cx="9.5" cy="6.5" r="2"/><circle cx="14.5" cy="6.5" r="2"/><circle cx="19" cy="10" r="2"/></svg>;
  if (name === 'feed') return <svg viewBox="0 0 24 24"><path d="M6 18Q2 16 2 11a10 8 0 1 1 10 8l-7 2z"/><path stroke="var(--cream)" d="M8 11h.2m3.8 0h.2m3.8 0h.2"/></svg>;
  return <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0z"/></svg>;
};

function PetAlbum({ pet }) {
  const dialog = React.useRef(null);
  const [selected, select] = useState(0);
  const items = [{src: pet.photo}, ...(pet.media || [])];
  const renderItem = (item, full) => {
    if (item.video) return full
      ? <video controls playsInline src={item.video} poster={item.poster}/>
      : <span className="video-cover" style={{backgroundImage: item.poster && `url(${item.poster})`}}>▶</span>;
    return item.box ? <Patch box={item.box}/> : <img src={item.src} alt={pet.name}/>;
  };
  return <section className="album">
    <h2 className="sec-title">影像相册</h2>
    <div className="album-grid">
      {items.map((item, i) => <button key={i} aria-label={`查看${pet.name}的${item.video ? '视频' : '照片'} ${i+1}`}
        onClick={() => { select(i); dialog.current.showModal(); }}>
        {renderItem(item, false)}
      </button>)}
    </div>
    <dialog ref={dialog} aria-label={pet.name + '的相册'} onClose={() => dialog.current.querySelector('video')?.pause()}>
      {renderItem(items[selected], true)}
      <button className="album-close" onClick={() => dialog.current.close()} aria-label="关闭相册">×</button>
    </dialog>
  </section>;
}

export default function App() {
  const [page, setPage] = useState(() => window.location.hash.slice(1) || 'discover');
  const [petId, setPetId] = useState('orange');
  const [tierId, setTierId] = useState('high');
  const [filter, setFilter] = useState('all');
  const [feedFilter, setFeedFilter] = useState('all');
  const [adoptedIds, setAdoptedIds] = useState(['white', 'black']);
  React.useEffect(() => {
    const sync = () => setPage(location.hash.slice(1) || 'discover');
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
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
  const adopted = PETS.filter(p => adoptedIds.includes(p.id));
  const showPetFilters = adopted.length > 1;
  const feedList = !showPetFilters ? adopted : adopted.filter(p => feedFilter === 'all' || p.id === feedFilter);

  return (
    <div className={'phone ' + page}>
      {page === "mine" && <div className="profile"><b>{USER.name} ✎</b></div>}
      {page !== "detail" && <Patch className="masthead" box={headers[page] || headers.discover}/>}
      <div className="panel">
        <div className="content" key={page}>
        {/* ① 遇见毛孩 */}
        {page === 'discover' && <>
          <div className="head"><div className="h1"><Paw/>毛孩子档案</div><button className="icon-btn" onClick={() => go('feed')} aria-label="搜索"><SearchIcon/></button></div>
          <div className="chips">
            {[['all','全部'],['cat','猫咪'],['dog','狗狗']].map(([k,label]) =>
              <button key={k} className={'chip' + (filter === k ? ' on' : '')} onClick={() => setFilter(k)}>{label}</button>
            )}
          </div>
          <div className="grid">
            {list.map(p => <div className="wavy pet-card" key={p.id} onClick={() => openPet(p.id)}>
              <div className="photo-box">
                <img src={p.photo} alt={p.name}/>
                <button className={'heart-btn' + (favorites.includes(p.id) ? '' : ' off')}
                  onClick={e => { e.stopPropagation(); toggleFav(p.id); }} aria-label="收藏"><HeartIcon/></button>
              </div>
              <div className="pet-meta">
                <div className="pet-row"><span className="pet-name">{p.name}</span><span className="age">{p.age}</span></div>
              </div>
            </div>)}
          </div>
        </>}

        {/* ② 毛孩档案 */}
        {page === 'detail' && <>
          <div className="hero">
            <div className="photo-box">
              <img src={pet.photo} alt={pet.name}/>
              <button className="back-btn" aria-label="返回" onClick={() => go('discover')}>‹</button>
              <button className={'heart-btn' + (favorites.includes(pet.id) ? '' : ' off')} onClick={() => toggleFav(pet.id)} aria-label="收藏"><HeartIcon/></button>
            </div>
          </div>
          <div className="detail-info">
            <div className="d-name">{pet.name}<span className="sex">{pet.sex}</span></div>
            <div className="d-sub">⌂ {pet.shelter}</div>
            <div className="pills">
              <div className="pill"><b>{pet.age}</b><span>年龄</span></div>
              <div className="pill"><b>{pet.sex === '♂' ? '弟弟' : '妹妹'}</b><span>性别</span></div>
              <div className="pill"><b>{pet.health.find(h => h.includes('绝育')) || '未知'}</b><span>绝育</span></div>
            </div>
            <div className="d-desc">{pet.desc}</div>
          </div>
          <PetAlbum key={pet.id} pet={pet}/>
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
          <div className="head success-head">
            <h1>认养成功</h1>
            <button className="chip" onClick={() => go('discover')}>完成</button>
          </div>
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
          {showPetFilters && <div className="avatars">
            <button className={'av' + (feedFilter === 'all' ? ' on' : '')} onClick={() => setFeedFilter('all')}>
              <span className="av-all"><Paw/></span><span>全部</span></button>
            {adopted.map(p => <button className={'av' + (feedFilter === p.id ? ' on' : '')} key={p.id} onClick={() => setFeedFilter(p.id)}>
              <img src={p.photo} alt={p.name}/><span>{p.name}</span></button>)}
          </div>}
          {feedList.map((p, idx) => <div className="feed" key={p.id}>
            <div className="feed-top"><img src={p.photo} alt=""/><div><b>{p.name}</b><small>{p.updates[0]?.date || '今天'}</small></div></div>
            <div className="feed-txt">{p.updates[0]?.text || p.desc}</div>
            <div className="feed-media">{p.id === 'white' ? <Patch box={[918,370,377,182]}/> :
              p.id === 'black' ? <Patch box={[918,676,377,84]}/> : <img src={p.photo} alt=""/>}</div>
            <div className="feed-foot"><span>♥ {126 - idx * 9}</span><span>◯ {28 - idx * 3}</span></div>
          </div>)}
        </>}

        {/* ⑦ 我的 */}
        {page === 'mine' && <>
          <div className="wavy family">
            <div className="sec-title"><Paw/>我的云收养<span>›</span></div>
            <div className="mine-pets">
              {adopted.map((p,i) => <button className="mine-pet" key={p.id} onClick={() => { setPetId(p.id); go('petdevice'); }}>
                <img src={p.photo} alt={p.name}/><b>{p.name}</b><span>已陪伴 {p.id === 'white' ? 68 : p.id === 'black' ? 42 : 1} 天</span></button>)}
            </div>
          </div>
          <div className="wavy menu">
            {[['heart','我的收藏'],['record','收养记录'],['bell','消息通知'],['privacy','隐私设置'],['help','帮助与反馈']].map(([id,label],i) =>
              <div className="menu-row" key={id} onClick={() => go('mine', label)}><span className="mrow-ic"><MenuIcon name={id}/></span>{label}<span className="arr">›</span></div>)}
          </div>
        </>}
      </div>

        {/* 子页面底部主按钮 */}
        {isSub && <div className="subbar">
          {page === 'detail' && <button className="cta" onClick={() => go('tiers')}><Paw/> 云收养{pet.name}</button>}
          {page === 'tiers' && <button className="cta" onClick={() => { setAdoptedIds(ids => [...new Set([...ids, pet.id])]); go('success', '认养成功 · ' + tier.name + ' ¥' + tier.price + '/月'); }}>确认认养 · ¥{tier.price}/月</button>}
          {page === 'success' && <button className="cta" onClick={() => go('petdevice')}>去看看{pet.name}的小桌宠</button>}
          {page === 'petdevice' && <button className="cta" onClick={() => { setFeedFilter(pet.id); go('feed'); }}>查看{pet.name}的最新动态</button>}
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
