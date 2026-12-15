/* DoL 式地图渲染 · 修复版 v2
   修复清单：
   1. renderMapCard 里 REGIONS 未定义时兜底
   2. mapView.w / h 未初始化时 clampPan 早退
   3. bindMapInteractions 每次绑定都重新赋值 zoomAt
*/

let mapView = {
  scale:1, tx:0, ty:0,
  drag:false, moved:false,
  sx:0, sy:0, ox:0, oy:0,
  base:1, w:0, h:0, inited:false
};

function renderMapCard(){
  const vp = document.getElementById('mapViewport');
  const cv = document.getElementById('mapCanvas');
  if(!vp || !cv) return;

  if(typeof REGIONS === "undefined" || !REGIONS){
    console.warn('[renderMapCard] REGIONS 未定义，跳过地图渲染');
    return;
  }

  const curRegion = (typeof regionOfNode === "function" ? regionOfNode(S.loc) : null) || S.loc;

  const keys = Object.keys(REGIONS).filter(k => {
    const r = REGIONS[k];
    if(typeof r.unlock === "function"){
      try{ return r.unlock() === true }catch(e){ return false }
    }
    return true;
  });

  const cols = 4;
  const cellW = 104;
  const cellH = 88;
  const pad = 16;
  const rows = Math.ceil(keys.length / cols);
  const w = cols * cellW + pad * 2;
  const h = rows * cellH + pad * 2;

  let html = "";

  keys.forEach((k, i) => {
    const r = REGIONS[k];
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = pad + col * cellW;
    const y = pad + row * cellH;
    const here = k === curRegion;
    const cls = r.safe ? "sect" : "out";
    html += `<div class="map-node ${here?'here':''} ${cls}" data-key="${k}" style="left:${x}px;top:${y}px;width:${cellW-12}px;height:${cellH-12}px">
      <i data-lucide="${r.icon}" class="w-4 h-4"></i>
      <span class="text-[10px] leading-tight text-center font-medium">${r.name}</span>
      <span class="text-[8px] text-zinc-600">${r.nodes.length} 处</span>
      ${here?'<span class="text-[8px] text-violet-300">当前</span>':''}
    </div>`;
  });

  cv.style.width = w + "px";
  cv.style.height = h + "px";
  cv.innerHTML = html;
  if(typeof lucide !== "undefined" && lucide.createIcons){
    try{ lucide.createIcons() }catch(e){}
  }

  mapView.w = w;
  mapView.h = h;
  bindMapInteractions();
}

function bindMapInteractions(){
  const vp = document.getElementById('mapViewport');
  const cv = document.getElementById('mapCanvas');
  if(!vp || !cv) return;

  const w = mapView.w;
  const h = mapView.h;
  if(!w || !h || w <= 0 || h <= 0){
    console.warn('[bindMapInteractions] 画布尺寸未初始化，跳过');
    return;
  }

  const vw = vp.clientWidth;
  const vh = vp.clientHeight;
  const base = Math.min(1, Math.min(vw/w, vh/h));
  mapView.base = base;

  if(!mapView.inited){
    mapView.scale = base;
    mapView.tx = (vw - w*base) / 2;
    mapView.ty = (vh - h*base) / 2;
    mapView.inited = true;
  }
  applyMapTransform();

  function applyMapTransform(){
    cv.style.transform = `translate(${mapView.tx}px,${mapView.ty}px) scale(${mapView.scale})`;
    const t = document.getElementById('mapZoomTxt');
    if(t) t.textContent = Math.round(mapView.scale*100) + "%";
  }

  function clampPan(){
    const sw = w * mapView.scale;
    const sh = h * mapView.scale;
    const minX = Math.min(0, vw - sw);
    const minY = Math.min(0, vh - sh);
    mapView.tx = Math.max(minX, Math.min(0, mapView.tx));
    mapView.ty = Math.max(minY, Math.min(0, mapView.ty));
    if(sw < vw) mapView.tx = (vw - sw) / 2;
    if(sh < vh) mapView.ty = (vh - sh) / 2;
  }

  function zoomAt(cx, cy, factor){
    const old = mapView.scale;
    const next = Math.max(base*0.8, Math.min(3, old*factor));
    if(next === old) return;
    const k = next / old;
    mapView.tx = cx - (cx - mapView.tx) * k;
    mapView.ty = cy - (cy - mapView.ty) * k;
    mapView.scale = next;
    clampPan();
    applyMapTransform();
  }

  /* 每次绑定都重新赋值，避免旧闭包引用过期尺寸 */
  mapView.zoomAt = zoomAt;
  mapView.vw = vw;
  mapView.vh = vh;

  if(vp.dataset.bound === "1") return;
  vp.dataset.bound = "1";

  vp.addEventListener('wheel', e => {
    e.preventDefault();
    const r = vp.getBoundingClientRect();
    mapView.zoomAt(e.clientX - r.left, e.clientY - r.top, e.deltaY < 0 ? 1.12 : 0.89);
  }, {passive:false});

  vp.addEventListener('pointerdown', e => {
    mapView.drag = true;
    mapView.moved = false;
    mapView.sx = e.clientX;
    mapView.sy = e.clientY;
    mapView.ox = mapView.tx;
    mapView.oy = mapView.ty;
    vp.classList.add('dragging');
    vp.setPointerCapture(e.pointerId);
  });

  vp.addEventListener('pointermove', e => {
    if(!mapView.drag) return;
    const dx = e.clientX - mapView.sx;
    const dy = e.clientY - mapView.sy;
    if(Math.abs(dx) > 4 || Math.abs(dy) > 4) mapView.moved = true;
    mapView.tx = mapView.ox + dx;
    mapView.ty = mapView.oy + dy;
    clampPan();
    applyMapTransform();
  });

  vp.addEventListener('pointerup', e => {
    mapView.drag = false;
    vp.classList.remove('dragging');
    if(!mapView.moved){
      const node = e.target.closest('.map-node');
      if(node){
        const k = node.getAttribute('data-key');
        if(k){
          const curRegion = (typeof regionOfNode === "function" ? regionOfNode(S.loc) : null) || S.loc;
          if(k === curRegion){
            openRegionPanel(k);
          }else{
            moveToRegion(k);
          }
        }
      }
    }
    mapView.moved = false;
  });

  vp.addEventListener('pointercancel', () => {
    mapView.drag = false;
    vp.classList.remove('dragging');
  });

  let pinchStart = 0;
  let pinchScale = 1;
  vp.addEventListener('touchstart', e => {
    if(e.touches.length === 2){
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStart = Math.hypot(dx, dy);
      pinchScale = mapView.scale;
    }
  }, {passive:true});

  vp.addEventListener('touchmove', e => {
    if(e.touches.length === 2 && pinchStart > 0){
      e.preventDefault();
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const d = Math.hypot(dx, dy);
      const r = vp.getBoundingClientRect();
      const cx = (e.touches[0].clientX + e.touches[1].clientX)/2 - r.left;
      const cy = (e.touches[0].clientY + e.touches[1].clientY)/2 - r.top;
      const target = Math.max(base*0.8, Math.min(3, pinchScale*(d/pinchStart)));
      zoomAt(cx, cy, target/mapView.scale);
    }
  }, {passive:false});

  vp.addEventListener('touchend', () => {
    pinchStart = 0;
  });
}

function mapZoomIn(){
  if(!mapView.zoomAt) return;
  mapView.zoomAt(mapView.vw/2, mapView.vh/2, 1.25);
}

function mapZoomOut(){
  if(!mapView.zoomAt) return;
  mapView.zoomAt(mapView.vw/2, mapView.vh/2, 0.8);
}

function mapReset(){
  const vp = document.getElementById('mapViewport');
  const cv = document.getElementById('mapCanvas');
  if(!vp || !cv) return;
  const vw = vp.clientWidth;
  const vh = vp.clientHeight;
  mapView.scale = mapView.base;
  mapView.tx = (vw - mapView.w*mapView.base)/2;
  mapView.ty = (vh - mapView.h*mapView.base)/2;
  cv.style.transform = `translate(${mapView.tx}px,${mapView.ty}px) scale(${mapView.scale})`;
  const t = document.getElementById('mapZoomTxt');
  if(t) t.textContent = Math.round(mapView.scale*100) + "%";
}

function openRegionPanel(regionKey){
  const r = REGIONS[regionKey];
  if(!r){ showToast('地点不存在','warning'); return; }
  const nodes = nodesOfRegion(regionKey);

  let html = `<div class="space-y-2">`;
  html += `<div class="p-3 rounded-xl bg-zinc-950/70 border border-zinc-800/70 text-[11px] text-zinc-400 leading-relaxed">${r.desc}</div>`;
  html += `<div class="text-[10px] text-zinc-500 mt-1">此处 ${nodes.length} 个地方</div>`;
  html += `<div class="space-y-1.5">`;
  nodes.forEach(n => {
    const here = n.key === S.loc;
    html += `<div class="shop-item">
      <div class="flex-1 min-w-0">
        <div class="text-zinc-200 truncate">${n.name}${here?' <span class="text-[9px] text-violet-300">当前</span>':''}</div>
        <div class="text-[10px] text-zinc-500 mt-0.5">${n.sub}</div>
      </div>
      <button onclick="moveToNode('${n.key}')" class="shrink-0 px-2.5 py-1 rounded-lg ${here?'bg-zinc-900 border border-zinc-800 text-zinc-600 cursor-not-allowed':'bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/40 text-violet-200'} text-[10px] transition" ${here?'disabled':''}>${here?'所在':'前往'}</button>
    </div>`;
  });
  html += `</div></div>`;

  openModal(r.name + " · " + r.sub, html);
}

function renderLocBar(){
  const bar = document.getElementById('loc-bar');
  if(!bar) return;
  if(typeof REGIONS === "undefined" || !REGIONS){ bar.innerHTML = ""; return; }
  const curRegion = (typeof regionOfNode === "function" ? regionOfNode(S.loc) : null) || S.loc;
  const r = REGIONS[curRegion];
  if(!r){ bar.innerHTML = ""; return; }
  const nodes = nodesOfRegion(curRegion);
  let html = `<div class="flex items-center gap-1.5 overflow-x-auto pb-0.5">`;
  html += `<span class="text-[9px] font-mono text-zinc-600 shrink-0">${r.name}</span>`;
  nodes.forEach(n => {
    const here = n.key === S.loc;
    html += `<button onclick="moveToNode('${n.key}')" class="shrink-0 px-2 py-1 rounded-md text-[10px] border transition ${here?'bg-violet-500/20 border-violet-500/50 text-violet-200':'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-violet-500/40'}">${n.name}</button>`;
  });
  html += `</div>`;
  bar.innerHTML = html;
}
