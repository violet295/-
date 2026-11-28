const places = [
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
