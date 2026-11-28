const places = [
  {id:'kashi-oldcity',name:'喀什古城',area:'喀什',kind:'photo',subtitle:'老城街巷 · 城市人文',lat:39.4704,lng:75.9898,tags:['街巷','人文','日落'],description:'以老城街巷、土黄色建筑与日常生活为主要拍摄主题。清晨街巷相对安静，傍晚侧光能呈现墙面纹理；拍摄居民肖像前应先征得同意。古城范围较大，标记为区域参考点。',season:'春秋较舒适',time:'清晨 / 日落前',access:'步行街巷；具体入口请现场确认',source:'https://zh.wikipedia.org/wiki/喀什老城',search:'Kashgar old city Xinjiang',rank:1,photoUrl:'https://images.unsplash.com/photo-1658423533759-9999274d7fe1?q=85&w=1400&auto=format&fit=crop',photoPage:'https://unsplash.com/photos/a-group-of-people-on-a-street-9dPU2Kgwa-w',photoCredit:'Amo Journey · Unsplash License',photoAlt:'新疆喀什古城街巷中的孩子们'},
  {id:'kashgar-gaotai',name:'高台民居片区',area:'喀什',kind:'photo',subtitle:'土崖建筑 · 高低层次',lat:39.4745,lng:75.9835,tags:['建筑','纹理','城市'],description:'高台民居片区具有鲜明的土崖聚落肌理，适合记录建筑层叠、门窗细节与街区视角。开放区域和可进入范围可能调整，拍摄前留意现场管理提示。',season:'春秋',time:'上午侧光 / 傍晚',access:'喀什市区；开放状态待现场核实',source:'https://zh.wikipedia.org/wiki/高台民居',search:'Gaotai residential area Kashgar',rank:2},
  {id:'idkah',name:'艾提尕尔清真寺周边',area:'喀什',kind:'photo',subtitle:'广场建筑 · 城市光影',lat:39.4708,lng:75.9881,tags:['建筑','广场','人文'],description:'以广场尺度、建筑外观和周边街区为拍摄方向。宗教场所请尊重礼仪与管理规定，未经许可不要拍摄礼拜者或进入限制区域。',season:'春秋',time:'上午 / 傍晚',access:'喀什市中心；场所规定优先',source:'https://zh.wikipedia.org/wiki/艾提尕尔清真寺',search:'Id Kah Mosque Kashgar',rank:3},
  {id:'karakul',name:'喀拉库勒湖',area:'克州',kind:'photo',subtitle:'慕士塔格峰倒影 · 高原湖',lat:38.4333,lng:75.0667,tags:['雪山','湖泊','高原'],description:'帕米尔高原上的湖泊与雪山组合，是南疆经典高原风光方向。天气变化快，风况会影响湖面倒影；高海拔环境需预留适应时间。坐标为湖区参考，不代表停车或观景入口。',season:'5–10 月常见旅行季',time:'清晨 / 傍晚',access:'喀什—塔县方向公路沿线；路况需出发前确认',source:'https://zh.wikipedia.org/wiki/喀拉库勒湖_(新疆)',search:'Karakul Lake Xinjiang Muztagh Ata',rank:4},
  {id:'baisha',name:'白沙湖景区',area:'克州',kind:'photo',subtitle:'白沙山 · 湖岸线',lat:38.8278,lng:75.2022,tags:['湖泊','沙丘','倒影'],description:'湖水、沙丘与远处山体构成层次分明的画面。适合留意湖岸曲线和风沙纹理；具体观景区、票务及开放情况以景区当日信息为准。',season:'春末至秋季',time:'上午 / 傍晚',access:'314 国道沿线景区；门票与开放情况待核实',source:'https://zh.wikipedia.org/wiki/白沙湖_(新疆)',search:'Baisha Lake Xinjiang Karakoram',rank:5},
  {id:'tashkurgan-stone',name:'石头城遗址',area:'克州',kind:'photo',subtitle:'古城遗址 · 金草滩',lat:37.7767,lng:75.2294,tags:['遗址','草原','日落'],description:'石头城遗址与金草滩湿地相邻，适合拍摄遗址轮廓、草滩水系和远山。日落前后光线较有层次；门票、开放时间及无人机规定请以现场公告为准。',season:'夏秋',time:'日落前后',access:'塔什库尔干县城附近；具体入口待核实',source:'https://zh.wikipedia.org/wiki/石头城遗址',search:'Stone City Tashkurgan Xinjiang',rank:6},
  {id:'muztagh',name:'慕士塔格峰观景沿线',area:'克州',kind:'photo',subtitle:'冰川雪峰 · 公路风景',lat:38.2700,lng:75.1100,tags:['雪山','公路','高原'],description:'沿喀喇昆仑公路远望慕士塔格峰，可寻找安全、允许停车的观景位置记录雪峰与公路尺度。此处为山体视野参考点，不建议在公路上停车或跨越护栏。',season:'夏秋能见度相对较好',time:'清晨 / 傍晚',access:'公路沿线，勿占道停车；路况待核实',source:'https://zh.wikipedia.org/wiki/慕士塔格峰',search:'Muztagh Ata mountain Xinjiang',rank:7},
  {id:'bandier',name:'班迪尔蓝湖观景点',area:'克州',kind:'photo',subtitle:'蓝色水库 · S 弯公路',lat:37.5540,lng:75.2830,tags:['湖泊','公路','俯瞰'],description:'塔县方向常见的路边取景点，重点是高处俯瞰的蓝色水面与山谷公路曲线。水位、颜色和可停车位置受季节影响，请仅在合法安全的停车点下车。',season:'夏秋 / 水位较佳时',time:'上午至午后',access:'喀喇昆仑公路塔县方向；勿占道停车',source:'https://zh.wikipedia.org/wiki/塔什库尔干塔吉克自治县',search:'Bandier Lake Xinjiang',rank:8},
  {id:'taheman',name:'塔合曼湿地',area:'克州',kind:'photo',subtitle:'湿地草原 · 雪山牧场',lat:37.8600,lng:75.1770,tags:['湿地','雪山','牧场'],description:'塔县附近的高原湿地与牧场适合用长焦压缩雪山、草原和毡房层次。牧场为生产生活空间，拍人和牲畜请保持距离并先征得同意。',season:'6–9 月草色较好',time:'清晨 / 日落前',access:'塔什库尔干县周边；具体停靠点以现场为准',source:'https://zh.wikipedia.org/wiki/塔什库尔干塔吉克自治县',search:'Tashkurgan grassland Xinjiang',rank:9,photoUrl:'https://images.unsplash.com/photo-1782735421709-5867192787db?q=85&w=1400&auto=format&fit=crop',photoPage:'https://unsplash.com/photos/animals-graze-in-a-lush-green-valley-with-snowy-mountains-cJd7ZZNJxUg',photoCredit:'Bo Zhang · Unsplash License',photoAlt:'塔什库尔干地区的雪山与牧场'},
  {id:'kizil',name:'克孜尔千佛洞',area:'阿克苏',kind:'photo',subtitle:'石窟遗址 · 克孜尔河谷',lat:41.7827,lng:82.5060,tags:['石窟','历史','河谷'],description:'龟兹石窟艺术的重要遗址，摄影方向以河谷地貌、遗址环境和获准拍摄的外部空间为主。洞窟内部拍摄规定可能严格，请以管理方要求为准。',season:'春秋',time:'上午 / 下午',access:'拜城县克孜尔乡附近；参观及拍摄规定待核实',source:'https://zh.wikipedia.org/wiki/克孜尔石窟',search:'Kizil Caves Xinjiang',rank:8},
  {id:'kuqa-canyon',name:'库车大峡谷',area:'阿克苏',kind:'photo',subtitle:'红层峡谷 · 岩壁纹理',lat:41.8720,lng:83.0150,tags:['峡谷','地貌','纹理'],description:'红色砂岩峡谷以岩层、光影和狭长空间见长。强日照下峡谷阴影反差较大，可留意早晚光线；景区开放、道路和极端天气提示需出发前确认。',season:'春秋',time:'上午较早 / 午后',access:'库车市北部方向景区；道路和开放状态待核实',source:'https://zh.wikipedia.org/wiki/天山神秘大峡谷',search:'Kuqa Grand Canyon Xinjiang',rank:10},
  {id:'hotan-market',name:'和田夜市',area:'和田',kind:'food',subtitle:'烤物 · 抓饭 · 夜间烟火',lat:37.1120,lng:79.9210,tags:['夜市','街头小吃','晚餐'],description:'和田夜间风味集中地的探索入口，适合从烤肉、烤蛋、各类面食和果品开始逛吃。摊位与营业时间会变化，以下店名为找店线索，建议到场后看实际营业与评价。',foods:[['烤肉 / 烤蛋','常见夜市烤物'],['和田抓饭','米饭与羊肉风味'],['烤包子 / 馕','现烤面食'],['石榴汁 / 时令果品','按季节供应']],shops:['和田夜市（综合摊区）','玫瑰花烤肉店（烤肉线索）','金驼铃餐厅（新疆菜线索）'],season:'全年（户外体验受季节影响）',time:'傍晚至夜间，具体营业待核实',access:'和田市区；地图点为夜市区域参考',source:'https://zh.wikipedia.org/wiki/和田市',rank:1},
  {id:'kashgar-bazaar',name:'喀什中西亚国际大巴扎',area:'喀什',kind:'food',subtitle:'巴扎市集 · 干果与地方小吃',lat:39.4820,lng:75.9855,tags:['巴扎','市集','小吃'],description:'适合把采购干果、香料与寻找本地小吃放在一次步行中。巴扎并非单一餐厅，具体铺位、营业时段会随日期和经营情况变化。',foods:[['烤包子','常见街头面点'],['馕与烤馕','地方主食'],['干果 / 坚果','市集特产'],['酸奶与时令饮品','视摊位供应']],shops:['喀什中西亚国际大巴扎（市集）','大巴扎周边餐饮铺（现场选择）'],season:'全年',time:'白天至傍晚；各铺位不同',access:'喀什市区；摊位与出入口以现场为准',source:'https://zh.wikipedia.org/wiki/喀什市',rank:2},
  {id:'kashgar-old-food',name:'古城老街风味片区',area:'喀什',kind:'food',subtitle:'老城茶馆 · 烤包子与抓饭',lat:39.4690,lng:75.9910,tags:['老城','茶馆','地方菜'],description:'以古城街巷中的餐馆、茶馆和小吃铺为主，适合边走边看菜单选择。店铺更新较快，这里提供区域和代表性菜品线索，不对特定店铺的营业状态作保证。',foods:[['烤包子','街巷常见面点'],['抓饭','羊肉 / 胡萝卜风味'],['手工酸奶','常见饮品甜品'],['鸽子汤','喀什常见地方菜']],shops:['百年老茶馆（老城区域）','努尔慷餐厅（晚餐 / 演出线索）','老城街巷沿街餐馆（现场选择）'],season:'全年',time:'午餐至晚间；店铺各异',access:'喀什古城步行区域',source:'https://zh.wikipedia.org/wiki/喀什老城',rank:3},
  {id:'hotan-bazaar',name:'和田团城片区',area:'和田',kind:'food',subtitle:'传统街巷 · 烤物与家常风味',lat:37.1080,lng:79.9270,tags:['街区','家常菜','小吃'],description:'团城保留传统街区氛围，可结合周边餐饮铺体验和田家常风味。将其视为寻味片区而非固定美食街；店名与实际经营情况建议临行前再核对。',foods:[['烤肉','常见地方烤物'],['和田抓饭','地方主食'],['薄皮包子','新疆面点'],['烤馕','主食 / 小吃']],shops:['踏吉美蓝餐厅（和田市餐饮线索）','千屋（餐饮线索）','团城周边餐馆（现场选择）'],season:'全年',time:'午餐至晚间',access:'和田市区步行街区',source:'https://zh.wikipedia.org/wiki/和田市',rank:4},
  {id:'kuqa-food',name:'库车老城寻味片区',area:'阿克苏',kind:'food',subtitle:'龟兹风味 · 烤包子与面食',lat:41.7140,lng:82.9600,tags:['老城','面食','地方菜'],description:'库车老城及市区餐饮铺可以作为体验龟兹与新疆地方饮食的起点。具体店铺信息会变化，建议以门店现场菜单和近期营业信息为准。',foods:[['库车大馕','地方特色馕饼'],['烤包子','常见面点'],['羊肉面食','地方餐饮选择'],['薄皮包子','新疆传统面点']],shops:['库车大馕城（大馕线索）','库车老城沿街餐馆（现场选择）','库车市区烤包子铺（看当日出炉）'],season:'全年',time:'午餐至晚间',access:'库车市区；步行范围依具体店铺而定',source:'https://zh.wikipedia.org/wiki/库车市',rank:5}
];

const regions = ['全部区域','喀什','克州','阿克苏','和田'];
const state = {layer:{photo:true,food:true},region:'全部区域',query:'',selected:null,sort:false};
const iconFor = p => p.kind === 'photo' ? '◉' : '✳';
const visiblePlaces = () => places.filter(p => state.layer[p.kind] && (state.region === '全部区域' || p.area === state.region) && `${p.name} ${p.area} ${p.subtitle} ${p.tags.join(' ')}`.toLowerCase().includes(state.query.toLowerCase()));

document.getElementById('photo-count').textContent = String(places.filter(p=>p.kind==='photo').length).padStart(2,'0');
document.getElementById('food-count').textContent = String(places.filter(p=>p.kind==='food').length).padStart(2,'0');
document.getElementById('detail-photo-count').textContent = String(places.filter(p=>p.kind==='photo').length).padStart(2,'0');
document.getElementById('detail-food-count').textContent = String(places.filter(p=>p.kind==='food').length).padStart(2,'0');

const regionEl = document.getElementById('regions');
regions.forEach(region => {
  const button = document.createElement('button');
  button.className = `region-button${region === state.region ? ' selected' : ''}`;
  button.innerHTML = `<span>${region}</span><span>${region === '全部区域' ? places.length : places.filter(p=>p.area===region).length}</span>`;
  button.addEventListener('click',()=>{state.region=region;render();fitVisible();});
  regionEl.append(button);
});

const map = new maplibregl.Map({
  container:'map',
  style:'https://tiles.openfreemap.org/styles/liberty',
  center:[79.5,39.2],
  zoom:5.8,
  minZoom:3,
  maxZoom:18,
  attributionControl:true,
  cooperativeGestures:true
});
map.on('zoomend',()=>{
  document.getElementById('map-region-label').textContent=map.getZoom()>=12?'街区与建筑':map.getZoom()>=9?'城市道路':map.getZoom()>=6?'县市道路':'区域主干道';
});
const markers = new Map();
places.forEach(p=>{
  const element=document.createElement('span');
  element.className=`pin-wrap ${p.kind}`;
  element.dataset.pin=p.id;
  element.innerHTML=`<span class="pin ${p.kind}">${iconFor(p)}</span>`;
  const popup=new maplibregl.Popup({offset:18,closeButton:true,closeOnClick:false}).setHTML(`<div class="popup-kicker">${p.area} · ${p.kind==='photo'?'摄影机位':'美食聚集地'}</div><div class="popup-name">${p.name}</div>`);
  // Keep the DOM marker pixel-aligned so fractional zooms cannot visibly
  // separate the icon from its geographic coordinate.
  const marker=new maplibregl.Marker({element,anchor:'center',subpixelPositioning:false}).setLngLat([p.lng,p.lat]).setPopup(popup);
  element.addEventListener('click',()=>selectPlace(p.id,false));
  markers.set(p.id,marker);
});

// Re-apply marker transforms after camera updates to keep anchors stable.
map.on('moveend',()=>{
  markers.forEach(marker=>{
    if(marker.getElement().isConnected) marker.setLngLat(marker.getLngLat());
  });
});

function render(){
  const list=document.getElementById('place-list');
  const items=visiblePlaces().sort((a,b)=>state.sort ? a.name.localeCompare(b.name,'zh-CN') : a.rank-b.rank);
  document.getElementById('result-count').textContent=String(items.length).padStart(2,'0');
  document.getElementById('map-count').textContent=`${items.length} 个地点`;
  document.getElementById('map-region-label').textContent=map.getZoom()>=12?'街区与建筑':map.getZoom()>=9?'城市道路':map.getZoom()>=6?'县市道路':'区域主干道';
  document.querySelectorAll('.region-button').forEach(b=>b.classList.toggle('selected',b.firstElementChild.textContent===state.region));
  list.replaceChildren();
  if(!items.length){list.innerHTML='<div class="no-results">没有找到匹配地点</div>';}
  for(const p of items){
    const button=document.createElement('button');
    button.className=`place-card${state.selected===p.id?' selected':''}`;
    button.innerHTML=`<span class="place-icon ${p.kind}">${iconFor(p)}</span><span class="place-meta"><span class="place-title">${p.name}</span><span class="place-sub">${p.area} · ${p.subtitle}</span></span><span class="place-kind">${p.kind==='photo'?'PHOTO':'FOOD'}</span>`;
    button.addEventListener('click',()=>selectPlace(p.id,true));list.append(button);
  }
  markers.forEach((m,id)=>{const p=places.find(x=>x.id===id);if(items.includes(p)){m.addTo(map);}else m.remove();});
  if(state.selected&&!items.some(p=>p.id===state.selected)){state.selected=null;showEmpty();}
}

function fitVisible(){const items=visiblePlaces();if(items.length){const bounds=new maplibregl.LngLatBounds();items.forEach(p=>bounds.extend([p.lng,p.lat]));map.fitBounds(bounds,{padding:70,maxZoom:7,duration:650});}}
function selectPlace(id,pan){
  const p=places.find(x=>x.id===id);if(!p)return;
  state.selected=id;render();
  document.querySelectorAll('.pin-wrap').forEach(e=>e.classList.toggle('selected',e.dataset.pin===id));
  if(pan){map.flyTo({center:[p.lng,p.lat],zoom:Math.max(map.getZoom(),12),duration:650});markers.get(id).getPopup().addTo(map);}
  document.getElementById('detail-panel').classList.add('open');
  if(p.kind==='photo')showPhotoDetail(p);else showFoodDetail(p);
}
function showEmpty(){document.getElementById('detail-panel').classList.remove('open');}
function shell(p){return `<div class="detail-topline"><span class="detail-region">${p.area} / SOUTH XINJIANG</span><span class="detail-type${p.kind==='food'?' food':''}">${p.kind==='photo'?'摄影机位':'美食聚集地'}</span></div><h2 class="detail-title">${p.name}</h2><p class="detail-subtitle">${p.subtitle}</p><div class="detail-tags">${p.tags.map(t=>`<span class="detail-tag">${t}</span>`).join('')}</div><p class="detail-description">${p.description}</p>`;}
function facts(p){return `<div class="detail-section"><div class="section-label">出行与拍摄 <small>FIELD NOTES</small></div><div class="fact-grid"><div class="fact-item"><span>${p.kind==='photo'?'建议季节':'建议时段'}</span><b>${p.kind==='photo'?p.season:p.time}</b></div><div class="fact-item"><span>${p.kind==='photo'?'推荐时段':'交通 / 位置'}</span><b>${p.kind==='photo'?p.time:p.access}</b></div>${p.kind==='photo'?`<div class="fact-item"><span>到达提示</span><b>${p.access}</b></div><div class="fact-item"><span>坐标参考</span><b>${p.lat.toFixed(4)}, ${p.lng.toFixed(4)}</b></div>`:''}</div></div>`;}
function detailActions(p){return `<div class="detail-actions"><button class="action-button primary" data-action="fly">地图定位 ↗</button><button class="action-button" data-action="copy">复制坐标</button><a class="action-button" href="https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lng}#map=14/${p.lat}/${p.lng}" target="_blank" rel="noreferrer" style="text-decoration:none">打开地图 ↗</a></div>`;}
function wireActions(p){document.querySelector('[data-action="fly"]')?.addEventListener('click',()=>{map.flyTo({center:[p.lng,p.lat],zoom:Math.max(12,map.getZoom()),duration:700});markers.get(p.id).getPopup().addTo(map);});document.querySelector('[data-action="copy"]')?.addEventListener('click',async e=>{try{await navigator.clipboard.writeText(`${p.lat}, ${p.lng}`);e.currentTarget.textContent='已复制坐标';}catch{e.currentTarget.textContent=`${p.lat}, ${p.lng}`;}});}
function showPhotoDetail(p){
  const panel=document.getElementById('detail-panel');
  const verifiedPhoto=p.photoUrl?`<img src="${p.photoUrl}" alt="${p.photoAlt||p.name+' 摄影示例'}" loading="eager"><a class="image-credit" href="${p.photoPage}" target="_blank" rel="noreferrer">${p.photoCredit} ↗</a>`:`<div class="photo-placeholder"><span class="placeholder-shape"></span><span>正在查找可展示的实拍影像</span><small>WIKIMEDIA COMMONS · LICENSED MEDIA</small></div>`;
  const verifiedNote=p.photoUrl?`<div class="image-fallback image-confirmed">已核验：这张样片为该地点（或同一旅行区域）的实拍图，来源 <a href="${p.photoPage}" target="_blank" rel="noreferrer">Unsplash 原图页 ↗</a>；${p.photoCredit}。</div>`:`<div class="image-fallback">正在检索 Wikimedia Commons 的公开图片；若未显示，请稍后重试或查看<a href="https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=${encodeURIComponent(p.search)}" target="_blank" rel="noreferrer">图片搜索结果 ↗</a>。</div>`;
  panel.innerHTML=`<article class="detail-content"><div class="detail-photo">${verifiedPhoto}</div><div class="detail-body">${shell(p)}<div class="detail-section"><div class="section-label">摄影示例 <small>真实地点图片</small></div>${verifiedNote}</div>${facts(p)}<div class="detail-section"><div class="section-label">位置与核验 <small>LOCATION</small></div><span class="verify-badge">路线 / 开放信息待出行前核实</span><p class="source-note">坐标为地点区域参考，不保证对应入口、机位或实时通行。资料线索：<a href="${p.source}" target="_blank" rel="noreferrer">基础地点资料 ↗</a></p></div>${detailActions(p)}</div></article>`;
  wireActions(p);if(!p.photoUrl)loadCommonsPhoto(p,panel);
}
function showFoodDetail(p){
  const panel=document.getElementById('detail-panel');panel.innerHTML=`<article class="detail-content"><div class="detail-photo food-hero"><div class="photo-placeholder"><span class="placeholder-shape"></span><span>${p.name}</span><small>FOOD DISTRICT · LOCATION GUIDE</small></div><div class="image-credit">已整理店名与代表菜</div></div><div class="detail-body">${shell(p)}<div class="detail-section"><div class="section-label">当地风味 <small>LOCAL FLAVORS</small></div><div class="food-list">${p.foods.map(row=>`<div class="food-row"><span>${row[0]}</span><span>${row[1]}</span></div>`).join('')}</div></div><div class="detail-section"><div class="section-label">店名与寻味线索 <small>PLACES TO TRY</small></div><div class="food-list">${p.shops.map((s,i)=>`<div class="food-row"><span>${s}</span><span>${i===0?'优先线索':'到店核验'}</span></div>`).join('')}</div><p class="source-note">店名来自公开旅行笔记与地图检索线索；营业状态、地址和菜单变动很快，请出发前在地图或电话核验。</p></div>${facts(p)}<div class="detail-section"><span class="verify-badge">店铺资料需出行前复核</span><p class="source-note">坐标为片区参考。<a href="${p.source}" target="_blank" rel="noreferrer">地点资料线索 ↗</a></p></div>${detailActions(p)}</div></article>`;
  wireActions(p);
}
async function loadCommonsPhoto(p,panel){
  const fallback=panel.querySelector('.image-fallback');
  const params=new URLSearchParams({action:'query',generator:'search',gsrsearch:`filetype:bitmap ${p.search}`,gsrnamespace:'6',gsrlimit:'10',prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:'1000',format:'json',origin:'*'});
  try{
    const response=await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);if(!response.ok)throw new Error('request failed');
    const data=await response.json();const pages=Object.values(data.query?.pages||{}).filter(page=>page.imageinfo?.[0]?.thumburl);
    pages.sort((a,b)=>scoreImage(b.title,p)-scoreImage(a.title,p));const page=pages[0];if(!page)throw new Error('no image');
    if(!panel.isConnected||!panel.querySelector('.detail-photo'))return;
    const info=page.imageinfo[0],meta=info.extmetadata||{},creator=stripHtml(meta.Artist?.value||'作者信息见原页'),license=stripHtml(meta.LicenseShortName?.value||'许可见原页');
    const frame=panel.querySelector('.detail-photo');frame.innerHTML=`<img src="${info.thumburl}" alt="${p.name} 实拍示例" loading="eager"><a class="image-credit" href="${info.descriptionurl}" target="_blank" rel="noreferrer" title="${creator} · ${license}">${creator} · ${license} ↗</a>`;
    frame.querySelector('img').addEventListener('error',()=>{frame.innerHTML=`<div class="image-placeholder">图片加载失败；<a href="${info.descriptionurl}" target="_blank" rel="noreferrer">查看原图与许可 ↗</a></div>`;});
    if(fallback)fallback.innerHTML=`图片来源：<a href="${info.descriptionurl}" target="_blank" rel="noreferrer">Wikimedia Commons 原图页 ↗</a> · ${creator} · ${license}。请遵循原页面许可。`;
  }catch{
    if(fallback&&panel.isConnected)fallback.innerHTML=`暂时没有检索到可确认的公开图片。不会以不相关素材代替。<a href="https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=${encodeURIComponent(p.search)}" target="_blank" rel="noreferrer">在 Wikimedia Commons 查看实拍搜索结果 ↗</a>。`;
  }
}
function scoreImage(title,p){const t=title.toLowerCase(),terms=p.search.toLowerCase().split(/\s+/);return terms.reduce((n,w)=>n+(t.includes(w)?4:0),0)+(t.match(/photo|view|landscape|old.?city|lake|mountain/gi)||[]).length;}
function stripHtml(value){const node=document.createElement('div');node.innerHTML=value;return(node.textContent||'').trim().replace(/\s+/g,' ').slice(0,70)||'作者信息见原页';}

document.querySelectorAll('.layer-chip').forEach(button=>button.addEventListener('click',()=>{const layer=button.dataset.layer;state.layer[layer]=!state.layer[layer];button.classList.toggle('active',state.layer[layer]);render();}));
document.getElementById('search').addEventListener('input',e=>{state.query=e.target.value;render();});
document.getElementById('clear-filters').addEventListener('click',()=>{state.region='全部区域';state.query='';state.layer={photo:true,food:true};document.getElementById('search').value='';document.querySelectorAll('.layer-chip').forEach(b=>b.classList.add('active'));render();fitVisible();});
document.getElementById('sort-button').addEventListener('click',e=>{state.sort=!state.sort;e.currentTarget.innerHTML=`${state.sort?'↕':'⌄'} <span>${state.sort?'名称':'推荐'}</span>`;render();});
document.getElementById('locate-button').addEventListener('click',fitVisible);
document.getElementById('zoom-in').addEventListener('click',()=>map.zoomIn());document.getElementById('zoom-out').addEventListener('click',()=>map.zoomOut());
document.getElementById('about-button').addEventListener('click',()=>document.getElementById('about-dialog').showModal());
document.addEventListener('keydown',e=>{if(e.key==='/'&&document.activeElement.tagName!=='INPUT'){e.preventDefault();document.getElementById('search').focus();}if(e.key==='Escape')document.getElementById('detail-panel').classList.remove('open');});
render();
if(map.loaded())fitVisible();else map.once('load',fitVisible);


function mountDetailDismiss(panel){
  panel.insertAdjacentHTML('afterbegin','<button class="detail-dismiss" type="button" aria-label="收起地点详情" title="收起详情">⌄</button>');
  panel.querySelector('.detail-dismiss').addEventListener('click',()=>panel.classList.remove('open'));
}
const showPhotoDetailBase=showPhotoDetail;
showPhotoDetail=function(p){showPhotoDetailBase(p);mountDetailDismiss(document.getElementById('detail-panel'));};
const showFoodDetailBase=showFoodDetail;
showFoodDetail=function(p){showFoodDetailBase(p);mountDetailDismiss(document.getElementById('detail-panel'));};
const mobileDetailPanel=document.getElementById('detail-panel');
let detailTouchStart=null;
mobileDetailPanel.addEventListener('touchstart',e=>{if(e.target.closest('.detail-photo')&&mobileDetailPanel.scrollTop===0)detailTouchStart=e.touches[0].clientY;},{passive:true});
mobileDetailPanel.addEventListener('touchend',e=>{if(detailTouchStart!==null&&e.changedTouches[0].clientY-detailTouchStart>80)mobileDetailPanel.classList.remove('open');detailTouchStart=null;},{passive:true});
mobileDetailPanel.addEventListener('touchcancel',()=>{detailTouchStart=null;},{passive:true});
