const roles={
 admin:{name:'Aarav',role:'Administrator',email:'admin@lumamerce.local',password:'LumaAdmin24',initials:'AR',nav:['Overview','Orders','Products','Collections','Customers','Insights'],permissions:['orderStatus','productWrite','stockWrite','customerWrite','export']},
 manager:{name:'Maya',role:'Store Manager',email:'manager@lumamerce.local',password:'LumaManager24',initials:'MY',nav:['Overview','Orders','Products','Collections','Customers'],permissions:['orderStatus','productWrite','stockWrite']},
 customer:{name:'Priya',role:'Customer',email:'customer@lumamerce.local',password:'LumaCustomer24',initials:'PS',nav:['Overview','Products','Collections','Wishlist','Orders'],permissions:['shop']}
};
function can(permission){return Boolean(currentRole&&roles[currentRole]?.permissions?.includes(permission))}
function visibleNotifications(){if(currentRole==='customer'){const c=currentCustomer();return notifications.filter(n=>n.audience?.includes('customer')&&(!n.customerEmail||n.customerEmail===c?.email))}return notifications.filter(n=>!n.audience||n.audience.includes(currentRole))}
function isNotificationRead(n){return Boolean(n.readBy?.[currentRole] ?? n.read)}
function markNotificationRead(n){n.readBy=n.readBy||{};n.readBy[currentRole]=true;saveSharedStoreState()}
function unreadCount(){return visibleNotifications().filter(n=>!isNotificationRead(n)).length}
const imageMap={
 'Aurora Pearl Drop Earrings':'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=88',
 'Serena Gold Hoop Earrings':'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=900&q=88',
 'Elara Tennis Bracelet':'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=88',
 'Mila Layered Necklace':'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=88',
 'Rosie Satin Handbag':'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=88',
 'Clara Mini Shoulder Bag':'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=88',
 'Amelia Wrap Dress':'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=88',
 'Iris Knit Co-ord':'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=88',
 'Sienna Heeled Sandals':'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=88',
 'Lily Rose Perfume':'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=88',
 'Nora Glow Skincare Set':'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=88',
 'Bella Silk Hair Bow':'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=88',
 'Celeste Oval Sunglasses':'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=88',
 'Vera Slim Watch':'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=88',
 'Daisy Charm Anklet':'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=900&q=88',
 'Grace Makeup Pouch':'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=88',
 'Amara Pearl Choker':'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=88',
 'Noelle Crystal Hair Clip':'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=88',
 'Elise Quilted Tote':'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=88',
 'Marina Pleated Skirt':'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=88',
 'Opal Charm Bracelet':'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=88',
 'Celine Ballet Flats':'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=88',
 'Rosewater Body Mist':'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=88',
 'Maeve Silk Scarf':'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=900&q=88'
};
const products=[
{id:'LM-2001',name:'Aurora Pearl Drop Earrings',category:'Jewellery',price:72,stock:34,sold:214,trend:24},
{id:'LM-2002',name:'Serena Gold Hoop Earrings',category:'Jewellery',price:58,stock:47,sold:189,trend:18},
{id:'LM-2003',name:'Elara Tennis Bracelet',category:'Jewellery',price:96,stock:16,sold:143,trend:21},
{id:'LM-2004',name:'Mila Layered Necklace',category:'Jewellery',price:84,stock:28,sold:172,trend:16},
{id:'LM-2005',name:'Rosie Satin Handbag',category:'Bags',price:118,stock:21,sold:132,trend:14},
{id:'LM-2006',name:'Clara Mini Shoulder Bag',category:'Bags',price:92,stock:12,sold:116,trend:19},
{id:'LM-2007',name:'Amelia Wrap Dress',category:'Fashion',price:129,stock:25,sold:154,trend:22},
{id:'LM-2008',name:'Iris Knit Co-ord',category:'Fashion',price:110,stock:18,sold:121,trend:11},
{id:'LM-2009',name:'Sienna Heeled Sandals',category:'Shoes',price:88,stock:31,sold:98,trend:9},
{id:'LM-2010',name:'Lily Rose Perfume',category:'Beauty',price:76,stock:39,sold:201,trend:27},
{id:'LM-2011',name:'Nora Glow Skincare Set',category:'Beauty',price:64,stock:22,sold:167,trend:20},
{id:'LM-2012',name:'Bella Silk Hair Bow',category:'Hair & Beauty',price:24,stock:55,sold:238,trend:31},
{id:'LM-2013',name:'Celeste Oval Sunglasses',category:'Accessories',price:69,stock:17,sold:129,trend:15},
{id:'LM-2014',name:'Vera Slim Watch',category:'Accessories',price:104,stock:14,sold:88,trend:13},
{id:'LM-2015',name:'Daisy Charm Anklet',category:'Jewellery',price:46,stock:33,sold:111,trend:12},
{id:'LM-2016',name:'Grace Makeup Pouch',category:'Beauty',price:38,stock:44,sold:145,trend:17},
{id:'LM-2017',name:'Amara Pearl Choker',category:'Jewellery',price:86,stock:26,sold:104,trend:23},
{id:'LM-2018',name:'Noelle Crystal Hair Clip',category:'Hair & Beauty',price:32,stock:41,sold:126,trend:26},
{id:'LM-2019',name:'Elise Quilted Tote',category:'Bags',price:124,stock:19,sold:91,trend:18},
{id:'LM-2020',name:'Marina Pleated Skirt',category:'Fashion',price:98,stock:27,sold:84,trend:16},
{id:'LM-2021',name:'Opal Charm Bracelet',category:'Jewellery',price:74,stock:36,sold:118,trend:21},
{id:'LM-2022',name:'Celine Ballet Flats',category:'Shoes',price:82,stock:23,sold:77,trend:14},
{id:'LM-2023',name:'Rosewater Body Mist',category:'Beauty',price:52,stock:38,sold:137,trend:24},
{id:'LM-2024',name:'Maeve Silk Scarf',category:'Accessories',price:61,stock:30,sold:68,trend:12},
{id:'LM-2025',name:'Layla Pendant Set',category:'Jewellery',price:92,stock:24,sold:73,trend:19},
{id:'LM-2026',name:'Camille Pearl Ring',category:'Jewellery',price:67,stock:31,sold:69,trend:17},
{id:'LM-2027',name:'Sage Crossbody Bag',category:'Bags',price:108,stock:22,sold:81,trend:20},
{id:'LM-2028',name:'Vivienne Blazer',category:'Fashion',price:142,stock:20,sold:76,trend:18},
{id:'LM-2029',name:'Avery Loafers',category:'Shoes',price:94,stock:26,sold:64,trend:15},
{id:'LM-2030',name:'Mia Strappy Heels',category:'Shoes',price:106,stock:19,sold:71,trend:21},
{id:'LM-2031',name:'Luna Hair Claw',category:'Hair & Beauty',price:18,stock:62,sold:184,trend:29},
{id:'LM-2032',name:'Sophie Satin Scrunchie',category:'Hair & Beauty',price:21,stock:58,sold:173,trend:25},
{id:'LM-2033',name:'Elise Pearl Hairband',category:'Hair & Beauty',price:29,stock:47,sold:98,trend:18},
{id:'LM-2034',name:'Clara Cat-Eye Frames',category:'Accessories',price:73,stock:25,sold:72,trend:16},
{id:'LM-2035',name:'Ivy Mini Crossbody',category:'Bags',price:89,stock:34,sold:87,trend:22},
{id:'LM-2036',name:'Iris Moon Studs',category:'Jewellery',price:54,stock:42,sold:83,trend:18},
{id:'LM-2037',name:'Nadine Rose Gold Cuff',category:'Jewellery',price:79,stock:29,sold:74,trend:20},
{id:'LM-2038',name:'Talia Woven Mini Bag',category:'Bags',price:96,stock:24,sold:66,trend:17},
{id:'LM-2039',name:'Monroe Soft Hobo',category:'Bags',price:132,stock:18,sold:58,trend:15},
{id:'LM-2040',name:'Camilla Linen Midi',category:'Fashion',price:116,stock:21,sold:61,trend:19},
{id:'LM-2041',name:'Juliet Pleated Blouse',category:'Fashion',price:88,stock:32,sold:72,trend:16},
{id:'LM-2042',name:'Petal Veil Eau de Parfum',category:'Beauty',price:91,stock:27,sold:89,trend:23},
{id:'LM-2043',name:'Silk Touch Hand Cream Set',category:'Beauty',price:43,stock:46,sold:112,trend:21},
{id:'LM-2044',name:'Mira Velvet Headband',category:'Hair & Beauty',price:27,stock:52,sold:97,trend:20},
{id:'LM-2045',name:'Nia Floral Hair Pin',category:'Hair & Beauty',price:19,stock:63,sold:105,trend:24},
{id:'LM-2046',name:'Marais Leather Belt',category:'Accessories',price:57,stock:35,sold:69,trend:14},
{id:'LM-2047',name:'Faye Pearl Hair Scarf',category:'Accessories',price:48,stock:39,sold:81,trend:18},
{id:'LM-2048',name:'Elodie Slingback Heels',category:'Shoes',price:114,stock:20,sold:55,trend:19},
{id:'LM-2049',name:'Romy Bow Mules',category:'Shoes',price:99,stock:28,sold:63,trend:17}
]
const photoTerms={Jewellery:'jewelry,necklace,earrings',Bags:'handbag,purse,fashion-bag',Hair:'hair,beauty,hair-accessories',Beauty:'skincare,cosmetics,beauty',Fashion:'womens-fashion,clothing,dress',Shoes:'womens-shoes,heels,footwear',Accessories:'fashion-accessories,accessories'};
products.forEach(p=>{p.image=imageMap[p.name]||''});
// The original launch catalog is intentionally restored here so every visible product uses the exact real product photograph from the starting version.
products.splice(24);
let wishlist=JSON.parse(localStorage.getItem('lumamerceWishlist')||'[]');
let cart=JSON.parse(localStorage.getItem('lumamerceCart')||'[]');
let orders=[
{id:'#78142',customer:'Maya Collins',email:'maya@example.com',item:'Aurora Pearl Drop Earrings',qty:1,total:72,status:'Packing',time:'8 min ago'},
{id:'#78141',customer:'Sofia Bennett',email:'sofia@example.com',item:'Rosie Satin Handbag',qty:1,total:118,status:'Shipped',time:'21 min ago'},
{id:'#78140',customer:'Nora Patel',email:'nora@example.com',item:'Lily Rose Perfume',qty:2,total:152,status:'Paid',time:'34 min ago'},
{id:'#78139',customer:'Ava Wilson',email:'ava@example.com',item:'Amelia Wrap Dress',qty:1,total:129,status:'Delivered',time:'1 hr ago'},
{id:'#78138',customer:'Priya Shah',email:'priya@example.com',item:'Serena Gold Hoop Earrings',qty:2,total:116,status:'Packing',time:'1 hr ago'},
{id:'#78137',customer:'Isla Morgan',email:'isla@example.com',item:'Nora Glow Skincare Set',qty:1,total:64,status:'Delivered',time:'2 hrs ago'},
{id:'#78136',customer:'Emma Carter',email:'emma@example.com',item:'Sienna Heeled Sandals',qty:1,total:88,status:'Shipped',time:'2 hrs ago'},
{id:'#78135',customer:'Riya Mehta',email:'riya@example.com',item:'Bella Silk Hair Bow',qty:3,total:72,status:'Paid',time:'3 hrs ago'}
];
const customers=[
{name:'Maya Collins',email:'maya@example.com',orders:14,value:1284,segment:'Loyal'},
{name:'Sofia Bennett',email:'sofia@example.com',orders:9,value:968,segment:'Returning'},
{name:'Nora Patel',email:'nora@example.com',orders:7,value:742,segment:'Returning'},
{name:'Ava Wilson',email:'ava@example.com',orders:11,value:1038,segment:'Loyal'},
{name:'Priya Shah',email:'priya@example.com',orders:6,value:528,segment:'Returning'},
{name:'Isla Morgan',email:'isla@example.com',orders:4,value:386,segment:'New'}
];
let notifications=[
{id:1,type:'Order',title:'New order #78142',from:'Maya Collins',to:'Administrator, Store Manager',audience:['admin','manager'],detail:'1 × Aurora Pearl Drop Earrings · $72.00',received:'Just now',read:false,readBy:{}},
{id:2,type:'Stock',title:'Low stock alert',from:'Veloura Inventory Monitor',to:'Administrator, Store Manager',audience:['admin','manager'],detail:'Elara Tennis Bracelet has 16 units remaining.',received:'6 min ago',read:false,readBy:{}},
{id:3,type:'Customer',title:'Customer reply received',from:'Ava Wilson',to:'Administrator, Store Manager',audience:['admin','manager'],detail:'Asked for an update on order #78138.',received:'18 min ago',read:true,readBy:{admin:true,manager:true,customer:true}},
{id:4,type:'Order',title:'Order shipped',from:'Fulfillment Desk',to:'Customer: Sofia Bennett',audience:['customer'],customer:'Sofia Bennett',customerEmail:'sofia@example.com',detail:'Order #78141 is now with the carrier.',received:'31 min ago',read:true,readBy:{admin:true,manager:true,customer:true}}

];
// Orders and notifications are shared workspace data. Persist them so a customer
// placing an order creates a notification that staff accounts can see later.
function loadSharedStoreState(){
 try{
  const savedOrders=JSON.parse(localStorage.getItem('velouraOrders')||'null');
  const savedNotifications=JSON.parse(localStorage.getItem('velouraNotifications')||'null');
  if(Array.isArray(savedOrders))orders=savedOrders;
  if(Array.isArray(savedNotifications))notifications=savedNotifications;
 }catch(e){}
}
function saveSharedStoreState(){
 localStorage.setItem('velouraOrders',JSON.stringify(orders));
 localStorage.setItem('velouraNotifications',JSON.stringify(notifications));
}
loadSharedStoreState();
let currentRole=sessionStorage.getItem('lumamerceRole')||null;
let active='Overview',dark=localStorage.getItem('lumamerceTheme')==='dark',toastTimer,productFilter='All',orderFilter='All';
let routeHistory=[],historyIndex=-1;
const $=s=>document.querySelector(s), money=n=>`$${Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}`;
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2200)}
function showLogin(){if(currentRole==='customer')persistCustomerState();document.body.classList.remove('customer-mode');currentRole=null;sessionStorage.removeItem('lumamerceRole');sessionStorage.removeItem('lumamerceCustomer');$('#login-screen').classList.remove('hidden');$('#app-shell').classList.add('hidden');$('#login-error').textContent='';$('#login-email').value='';$('#login-password').value=''}
function showApp(){if(!currentRole||!roles[currentRole])return showLogin();const r=roles[currentRole];const c=currentCustomer();if(c){r.name=c.name;r.initials=c.name.split(/\s+/).map(x=>x[0]).join('').slice(0,2).toUpperCase();loadCustomerState(c)}document.body.classList.toggle('customer-mode',currentRole==='customer');$('#login-screen').classList.add('hidden');$('#app-shell').classList.remove('hidden');$('#user-name').textContent=r.name;$('#user-role').textContent=r.role;$('#avatar').textContent=r.initials;buildNav();routeHistory=[];historyIndex=-1;go(r.nav[0]);updateNotificationBadge();updateCartBadge()}
function buildNav(){const nav=[...roles[currentRole].nav];$('#nav-tabs').innerHTML=nav.map(x=>`<button type="button" class="nav-item" data-route="${x}">${x}</button>`).join('')}
function pageMeta(route){const r=roles[currentRole];return {Overview:[`Good afternoon, <em>${r.name}.</em>`,'A calm view of orders, products and customer activity.'],Orders:['Orders','Payments, fulfillment and delivery in one place.'],Products:['Products','Jewellery, beauty, fashion and accessories in one place.'],Customers:['Customers','Profiles, segments and recent purchase activity.'],Wishlist:['Wishlist','Your saved pieces, ready for a closer look or checkout.'],Insights:['Insights','A small set of metrics for practical decisions.'],Collections:['Collections','Curated edits, gift ideas and seasonal picks.'],About:['About Veloura','A straightforward workspace for everyday store operations.'],Features:['Features','The tools available in your current workspace.'],}[route]}
function ensureSession(){if(currentRole&&roles[currentRole])return true;const saved=sessionStorage.getItem('lumamerceRole');if(saved&&roles[saved]){currentRole=saved;return true}return false}
function go(route,record=true){if(!ensureSession())return; if(!['About','Features'].includes(route)&&!roles[currentRole].nav.includes(route))return toast('This section is not available for your role');if(record){routeHistory=routeHistory.slice(0,historyIndex+1);if(routeHistory[historyIndex]!==route){routeHistory.push(route);historyIndex=routeHistory.length-1}}active=route;document.querySelectorAll('[data-route]').forEach(b=>b.classList.toggle('active',b.dataset.route===route));const m=pageMeta(route);$('#title').innerHTML=m[0];$('#subtitle').textContent=m[1];$('#role-label').textContent=roles[currentRole].role.toUpperCase();render(route);updateHistoryButtons();window.scrollTo(0,0)}
function updateHistoryButtons(){const b=$('#back-button'),f=$('#forward-button');if(b){b.disabled=historyIndex<=0;b.classList.toggle('disabled',b.disabled)}if(f){f.disabled=historyIndex<0||historyIndex>=routeHistory.length-1;f.classList.toggle('disabled',f.disabled)}}
function goBack(){if(historyIndex>0){historyIndex--;go(routeHistory[historyIndex],false)}}
function goForward(){if(historyIndex<routeHistory.length-1){historyIndex++;go(routeHistory[historyIndex],false)}}
function actionBar(route){if(route==='Products'){if(currentRole==='customer')return `<button type="button" class="btn" data-action="wishlist">♡ Wishlist (${wishlist.length})</button><button type="button" class="btn primary" data-action="open-cart">Cart (${cartCount()})</button>`;return `<button type="button" class="btn" data-action="low-stock">Low stock</button><button type="button" class="btn" data-action="wishlist">♡ Wishlist</button>${can('productWrite')?'<button type="button" class="btn primary" data-action="new-product">Add product</button>':''}${can('stockWrite')?'<button type="button" class="btn" data-action="increase-stock">Adjust stock</button>':''}`;}if(route==='Wishlist')return `<button type="button" class="btn primary" data-action="open-cart">Cart (${cartCount()})</button>`;if(route==='Orders')return currentRole==='customer'?'':`<button type="button" class="btn" data-action="filter-orders">Filter</button>${can('createOrder')?'<button type="button" class="btn primary" data-action="new-order">New order</button>':''}`;if(route==='Customers')return can('customerWrite')?`<button type="button" class="btn" data-action="segments">Segments</button><button type="button" class="btn primary" data-action="new-customer">Add customer</button>`:'';if(route==='Insights')return can('export')?`<button type="button" class="btn" data-action="export-insights">Export CSV</button>`:'';if(route==='Features'||route==='About')return '';return can('export')?`<button type="button" class="btn" data-action="export">Export report</button>`:''}
function metric(label,value,change){return `<article class="card metric"><span>${label}</span><strong>${value}</strong><small class="${change>=0?'up':'down'}">${change>=0?'↗':'↘'} ${Math.abs(change)}%</small></article>`}
function render(route){$('#head-actions').innerHTML=actionBar(route);({Overview:renderOverview,Orders:renderOrders,Products:renderProducts,Collections:renderCollections,Customers:renderCustomers,Wishlist:renderWishlist,Insights:renderInsights,About:renderAbout,Features:renderFeatures,'My Profile':renderProfile}[route]||renderOverview)()}
function renderOverview(){
 const r=currentRole;
 if(r==='customer'){
  const mine=customerOrders();
  const spend=mine.reduce((s,o)=>s+o.total,0);
  const savedValue=wishlist.reduce((sum,id)=>sum+(products.find(p=>p.id===id)?.price||0),0);
  $('#view').innerHTML=`<div class="metric-grid">${metric('Cart items',cartCount(),0)+metric('Wishlist',wishlist.length,0)+metric('My orders',mine.length,0)+metric('Total spent',money(spend),0)+metric('Saved value',money(savedValue),0)}</div><div class="compact-grid"><article class="card panel"><div class="panel-head"><div><h2>Shop the edit</h2><p>Open a piece to add it to your wishlist, cart or order immediately.</p></div><button class="text-btn" data-route="Products">View all</button></div><div class="mini-product-grid">${products.slice(0,4).map(miniProduct).join('')}</div></article><article class="card panel"><div class="panel-head"><div><h2>My latest orders</h2><p>Track your recent purchases. Status is read-only in the customer workspace.</p></div><button class="text-btn" data-route="Orders">Orders</button></div>${orderTable(mine.slice(0,3))}</article></div>`;
  return;
 }
 const metrics=metric('Revenue today','$18,426',12.8)+metric('Orders today','284',8.4)+metric('Active customers','1,892',5.2)+metric('Conversion','4.86%',.7);
 const primaryTask=roles[currentRole].nav.includes('Orders')
  ? `<button data-route="Orders"><span class="task-dot"></span><span><strong>Review orders</strong><small>${orders.filter(o=>o.status==='Ordered'||o.status==='Paid').length} orders waiting for fulfillment</small></span><b>Open</b></button>`
  : `<button data-route="Products"><span class="task-dot"></span><span><strong>Review inventory</strong><small>${products.filter(p=>p.stock<20).length} products need attention</small></span><b>Open</b></button>`;
 $('#view').innerHTML=`<div class="metric-grid">${metrics}</div><div class="compact-grid"><article class="card panel"><div class="panel-head"><div><h2>Today</h2><p>Only actions available to your role are shown.</p></div></div><div class="task-list">${primaryTask}<button data-route="Products"><span class="task-dot"></span><span><strong>Open catalog</strong><small>Review products and availability</small></span><b>Open</b></button><button data-action="open-notifications"><span class="task-dot"></span><span><strong>Review notifications</strong><small>${unreadCount()} unread updates</small></span><b>Open</b></button></div></article><article class="card panel"><div class="panel-head"><div><h2>Recent orders</h2><p>Latest activity</p></div><button class="text-btn" data-route="Orders">View all</button></div>${orderTable(orders.slice(0,4))}</article></div><article class="card panel"><div class="panel-head"><div><h2>Popular products</h2><p>Best sellers this period.</p></div><button class="text-btn" data-route="Products">View catalog</button></div><div class="mini-product-grid">${products.slice(0,3).map(miniProduct).join('')}</div></article>`;
}
function totalStock(){return products.reduce((s,p)=>s+p.stock,0)}
function miniProduct(p){return `<button type="button" class="mini-product" data-open-product="${p.id}"><img src="${p.image}" alt="${p.name}"><span><strong>${p.name}</strong><small>${p.category} · ${money(p.price)}</small></span></button>`}
function productCard(p){const low=p.stock<20;return `<article class="product-card"><div class="product-image-wrap"><button type="button" class="product-image" data-open-product="${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy"></button><button type="button" class="image-preview-btn" data-preview-image="${p.id}" aria-label="Preview ${p.name}" title="Preview image">⌕</button></div><div class="product-body"><div class="product-title"><h3>${p.name}</h3><strong>${money(p.price)}</strong></div><p class="product-sub">${p.category} · ${p.id}</p><div class="stock-line"><span>${p.stock} in stock</span><span>${p.sold} sold</span></div><div class="stock-bar ${low?'low':''}"><b style="width:${Math.min(100,p.stock)}%"></b></div><div class="product-actions"><button class="btn" data-open-product="${p.id}">${currentRole==='customer'?'Order':'View'}</button><button type="button" class="wishlist-icon ${wishlist.includes(p.id)?'saved':''}" data-wishlist="${p.id}" title="${wishlist.includes(p.id)?'Remove from wishlist':'Add to wishlist'}" aria-label="${wishlist.includes(p.id)?'Remove from wishlist':'Add to wishlist'}">${wishlist.includes(p.id)?'♥':'♡'}</button>${currentRole==='customer'?`<button class="btn" data-add-cart="${p.id}">Add to cart</button>`:''}</div>${can('productWrite')?`<button class="text-btn edit-product-link" data-edit-product="${p.id}">Edit product</button>`:''}</div></article>`}
function renderProducts(list=products){const source=list===products?products:list;const shown=source.filter(p=>productFilter==='All'||p.category===productFilter);const cats=['All',...new Set(products.map(p=>p.category))];$('#view').innerHTML=`<article class="card panel"><div class="filter-tabs">${cats.map(c=>`<button type="button" class="filter-tab ${productFilter===c?'active':''}" data-category="${c}">${c}</button>`).join('')}</div><div class="catalog-tools"><span>${shown.length} products shown</span><span class="muted-note">${source.length<products.length?'Low-stock view':''}</span>${can('stockWrite')?'<button type="button" class="link-btn" data-action="increase-stock">Adjust stock</button>':''}</div><div class="product-grid">${shown.map(productCard).join('')}</div></article>`}
function orderTable(list){if(!list.length)return '<div class="empty">No orders found.</div>';return `<div class="table-wrap"><table class="data-table"><thead><tr><th>Order</th><th>Customer</th><th>Item</th><th>Total</th><th>Status</th><th></th></tr></thead><tbody>${list.map(o=>`<tr><td><strong>${o.id}</strong></td><td>${o.customer}</td><td>${o.item} × ${o.qty}</td><td>${money(o.total)}</td><td>${can('orderStatus')?`<button type="button" class="status ${o.status}" data-status="${o.id}" title="Change order status">${o.status}</button>`:`<span class="status ${o.status}">${o.status}</span>`}</td><td><button class="link-btn" data-open-order="${o.id}">Details</button></td></tr>`).join('')}</tbody></table></div>`}
function currentCustomer(){return currentRole==='customer'?(JSON.parse(sessionStorage.getItem('lumamerceCustomer')||'null')||{name:'Customer',email:'customer@example.com'}):null}
function customerStateKey(kind,email){return `lumamerce_${kind}_${email}` }
function loadCustomerState(account){wishlist=JSON.parse(localStorage.getItem(customerStateKey('wishlist',account.email))||'[]');cart=JSON.parse(localStorage.getItem(customerStateKey('cart',account.email))||'[]')}
function persistCustomerState(){const c=currentCustomer();if(!c)return;localStorage.setItem(customerStateKey('wishlist',c.email),JSON.stringify(wishlist));localStorage.setItem(customerStateKey('cart',c.email),JSON.stringify(cart))}
function customerOrders(){const c=currentCustomer();return c?orders.filter(o=>o.email===c.email||o.customer===c.name):[]}
function customerName(){return currentCustomer()?.name||'Customer'}
function customerEmail(){return currentCustomer()?.email||'customer@example.com'}
function renderOrders(list=orders){if(currentRole==='customer')list=customerOrders();const shown=list.filter(o=>orderFilter==='All'||o.status===orderFilter);$('#view').innerHTML=`<article class="card panel"><div class="filter-tabs">${['All','Ordered','Paid','Packing','Shipped','Delivered'].map(s=>`<button type="button" class="filter-tab ${orderFilter===s?'active':''}" data-order-filter="${s}">${s}</button>`).join('')}</div>${orderTable(shown)}</article>`}
function renderCustomers(list=customers){$('#view').innerHTML=`<article class="card panel"><div class="customer-grid">${list.map(c=>`<article class="customer-card card"><div class="customer-top"><span class="avatar customer-avatar">${c.name.split(' ').map(x=>x[0]).join('')}</span><span class="segment">${c.segment}</span></div><h3>${c.name}</h3><p>${c.email}</p><div class="customer-values"><div><strong>${c.orders}</strong><span>Orders</span></div><div><strong>${money(c.value)}</strong><span>Lifetime value</span></div></div><button class="btn full" data-customer="${c.name}">View profile</button></article>`).join('')}</div></article>`}
function renderWishlist(){const saved=products.filter(p=>wishlist.includes(p.id));$('#view').innerHTML=`<article class="card panel"><div class="panel-head"><div><h2>Saved for you</h2><p>${saved.length?'Your favourite pieces are waiting for you.':'Save pieces from the catalogue and they will appear here.'}</p></div><button class="btn primary" data-route="Products">Browse products</button></div>${saved.length?`<div class="product-grid">${saved.map(productCard).join('')}</div>`:'<div class="empty">Your wishlist is empty.</div>'}</article>`}
function renderInsights(){const revenue=orders.reduce((s,o)=>s+o.total,0);$('#view').innerHTML=`<div class="analytics-grid"><article class="card analytics-card"><span>Tracked order value</span><strong>${money(revenue)}</strong><p>Based on the current order list.</p></article><article class="card analytics-card"><span>Average order</span><strong>${money(revenue/orders.length)}</strong><p>Useful for comparing basket size.</p></article><article class="card analytics-card"><span>Low-stock rate</span><strong>${Math.round(products.filter(p=>p.stock<20).length/products.length*100)}%</strong><p>Share of catalog below the 20-unit threshold.</p></article></div><article class="card panel"><div class="panel-head"><div><h2>Store health</h2><p>A simpler operational snapshot.</p></div></div><div class="summary-list"><div><span>Products</span><strong>${products.length}</strong><b>Catalog</b></div><div><span>Customers</span><strong>${customers.length}</strong><b>Directory</b></div><div><span>Orders</span><strong>${orders.length}</strong><b>Activity</b></div><div><span>Unread notifications</span><strong>${unreadCount()}</strong><b>Attention</b></div></div></article>`}
function renderCollections(){const picks=products.filter(p=>['Jewellery','Beauty','Bags'].includes(p.category)).slice(0,10);$('#view').innerHTML=`<div class="collection-grid"><article class="card collection-hero"><div><span class="eyebrow">THE VELOURA COLLECTION</span><h2>Everyday pieces, chosen well.</h2><p>Jewellery, beauty, bags and wardrobe staples arranged into simple collections for gifting and daily styling.</p><button class="btn primary" data-route="Products">Shop all products</button></div><div class="collection-note">New season<br><strong>49 pieces</strong></div></article><article class="card panel"><div class="panel-head"><div><h2>Gift-ready picks</h2><p>Popular pieces across jewellery, beauty and bags.</p></div><button class="text-btn" data-action="wishlist">View wishlist</button></div><div class="mini-product-grid">${picks.map(miniProduct).join('')}</div></article></div>`}
function renderProfile(){const r=roles[currentRole];$('#view').innerHTML=`<div class="profile-page"><article class="card panel profile-hero"><div class="profile-summary"><span class="avatar profile-large">${r.initials}</span><div><h2>${r.name}</h2><p>${r.role} · ${r.email}</p><small>Development workspace account</small></div></div><div class="profile-actions"><button class="btn primary" data-profile-page-tab="settings">Account settings</button><button class="btn danger-btn" data-profile-signout>Sign out</button></div></article><article class="card panel"><div class="profile-tabs"><button class="profile-tab active" data-profile-page-tab="profile">My profile</button><button class="profile-tab" data-profile-page-tab="settings">Settings</button><button class="profile-tab" data-profile-page-tab="security">Security</button></div><div class="profile-page-panel active" data-profile-page-panel="profile"><div class="quick-grid"><div class="quick-card"><strong>${r.role}</strong><small>Role</small></div><div class="quick-card"><strong>${unreadCount()}</strong><small>Unread notifications</small></div></div></div><div class="profile-page-panel" data-profile-page-panel="settings"><div class="settings-list"><button type="button" class="setting-row" data-setting-theme><span><strong>Appearance</strong><small>Switch between light and dark mode.</small></span><b>${dark?'Dark':'Light'}</b></button><div class="setting-row static"><span><strong>Workspace access</strong><small>Your role controls which areas appear in the navigation.</small></span><b>Protected</b></div><div class="setting-row static"><span><strong>Notifications</strong><small>Order, stock and customer activity.</small></span><b>${unreadCount()} unread</b></div></div></div><div class="profile-page-panel" data-profile-page-panel="security"><div class="settings-list"><div class="setting-row static"><span><strong>Session</strong><small>This temporary account is active in this browser session.</small></span><b>Active</b></div><div class="setting-row static"><span><strong>Authentication</strong><small>Sign out to end access to the workspace.</small></span><b>Required</b></div></div></div></article></div>`}
function switchProfilePageTab(tab){document.querySelectorAll('[data-profile-page-tab]').forEach(b=>b.classList.toggle('active',b.dataset.profilePageTab===tab));document.querySelectorAll('[data-profile-page-panel]').forEach(x=>x.classList.toggle('active',x.dataset.profilePagePanel===tab))}
function renderAbout(){ $('#view').innerHTML=`<article class="card panel about-copy"><span class="eyebrow">THE VELOURA EXPERIENCE</span><h2>Commerce that feels simple, polished and useful.</h2><p>Veloura brings the everyday parts of a modern women's store into one focused workspace: discover products, save favourites, build a cart, place orders and keep fulfilment teams aligned.</p><p>Customers get a clear shopping journey, while administrators and store managers get practical operational views without unnecessary clutter. Every action is designed to be understandable at a glance and usable on desktop or mobile.</p><div class="compact-grid"><div class="quick-card"><strong>Shop with confidence</strong><small>Open any product to review the details, choose quantity and order immediately or add it to your cart.</small></div><div class="quick-card"><strong>Run the store clearly</strong><small>Track stock, orders, customers, collections and notifications from role-specific dashboards.</small></div></div><div class="about-highlights"><div><strong>01</strong><span>Curated women's catalogue</span></div><div><strong>02</strong><span>Wishlist and cart built in</span></div><div><strong>03</strong><span>Role-based store operations</span></div></div></article>`}
function renderFeatures(){ $('#view').innerHTML=`<article class="card panel"><div class="feature-list"><div><strong>Product catalog</strong><span>Real product photography, prices, categories and stock.</span></div><div><strong>Stock controls</strong><span>Increase or reduce units with a reason and audit entry.</span></div><div><strong>Order workflow</strong><span>Open details and move orders through fulfillment stages.</span></div><div><strong>Notifications</strong><span>See who sent an update, who received it and whether it was read.</span></div><div><strong>Customer records</strong><span>Review profiles, segments, orders and lifetime value.</span></div></div></article>`}
function cartCount(){return cart.reduce((s,x)=>s+x.qty,0)}
function cartTotal(){return cart.reduce((s,x)=>{const p=products.find(p=>p.id===x.id);return s+(p?p.price*x.qty:0)},0)}
function saveCart(){const c=currentCustomer();localStorage.setItem('lumamerceCart',JSON.stringify(cart));if(c)localStorage.setItem(customerStateKey('cart',c.email),JSON.stringify(cart));updateCartBadge()}
function addToCart(id,qty=1){const p=products.find(x=>x.id===id);if(!p)return;if(qty<1||qty>p.stock)return toast(`Choose between 1 and ${p.stock} units`);const row=cart.find(x=>x.id===id);if(row){if(row.qty+qty>p.stock)return toast(`Only ${p.stock} units available`);row.qty+=qty}else cart.push({id,qty});saveCart();if(currentRole==='customer'&&active==='Products')renderProducts();updateCartBadge();toast(`${p.name} added to cart`)}
function removeFromCart(id){cart=cart.filter(x=>x.id!==id);saveCart();openCart()}
function updateCartQty(id,qty){const p=products.find(x=>x.id===id),row=cart.find(x=>x.id===id);qty=Number(qty);if(!row||!p)return;if(qty<1)return removeFromCart(id);if(qty>p.stock)return toast(`Only ${p.stock} units available`);row.qty=qty;saveCart();openCart()}
function updateCartBadge(){const b=$('#cart-badge');if(!b)return;b.textContent=cartCount();b.classList.toggle('hidden',cartCount()===0)}
function openCart(){const rows=cart.map(x=>{const p=products.find(p=>p.id===x.id);return p?`<div class="cart-row"><img src="${p.image}" alt="${p.name}"><div><strong>${p.name}</strong><small>${money(p.price)} each · ${p.stock} available</small><div class="cart-qty"><button type="button" aria-label="Decrease ${p.name} quantity" title="Decrease quantity" data-cart-minus="${p.id}">−</button><span aria-label="Quantity ${x.qty}">${x.qty}</span><button type="button" aria-label="Increase ${p.name} quantity" title="Increase quantity" data-cart-plus="${p.id}">+</button></div></div><div class="cart-row-end"><strong>${money(p.price*x.qty)}</strong><button type="button" class="link-btn" data-cart-remove="${p.id}">Remove</button></div></div>`:''}).join('');const body=`${rows||'<div class="empty">Your cart is empty. Add a product to start your order.</div>'}<div class="cart-total"><span>Cart total</span><strong>${money(cartTotal())}</strong></div><p class="muted-note">Checkout reserves available stock and creates an order in your customer workspace.</p>`;openModal('Your cart',cartCount()?`${cartCount()} item${cartCount()===1?'':'s'} ready for checkout.`:'Add products to begin.',body,cartCount()?'Place order':'Close',cartCount()?'checkout':'simple');bindCartControls()}
function bindCartControls(){document.querySelectorAll('[data-cart-minus],[data-cart-plus],[data-cart-remove]').forEach(b=>b.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();const id=b.dataset.cartMinus||b.dataset.cartPlus||b.dataset.cartRemove;const row=cart.find(x=>x.id===id);if(b.dataset.cartRemove)return removeFromCart(id);updateCartQty(id,row.qty+(b.dataset.cartPlus?1:-1))}))}
function placeCustomerOrder(){
 if(!cart.length)return;
 for(const row of cart){const p=products.find(x=>x.id===row.id);if(!p||row.qty>p.stock)return toast(`${p?.name||'Product'} is out of stock`)}
 const count=cartCount(),total=cartTotal(),customer=customerName(),email=customerEmail(),now=Date.now();
 const newOrderIds=[];
 cart.forEach((row,index)=>{
  const p=products.find(x=>x.id===row.id);
  p.stock-=row.qty;p.sold=(p.sold||0)+row.qty;
  const orderId=`#${Math.floor(78200+Math.random()*700)}`;
  newOrderIds.push(orderId);
  orders.unshift({id:orderId,customer,email,item:p.name,qty:row.qty,total:p.price*row.qty,status:'Ordered',time:'just now'});
 });
 // Customer receives an order confirmation; staff receive a separate shared notification.
 notifications.unshift({id:now,type:'Order',title:'Your order was placed',from:'Veloura Store',to:`${customer} (Customer)`,audience:['customer'],customer,customerEmail:email,detail:`${count} item${count===1?'':'s'} · ${money(total)} · Status: Ordered`,received:'Just now',read:false,readBy:{}});
 notifications.unshift({id:now+1,type:'Order',title:'New customer order received',from:`${customer} (Customer)`,to:'Administrator, Store Manager',audience:['admin','manager'],detail:`${newOrderIds.join(', ')} · ${count} item${count===1?'':'s'} · ${money(total)} · Status: Ordered`,received:'Just now',read:false,readBy:{}});
 saveSharedStoreState();
 cart=[];saveCart();updateNotificationBadge();closeModal();go('Orders');toast('Order placed successfully — status: Ordered');
}
function openModal(title,copy,body,submit='Close',mode='simple'){ const primaryIsClose=['close','done'].includes(String(submit).trim().toLowerCase()); const safeSubmit=String(submit).replace(/[<>]/g,''); $('#modal-title').textContent=title;$('#modal-copy').textContent=copy;$('#modal-form').innerHTML=body+`<div class="form-actions"><button type="button" class="btn" data-modal-close>Cancel</button>${primaryIsClose?`<button type="button" class="btn primary" data-modal-close>${safeSubmit}</button>`:`<button type="button" class="btn primary" data-modal-submit>${safeSubmit}</button>`}</div>`;$('#modal-form').dataset.mode=mode;$('#modal').classList.remove('hidden')}
function closeModal(){const form=$('#modal-form');$('#modal').classList.add('hidden');if(form){try{form.reset()}catch(_e){} delete form.dataset.mode;delete form.dataset.orderId;delete form.dataset.editId} if(currentRole&&roles[currentRole])sessionStorage.setItem('lumamerceRole',currentRole)}
function previewProductImage(id){const p=products.find(x=>x.id===id);if(!p)return;const fallback='assets/product-new.svg';openModal(p.name,'Product image preview',`<div class="image-preview"><img src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.src='${fallback}'"><div><strong>${p.name}</strong><small>${p.category} · ${money(p.price)}</small></div></div>`,'Close','simple')}
function openProduct(id,edit=false){
 const p=products.find(x=>x.id===id); if(!p)return;
 if(edit&&!can('productWrite')){toast('Your role can view products but cannot edit them');return;}
 if(!edit){
  if(currentRole==='customer'){const body=`<div class="detail-product"><button type="button" class="detail-image-btn" data-preview-image="${p.id}" title="Preview image"><img src="${p.image}" alt="${p.name}" loading="eager"></button><div><h3>${p.name}</h3><p>${money(p.price)} · ${p.stock} units available · ${p.sold} sold</p><p>Choose a quantity, add it to your cart, or place the order immediately.</p></div></div><div class="two-inputs"><label>Quantity<input id="buy-qty" type="number" min="1" max="${p.stock}" value="1" required></label><div class="quick-card"><strong>${money(p.price)}</strong><small>Price per item</small></div></div><div class="product-buy-actions"><button type="button" class="btn" data-modal-add-cart="${p.id}">Add to cart</button><button type="button" class="btn primary" data-buy-now="${p.id}">Order now</button></div>`;openModal(p.name,`${p.category} · ${p.id}`,body,'Close','profile');return;}
  const body=`<div class="detail-product"><button type="button" class="detail-image-btn" data-preview-image="${p.id}" title="Preview image"><img src="${p.image}" alt="${p.name}" loading="eager"></button><div><h3>${p.name}</h3><p>${money(p.price)} · ${p.stock} units available · ${p.sold} sold</p></div></div><div class="quick-grid"><div class="quick-card"><strong>${p.stock}</strong><small>In stock</small></div><div class="quick-card"><strong>${p.sold}</strong><small>Sold</small></div><div class="quick-card"><strong>${p.trend}%</strong><small>Trend</small></div></div>`;
  openModal(p.name,`${p.category} · ${p.id}`,body,'Close','profile'); return;
 }
 const cats=['Jewellery','Bags','Fashion','Beauty','Hair & Beauty','Accessories','Shoes'].map(c=>`<option ${c===p.category?'selected':''}>${c}</option>`).join('');
 const body=`<label>Name<input id="p-name" value="${p.name}" required></label><div class="two-inputs"><label>Price<input id="p-price" type="number" min="1" step="0.01" value="${p.price}" required></label><label>Stock<input id="p-stock" type="number" min="0" value="${p.stock}" required></label></div><label>Category<select id="p-category">${cats}</select></label>`;
 openModal('Edit product','Update the product details.',body,'Save changes','edit-product'); $('#modal-form').dataset.editId=p.id;
}
function bindBuyControls(){document.querySelectorAll('[data-modal-add-cart],[data-buy-now]').forEach(b=>b.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();const id=b.dataset.modalAddCart||b.dataset.buyNow,qty=Number($('#buy-qty')?.value||1);if(b.dataset.modalAddCart){addToCart(id,qty);return}const p=products.find(x=>x.id===id);if(!p||qty>p.stock)return toast('Selected quantity is unavailable');cart=[{id,qty}];saveCart();placeCustomerOrder()}))}
function openProfileSettings(tab='profile'){
 const r=roles[currentRole];
 const body=`<div class="profile-tabs">
 <button type="button" class="profile-tab ${tab==='profile'?'active':''}" data-profile-tab="profile">My profile</button>
 <button type="button" class="profile-tab ${tab==='settings'?'active':''}" data-profile-tab="settings">Settings</button>
 <button type="button" class="profile-tab ${tab==='security'?'active':''}" data-profile-tab="security">Security</button>
 </div>
 <div class="profile-panel ${tab==='profile'?'active':''}" data-profile-panel="profile"><div class="profile-summary"><span class="avatar profile-large">${r.initials}</span><div><h3>${r.name}</h3><p>${r.role}</p><small>${r.email}</small></div></div><div class="quick-grid"><div class="quick-card"><strong>${r.role}</strong><small>Current access</small></div><div class="quick-card"><strong>Active</strong><small>Session status</small></div><div class="quick-card"><strong>${r.role}</strong><small>Access role</small></div></div></div>
 <div class="profile-panel ${tab==='settings'?'active':''}" data-profile-panel="settings"><div class="settings-list"><button type="button" class="setting-row" data-setting-theme><span><strong>Appearance</strong><small>Switch between light and dark mode.</small></span><b>${dark?'Dark':'Light'}</b></button><div class="setting-row static"><span><strong>Access level</strong><small>Your role determines which actions are available.</small></span><b>${r.role}</b></div><div class="setting-row static"><span><strong>Notifications</strong><small>Order, stock and customer updates.</small></span><b>${unreadCount()} unread</b></div></div></div>
 <div class="profile-panel ${tab==='security'?'active':''}" data-profile-panel="security"><div class="settings-list"><div class="setting-row static"><span><strong>Signed-in session</strong><small>Temporary development authentication.</small></span><b>Active</b></div><div class="setting-row static"><span><strong>Role access</strong><small>Only permitted sections are available.</small></span><b>Protected</b></div></div></div>
 <div class="profile-signout"><button type="button" class="btn danger-btn" data-profile-signout>Sign out</button></div>`;
 openModal('My account',`Signed in as ${r.name}. Manage your profile, preferences and session.`,body,'Done','profile-settings');
}

function openNotifications(){const list=visibleNotifications();const body=`<div class="notification-list">${list.length?list.map(n=>`<button type="button" class="notification-item ${isNotificationRead(n)?'read':'unread'}" data-notification="${n.id}"><span class="notification-icon">${n.type[0]}</span><span><strong>${n.title}</strong><small><b>From:</b> ${n.from}</small><small><b>To:</b> ${n.to}</small><small><b>Details:</b> ${n.detail}</small><small><b>Read status:</b> ${isNotificationRead(n)?'Read':'Unread'} · ${n.received}</small></span><b>›</b></button>`).join(''):'<div class="empty">No notifications are assigned to this account.</div>'}</div><div class="notification-actions"><button type="button" class="btn primary" data-mark-all-read>Mark unread as read <span>(${unreadCount()})</span></button></div>`;openModal('Notifications',`Notifications for ${roles[currentRole].name} (${roles[currentRole].role}).`,body,'Close','notifications')}
function openSimpleAction(action){
 if(['new-product','increase-stock','new-order','new-customer'].includes(action)&&!can(action==='new-product'?'productWrite':action==='increase-stock'?'stockWrite':action==='new-order'?'createOrder':'customerWrite')){toast('This action is not available for your role');return}
 if(action==='low-stock'){const low=products.filter(p=>p.stock<20);productFilter='All';return renderProducts(low)}
 if(action==='new-product'&&can('productWrite'))return openModal('Add product','Add a new catalog item.',`<label>Name<input id="p-name" required placeholder="Product name"></label><div class="two-inputs"><label>Price<input id="p-price" type="number" min="1" step="0.01" required></label><label>Stock<input id="p-stock" type="number" min="0" required></label></div><label>Category<select id="p-category"><option>Jewellery</option><option>Bags</option><option>Fashion</option><option>Beauty</option><option>Hair & Beauty</option><option>Accessories</option><option>Shoes</option></select></label>`,'Add product','create-product');
 if(action==='wishlist'){if(currentRole==='customer'){go('Wishlist');return}go('Products');setTimeout(()=>{productFilter='All';renderProducts(products.filter(p=>wishlist.includes(p.id)));toast(`${wishlist.length} saved item${wishlist.length===1?'':'s'} shown`);},0);return}
 if(action==='increase-stock'&&can('stockWrite'))return openModal('Adjust stock','Choose a product, quantity and reason. The change is recorded immediately.',`<label>Product<select id="stock-product">${products.map(p=>`<option value="${p.id}">${p.name} · ${p.stock} in stock</option>`).join('')}</select></label><div class="two-inputs"><label>Action<select id="stock-action"><option value="increase">Increase</option><option value="reduce">Reduce</option></select></label><label>Units<input id="stock-qty" type="number" min="1" value="5" required></label></div><label>Reason<select id="stock-reason"><option>Restock received</option><option>Manual adjustment</option><option>Damaged units</option><option>Stock count correction</option></select></label>`,'Update stock','stock');
 if(action==='new-order'&&can('createOrder'))return openModal('New order','Create a customer order and reserve stock.',`<label>Customer<input id="o-customer" required placeholder="Customer name"></label><label>Product<select id="o-product">${products.map(p=>`<option value="${p.name}">${p.name} · ${money(p.price)}</option>`).join('')}</select></label><label>Quantity<input id="o-qty" type="number" min="1" value="1" required></label>`,'Create order','new-order');
 if(action==='filter-orders')return openModal('Filter orders','Choose a status.',`<label>Status<select id="order-filter-modal"><option>All</option><option>Ordered</option><option>Paid</option><option>Packing</option><option>Shipped</option><option>Delivered</option></select></label>`,'Apply filter','order-filter');
 if(action==='new-customer'&&can('customerWrite'))return openModal('Add customer','Create a customer profile.',`<label>Name<input id="c-name" required></label><label>Email<input id="c-email" type="email" required></label>`,'Add customer','new-customer');
 if(action==='segments')return openModal('Customer segments','Choose a segment.',`<label>Segment<select id="segment-filter"><option>All</option><option>Loyal</option><option>Returning</option><option>New</option></select></label>`,'View segment','segment');
 if(action==='export')return downloadCSV('lumamerce-orders.csv',`Order,Customer,Product,Total,Status\n${orders.map(o=>`${o.id},${o.customer},${o.item},${o.total},${o.status}`).join('\n')}`);
 if(action==='export-insights')return downloadCSV('lumamerce-insights.csv',`Metric,Value\nTracked order value,${orders.reduce((s,o)=>s+o.total,0)}\nAverage order,${(orders.reduce((s,o)=>s+o.total,0)/orders.length).toFixed(2)}\nLow stock rate,${Math.round(products.filter(p=>p.stock<20).length/products.length*100)}%`);
 if(action==='open-cart')return openCart();
 if(action==='open-notifications')return openNotifications();
 if(action==='theme')return toggleTheme();
}
function downloadCSV(name,text){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/csv'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500);toast(`${name} exported`)}
function updateNotificationBadge(){const n=unreadCount();$('#notification-badge').textContent=n;$('#notification-badge').classList.toggle('hidden',n===0)}
function toggleTheme(){dark=!dark;document.body.classList.toggle('dark',dark);localStorage.setItem('lumamerceTheme',dark?'dark':'light');$('#theme').textContent=dark?'☀':'☾';toast(dark?'Dark theme enabled':'Light theme enabled')}
document.addEventListener('click',e=>{
 const target=e.target instanceof Element?e.target:null;
 if(!target)return;
 const closest=(selector)=>target.closest(selector);
 const stop=(fn)=>{e.preventDefault();e.stopPropagation();fn();};

 // Every application control is handled here. Nothing in the workspace may
 // call showLogin(); only the explicit Sign out control below can end a session.
 const close=closest('[data-modal-close],#modal-close');
 if(close){return stop(()=>closeModal());}
 const back=closest('[data-notification-back]');
 if(back){return stop(()=>{closeModal();openNotifications();});}
 const mark=closest('[data-mark-all-read]');
 if(mark){return stop(()=>{const list=visibleNotifications();list.forEach(n=>markNotificationRead(n));updateNotificationBadge();openNotifications();toast(list.length?'All assigned notifications are now read':'No notifications to update');});}
 const modalSubmit=closest('[data-modal-submit]');
 if(modalSubmit){return stop(()=>{const form=$('#modal-form');if(form){form.requestSubmit?form.requestSubmit():form.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));}});}
 const buy=closest('[data-modal-add-cart],[data-buy-now]');
 if(buy){return stop(()=>{if(!ensureSession()){toast('Your session has ended. Please sign in again.');return;}const id=buy.dataset.modalAddCart||buy.dataset.buyNow;const qty=Math.max(1,Number($('#buy-qty')?.value||1));if(buy.dataset.modalAddCart){addToCart(id,qty);return}const product=products.find(x=>x.id===id);if(!product)return;if(qty>product.stock){toast(`Only ${product.stock} units available`);return;}cart=[{id,qty}];saveCart();placeCustomerOrder();});}
 const prev=closest('[data-preview-image]');if(prev){return stop(()=>previewProductImage(prev.dataset.previewImage));}
 const heart=closest('[data-wishlist]');if(heart){return stop(()=>{if(!ensureSession())return toast('Please sign in to use your wishlist');const id=heart.dataset.wishlist;wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];localStorage.setItem('lumamerceWishlist',JSON.stringify(wishlist));persistCustomerState();updateCartBadge();if(active==='Wishlist')renderWishlist();else render(active);toast(wishlist.includes(id)?'Saved to wishlist':'Removed from wishlist');});}
 const minus=closest('[data-cart-minus]'),plus=closest('[data-cart-plus]'),remove=closest('[data-cart-remove]');
 if(minus||plus||remove){return stop(()=>{if(!ensureSession())return toast('Please sign in to manage your cart');const b=minus||plus||remove,id=b.dataset.cartMinus||b.dataset.cartPlus||b.dataset.cartRemove,row=cart.find(x=>x.id===id);if(remove)return removeFromCart(id);if(row)return updateCartQty(id,row.qty+(plus?1:-1));});}
 const route=closest('[data-route]');if(route){return stop(()=>go(route.dataset.route));}
 const action=closest('[data-action]');if(action){return stop(()=>{if(!ensureSession()){toast('Please sign in to continue');return;}openSimpleAction(action.dataset.action);});}
 const cat=closest('[data-category]');if(cat){return stop(()=>{if(!ensureSession())return toast('Please sign in to browse');productFilter=cat.dataset.category;renderProducts();});}
 const of=closest('[data-order-filter]');if(of){return stop(()=>{if(!ensureSession())return toast('Please sign in to view orders');orderFilter=of.dataset.orderFilter;renderOrders();});}
 const po=closest('[data-open-product]');if(po){return stop(()=>{if(!ensureSession())return toast('Please sign in to view products');openProduct(po.dataset.openProduct);});}
 const ep=closest('[data-edit-product]');if(ep){return stop(()=>{if(!ensureSession())return toast('Please sign in to edit products');openProduct(ep.dataset.editProduct,true);});}
 const oo=closest('[data-open-order]');
 if(oo){return stop(()=>{if(!ensureSession())return toast('Please sign in to view orders');const o=orders.find(x=>x.id===oo.dataset.openOrder);if(!o)return;const statusOptions=['Ordered','Paid','Packing','Shipped','Delivered'].map(st=>`<option ${st===o.status?'selected':''}>${st}</option>`).join('');const statusControl=can('orderStatus')?`<label>Status<select id="detail-status">${statusOptions}</select></label>`:`<div class="quick-card read-only-access"><strong>${o.status}</strong><small>Current status · read only for ${roles[currentRole].role}</small></div>`;openModal(`Order ${o.id}`,`${o.customer} · ${o.item}`,`<div class="quick-grid"><div class="quick-card"><strong>${money(o.total)}</strong><small>Total</small></div><div class="quick-card"><strong>${o.qty}</strong><small>Quantity</small></div><div class="quick-card"><strong>${o.time}</strong><small>Placed</small></div></div>${statusControl}`,can('orderStatus')?'Save status':'Close','order-detail');$('#modal-form').dataset.orderId=o.id;});}
 const st=closest('[data-status]');if(st){return stop(()=>{if(!can('orderStatus'))return toast('Your role has read-only order access');const o=orders.find(x=>x.id===st.dataset.status);if(o){const seq=['Ordered','Paid','Packing','Shipped','Delivered'];const currentIndex=seq.indexOf(o.status);if(currentIndex<0)o.status='Ordered';else if(currentIndex<seq.length-1)o.status=seq[currentIndex+1];else return toast(`${o.id} is already Delivered`);notifications.unshift({id:Date.now(),type:'Order',title:`${o.id} status changed`,from:roles[currentRole].name,to:'Administrator, Store Manager',audience:['admin','manager'],detail:`${o.customer} · ${o.status}`,received:'Just now',read:false,readBy:{}});
 if(o.email)notifications.unshift({id:Date.now()+1,type:'Order',title:`${o.id} status updated`,from:'Veloura Store',to:`${o.customer} (Customer)`,audience:['customer'],customer:o.customer,customerEmail:o.email,detail:`Your order is now ${o.status}.`,received:'Just now',read:false,readBy:{}});
 saveSharedStoreState();updateNotificationBadge();renderOrders();toast(`${o.id} moved to ${o.status}`);}});}
 const ac=closest('[data-add-cart]');if(ac){return stop(()=>{if(!ensureSession())return toast('Please sign in to shop');addToCart(ac.dataset.addCart,1);});}
 const cm=closest('[data-customer]');if(cm){return stop(()=>{if(!ensureSession())return toast('Please sign in to view customers');const c=customers.find(x=>x.name===cm.dataset.customer);if(c)openModal(c.name,`${c.segment} customer profile`,`<div class="quick-grid"><div class="quick-card"><strong>${c.orders}</strong><small>Orders</small></div><div class="quick-card"><strong>${money(c.value)}</strong><small>Lifetime value</small></div><div class="quick-card"><strong>${c.email}</strong><small>Email</small></div></div>`,'Close','profile');});}
 const ni=closest('[data-notification]');if(ni){return stop(()=>{if(!ensureSession())return toast('Please sign in to view notifications');const n=notifications.find(x=>String(x.id)===String(ni.dataset.notification));if(n){markNotificationRead(n);updateNotificationBadge();const detail=`<div class="notification-preview"><button type="button" class="btn notification-back" data-notification-back>Back to notifications</button><div class="notification-preview-header"><span class="notification-icon">${n.type[0]}</span><div><strong>${n.title}</strong><small>Read · ${n.received}</small></div></div><div class="notification-preview-grid"><div><span>From</span><strong>${n.from}</strong></div><div><span>To</span><strong>${n.to}</strong></div><div><span>Type</span><strong>${n.type}</strong></div><div><span>Read status</span><strong>Read</strong></div></div><div class="notification-preview-detail"><span>Details</span><p>${n.detail}</p></div></div>`;openModal(n.title,'Notification preview',detail,'Close','notification-preview');}});}
 const pt=closest('[data-profile-tab]');if(pt){return stop(()=>openProfileSettings(pt.dataset.profileTab));}
 const ps=closest('[data-profile-signout]');if(ps){return stop(()=>{closeModal();showLogin();});}
 const stheme=closest('[data-setting-theme]');if(stheme){return stop(()=>{toggleTheme();openProfileSettings('settings');});}
 const logout=closest('#logout');if(logout){return stop(()=>showLogin());}
 const theme=closest('#theme');if(theme){return stop(()=>toggleTheme());}
 const ord=closest('#orders-shortcut');if(ord){return stop(()=>{if(!ensureSession())return toast('Please sign in to view orders');go('Orders');});}
 const cartShort=closest('#cart-shortcut');if(cartShort){return stop(()=>{if(!ensureSession())return toast('Please sign in to view your cart');openCart();});}
 const notif=closest('#notifications');if(notif){return stop(()=>{if(!ensureSession())return toast('Please sign in to view notifications');openNotifications();});}
 const account=closest('#account');if(account){return stop(()=>{if(currentRole)openProfileSettings('profile');else toast('Please sign in');});}
});

function fillLoginForRole(){const r=roles[$('#login-role').value];$('#login-email').value=r.email;$('#login-password').value=r.password;$('#login-error').textContent=''}
$('#login-role').addEventListener('change',fillLoginForRole);
fillLoginForRole();
$('#login-form button[type=submit]').addEventListener('click',e=>{e.stopPropagation();});
$('#login-form').addEventListener('submit',e=>{e.preventDefault();const key=$('#login-role').value,r=roles[key];const email=$('#login-email').value.trim().toLowerCase(),password=$('#login-password').value.trim();if(key==='admin'||key==='manager'){if(!r||email!==r.email.toLowerCase()||password!==r.password){$('#login-error').textContent='Restricted account: the Administrator and Store Manager credentials are reserved for authorized staff.';return}}else if(key==='customer'){if(!email||!password||password.length<4){$('#login-error').textContent='Enter any valid email and a password of at least 4 characters for a customer account.';return}const name=(email.split('@')[0]||'Customer').replace(/[._-]+/g,' ').replace(/\b\w/g,c=>c.toUpperCase());const account={name,email};localStorage.setItem('lumamerceCustomer:'+email,JSON.stringify(account));sessionStorage.setItem('lumamerceCustomer',JSON.stringify(account));loadCustomerState(account)}else{$('#login-error').textContent='Please choose a valid workspace.';return}currentRole=key;sessionStorage.setItem('lumamerceRole',key);showApp()});
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
$('#modal-form').addEventListener('submit',e=>{e.preventDefault();const f=e.currentTarget,mode=f.dataset.mode;
 if(mode==='create-product'||mode==='edit-product'){if(!can('productWrite')){closeModal();return}const name=$('#p-name').value.trim(),price=Number($('#p-price').value),stock=Number($('#p-stock').value),category=$('#p-category').value;if(!name||price<=0||stock<0)return;if(mode==='edit-product'){const p=products.find(x=>x.id===f.dataset.editId);Object.assign(p,{name,price,stock,category});toast(`${name} updated`)}else{const p={id:`LM-${Math.floor(1200+Math.random()*7000)}`,name,category,price,stock,sold:0,trend:0,image:'assets/product-new.svg'};products.unshift(p);toast(`${name} added`)}closeModal();renderProducts();return}
 if(mode==='stock'){if(!can('stockWrite')){closeModal();return}const p=products.find(x=>x.id===$('#stock-product').value),qty=Number($('#stock-qty').value),type=$('#stock-action').value,reason=$('#stock-reason').value;if(!p||qty<1)return;if(type==='increase'){p.stock+=qty}else{if(qty>p.stock)return toast('Cannot reduce stock below zero');p.stock-=qty}notifications.unshift({id:Date.now(),type:'Stock',title:`Stock ${type}d`,from:roles[currentRole].name,to:'Administrator, Store Manager',audience:['admin','manager'],detail:`${p.name}: ${type==='increase'?'+':'-'}${qty} units · ${reason}`,received:'Just now',read:false,readBy:{}});saveSharedStoreState();updateNotificationBadge();closeModal();render(active==='Products'?'Products':'Overview');toast(`${p.name} stock updated`);return}
 if(mode==='new-order'){if(!can('createOrder')){closeModal();return}const customer=$('#o-customer').value.trim(),item=$('#o-product').value,qty=Number($('#o-qty').value)||1,p=products.find(x=>x.name===item);if(!customer||!p)return;if(qty>p.stock)return toast(`Only ${p.stock} units available`);p.stock-=qty;orders.unshift({id:`#${Math.floor(48200+Math.random()*700)}`,customer,email:'',item,qty,total:p.price*qty,status:'Ordered',time:'just now'});notifications.unshift({id:Date.now(),type:'Order',title:'New order created',from:roles[currentRole].name,to:'Administrator, Store Manager',audience:['admin','manager'],detail:`${customer} · ${item} × ${qty} · ${money(p.price*qty)} · Status: Ordered`,received:'Just now',read:false,readBy:{}});saveSharedStoreState();updateNotificationBadge();closeModal();renderOrders();toast('Order created and stock reserved');return}
 if(mode==='order-detail'){const o=orders.find(x=>x.id===f.dataset.orderId);if(currentRole==='customer'){closeModal();toast('Customers can view order status but cannot change it');return}if(o&&can('orderStatus')){o.status=$('#detail-status').value;notifications.unshift({id:Date.now(),type:'Order',title:`${o.id} status updated`,from:roles[currentRole].name,to:'Administrator, Store Manager',audience:['admin','manager'],detail:`${o.customer} · ${o.status}`,received:'Just now',read:false,readBy:{}});
 if(o.email)notifications.unshift({id:Date.now()+1,type:'Order',title:`${o.id} status updated`,from:'Veloura Store',to:`${o.customer} (Customer)`,audience:['customer'],customer:o.customer,customerEmail:o.email,detail:`Your order is now ${o.status}.`,received:'Just now',read:false,readBy:{}});
 saveSharedStoreState();updateNotificationBadge();closeModal();renderOrders();toast(`${o.id} status saved`)}else closeModal();return}
 if(mode==='order-filter'){orderFilter=$('#order-filter-modal').value;closeModal();renderOrders();return}
 if(mode==='segment'){const v=$('#segment-filter').value;closeModal();renderCustomers(v==='All'?customers:customers.filter(c=>c.segment===v));return}
 if(mode==='new-customer'){if(!can('customerWrite')){closeModal();return}const name=$('#c-name').value.trim(),email=$('#c-email').value.trim();if(!name||!email)return;customers.unshift({name,email,orders:0,value:0,segment:'New'});closeModal();renderCustomers();toast('Customer added');return}
 if(mode==='checkout'){placeCustomerOrder();return}
 if(mode==='notifications'||mode==='notification-preview'){closeModal();return}
 closeModal();
});
$('#search').addEventListener('input',e=>{if(active!=='Products')return;const q=e.target.value.toLowerCase().trim();renderProducts(q?products.filter(p=>`${p.name} ${p.id} ${p.category}`.toLowerCase().includes(q)):products)});
$('#search').addEventListener('keydown',e=>{if(e.key!=='Enter')return;const q=e.target.value.toLowerCase().trim();if(!q)return;const p=products.find(x=>`${x.name} ${x.id} ${x.category}`.toLowerCase().includes(q));const o=orders.find(x=>`${x.id} ${x.customer} ${x.item}`.toLowerCase().includes(q));const c=customers.find(x=>`${x.name} ${x.email}`.toLowerCase().includes(q));if(p&&roles[currentRole].nav.includes('Products')){go('Products');setTimeout(()=>openProduct(p.id),0)}else if(o&&roles[currentRole].nav.includes('Orders')){go('Orders');setTimeout(()=>document.querySelector(`[data-open-order="${o.id}"]`)?.click(),0)}else if(c&&roles[currentRole].nav.includes('Customers')){go('Customers');setTimeout(()=>document.querySelector(`[data-customer="${c.name}"]`)?.click(),0)}else toast('No matching record')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#modal').classList.contains('hidden')){closeModal();return}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(currentRole)$('#search').focus()}});
window.addEventListener('storage',e=>{
 if(e.key==='velouraOrders'&&e.newValue){try{orders=JSON.parse(e.newValue)}catch(_){}}
 if(e.key==='velouraNotifications'&&e.newValue){try{notifications=JSON.parse(e.newValue)}catch(_){}}
 if(currentRole){updateNotificationBadge();if(active==='Orders')renderOrders();else if(active==='Overview')renderOverview();}
});
window.addEventListener('popstate',()=>{if(currentRole)go('Overview')});
document.body.classList.toggle('dark',dark);$('#theme').textContent=dark?'☀':'☾';updateCartBadge();
if(currentRole&&roles[currentRole])showApp();else {currentRole=null;sessionStorage.removeItem('lumamerceRole');showLogin();fillLoginForRole();}
