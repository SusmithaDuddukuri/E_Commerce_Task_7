import React, { useMemo, useState } from 'react';
import './index.css';

const products = [
  ['LM-1048','Luna Ceramic Set','Home','$68','42','LC','+18%'],
  ['LM-1037','Aster Carryall','Accessories','$124','18','AC','+11%'],
  ['LM-1029','Mori Desk Lamp','Living','$96','27','ML','+7%'],
  ['LM-1018','Sora Knit Cardigan','Apparel','$84','9','SK','-3%']
];
const orders = [
  ['#48192','Maya Collins','Luna Ceramic Set','$136.00','Packing','8 min ago'],
  ['#48191','Ethan Brooks','Aster Carryall','$248.00','Shipped','21 min ago'],
  ['#48190','Nora Patel','Mori Desk Lamp','$96.00','Paid','34 min ago'],
  ['#48189','Leo Martin','Sora Knit Cardigan','$84.00','Delivered','1 hr ago']
];
const nav = ['Overview','Orders','Catalog','Customers','Insights'];

function Icon({type}){
  const p={
    search:<><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></>,
    bell:<><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    chart:<><path d="M5 19V9"/><path d="M12 19V5"/><path d="M19 19v-7"/></>,
    bag:<><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/></>,
    user:<><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.2 3.2-5 7-5s6.2 1.8 7 5"/></>,
    plus:<><path d="M12 5v14"/><path d="M5 12h14"/></>,
    arrow:<><path d="M5 12h13"/><path d="m13 6 6 6-6 6"/></>,
    box:<><path d="m4 7 8-4 8 4-8 4-8-4Z"/><path d="M4 7v10l8 4 8-4V7"/><path d="M12 11v10"/></>,
    spark:<><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/></>,
    check:<path d="m5 12 4 4L19 6"/>,
    more:<><circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/></>
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{p[type]||p.spark}</svg>
}
function Brand(){return <span className="brand-mark"><i/><i/><i/></span>}

export default function App(){
  const [active,setActive]=useState('Overview');
  const [query,setQuery]=useState('');
  const [night,setNight]=useState(false);
  const [notice,setNotice]=useState('');
  const [rows,setRows]=useState(orders);
  const filtered=useMemo(()=>products.filter(p=>p.join(' ').toLowerCase().includes(query.toLowerCase())),[query]);
  const notify=m=>{setNotice(m);clearTimeout(window.__lm);window.__lm=setTimeout(()=>setNotice(''),2400)};
  const cycle=id=>{setRows(r=>r.map(o=>{if(o[0]!==id)return o;const s=['Paid','Packing','Shipped','Delivered'];const n=(s.indexOf(o[4])+1)%s.length;return [...o.slice(0,4),s[n],o[5]]}));notify('Order status updated')};
  return <div className={night?'site night':'site'}>
    <header className="nav">
      <button className="logo" onClick={()=>setActive('Overview')}><Brand/><strong>Luma<span>Merce</span></strong></button>
      <div className="links">{nav.map(n=><button className={active===n?'on':''} key={n} onClick={()=>setActive(n)}>{n}</button>)}</div>
      <div className="actions"><label className="search"><Icon type="search"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products, orders..."/><kbd>⌘K</kbd></label><button className="circle" onClick={()=>notify('You are all caught up')}><Icon type="bell"/></button><button className="person" onClick={()=>notify('Account menu opened')}>SD</button></div>
    </header>
    <main>
      <section className="hero"><div><div className="eyebrow"><b/> STORE HEALTHY</div><h1>{active==='Overview'?<>Good afternoon, <em>Susmitha.</em></>:active}</h1><p>{active==='Overview'?'A calm, clear view of what is moving your store today.':`Stay on top of ${active.toLowerCase()} with a focused workspace.`}</p></div><div className="hero-buttons"><button onClick={()=>notify('Report is ready')} className="ghost"><Icon type="chart"/> Export report</button><button onClick={()=>notify('Product editor opened')} className="solid"><Icon type="plus"/> Add product</button></div></section>
      {active==='Overview'?<>
      <section className="metrics">{[['Today’s revenue','$18,426','+12.8%','chart'],['Orders','284','+8.4%','bag'],['Customers','1,892','+5.2%','user'],['Conversion','4.86%','+0.7%','spark']].map(x=><article className="metric" key={x[0]}><div className="metric-label">{x[0]}<span><Icon type={x[3]}/></span></div><strong>{x[1]}</strong><small><b>↗ {x[2]}</b> vs. last week</small></article>)}</section>
      <section className="columns"><article className="card revenue"><div className="card-head"><div><h2>Revenue</h2><p>Last 30 days</p></div><button onClick={()=>notify('Showing the last 30 days')}>30 days⌄</button></div><div className="graph"><div className="axis"><span>$24k</span><span>$18k</span><span>$12k</span><span>$6k</span><span>$0</span></div><svg viewBox="0 0 760 280" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopOpacity=".2"/><stop offset="1" stopOpacity="0"/></linearGradient></defs><path className="fill" d="M0 218C42 204 68 216 100 182S155 201 188 153S244 174 280 132S333 153 368 116S425 139 461 90S519 126 550 77S608 102 644 53S705 79 760 29V280H0Z"/><path className="stroke" d="M0 218C42 204 68 216 100 182S155 201 188 153S244 174 280 132S333 153 368 116S425 139 461 90S519 126 550 77S608 102 644 53S705 79 760 29"/></svg></div><div className="dates"><span>Aug 5</span><span>Aug 12</span><span>Aug 19</span><span>Aug 26</span><span>Sep 3</span></div></article>
      <article className="card goal"><div className="card-head"><div><h2>Monthly goal</h2><p>September target</p></div><button className="icon-only" onClick={()=>notify('Goal options opened')}><Icon type="more"/></button></div><div className="donut"><div><strong>78%</strong><small>of target</small></div></div><div className="goal-row"><span><b>$142.8k</b>achieved</span><span><b>$183k</b>target</span></div><button className="more-link" onClick={()=>notify('Goal details opened')}>View details <Icon type="arrow"/></button></article></section>
      <section className="columns lower"><article className="card"><div className="card-head"><div><h2>Recent orders</h2><p>Latest activity across your store</p></div><button className="more-link" onClick={()=>setActive('Orders')}>View all <Icon type="arrow"/></button></div><div className="order-table"><div className="tr th"><span>Order</span><span>Customer</span><span>Item</span><span>Total</span><span>Status</span></div>{rows.map(o=><div className="tr" key={o[0]}><b>{o[0]}</b><span>{o[1]}</span><span>{o[2]}</span><strong>{o[3]}</strong><button className={'status '+o[4].toLowerCase()} onClick={()=>cycle(o[0])}>{o[4]}</button></div>)}</div></article>
      <article className="card"><div className="card-head"><div><h2>Top products</h2><p>By revenue this week</p></div><button className="icon-only" onClick={()=>notify('Product options opened')}><Icon type="more"/></button></div><div className="products">{filtered.map(p=><div className="product" key={p[0]}><div className="art">{p[5]}</div><div className="product-name"><b>{p[1]}</b><small>{p[2]} · {p[4]} in stock</small></div><div className="price"><b>{p[3]}</b><small className={p[6][0]==='-'?'down':''}>{p[6]}</small></div></div>)}{!filtered.length&&<div className="empty">No matching products</div>}</div></article></section>
      </>:<section className="card workspace"><div className="workspace-icon"><Brand/></div><h2>{active} workspace</h2><p>Focused tools for your storefront, designed to keep everyday work simple and visible.</p><div className="quick">{[['Open workspace','box'],['Review activity','chart'],['Create record','plus']].map(q=><button key={q[0]} onClick={()=>notify(q[0]+' opened')}><span><Icon type={q[1]}/></span><b>{q[0]}</b><small>Continue <Icon type="arrow"/></small></button>)}</div></section>}
    </main>
    <footer><span>© 2026 LumaMerce</span><span>Store systems healthy</span><span>Synced just now</span></footer>
    <button className="theme" onClick={()=>setNight(!night)} aria-label="Switch theme">{night?'☼':'◐'}</button>
    {notice&&<div className="toast"><Icon type="check"/>{notice}</div>}
  </div>
}
