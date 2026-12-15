/* 体液沾染层 · 9 部位 × 5 液体，0–5 级 · 修复版 v2
   修复清单：
   1. fluidDecay 里 hours<=0 早退
   2. fluidTotal 在 S.fluids 缺字段时兜底
   3. freshFluids 保证所有字段存在
*/

const BODY_PARTS = ["hair","face","mouth","chest","belly","back","hole","legs","feet"];
const PART_NAMES = {
  hair:"头发", face:"脸", mouth:"口", chest:"胸", belly:"腹",
  back:"背", hole:"后穴", legs:"腿", feet:"足"
};
const FLUIDS = ["semen","honey","saliva","mud","blood"];
const FLUID_NAMES = {
  semen:"精液", honey:"蜜", saliva:"涎", mud:"泥", blood:"血"
};
const FLUID_COLORS = {
  semen:"#e8e8e0", honey:"#d4a03c", saliva:"#a8c8d8", mud:"#7a6a52", blood:"#8a2434"
};
const LEVEL_NAMES = ["干净","微沾","明显","狼藉","不堪","满溢"];

function freshFluids(){
  const o = {};
  BODY_PARTS.forEach(p => {
    o[p] = {};
    FLUIDS.forEach(f => { o[p][f] = 0; });
  });
  return o;
}

function ensureFluidsShape(){
  if(!S.fluids || typeof S.fluids !== "object") S.fluids = freshFluids();
  BODY_PARTS.forEach(p => {
    if(!S.fluids[p] || typeof S.fluids[p] !== "object") S.fluids[p] = {};
    FLUIDS.forEach(f => {
      if(typeof S.fluids[p][f] !== "number" || isNaN(S.fluids[p][f])) S.fluids[p][f] = 0;
    });
  });
}

function stain(part, fluid, level){
  ensureFluidsShape();
  if(!S.fluids[part]) return;
  S.fluids[part][fluid] = clamp((S.fluids[part][fluid]||0) + level, 0, 5);
}

function fluidTotal(){
  if(!S.fluids) return 0;
  let t = 0;
  BODY_PARTS.forEach(p => {
    if(!S.fluids[p]) return;
    FLUIDS.forEach(f => { t += S.fluids[p][f] || 0; });
  });
  return t;
}

function fluidTier(){
  const t = fluidTotal();
  if(t === 0) return 0;
  if(t <= 20) return 1;
  if(t <= 60) return 2;
  if(t <= 120) return 3;
  return 4;
}

function fluidDecay(hours){
  if(!S.fluids) return;
  if(!hours || hours <= 0) return;
  const step = Math.floor(hours / 4);
  if(step <= 0) return;
  BODY_PARTS.forEach(p => {
    if(!S.fluids[p]) return;
    FLUIDS.forEach(f => {
      S.fluids[p][f] = Math.max(0, (S.fluids[p][f]||0) - step);
    });
  });
}

function washBody(){
  S.fluids = freshFluids();
}

function fluidReactLine(){
  const lines = [
    "他看了你一眼，没说什么。",
    "他鼻子动了一下，多看了你两眼。",
    "他往旁边挪了半步，眼神在你身上停了一会儿。",
    "他压低声音跟同伴说了句什么，两个人都看过来。",
    "他直接吹了声口哨，手往腰上一搭。"
  ];
  return lines[fluidTier()];
}

function fluidSummary(){
  if(!S.fluids) return "干净";
  const out = [];
  BODY_PARTS.forEach(p => {
    if(!S.fluids[p]) return;
    FLUIDS.forEach(f => {
      const v = S.fluids[p][f] || 0;
      if(v > 0) out.push(PART_NAMES[p] + "·" + FLUID_NAMES[f] + " " + v);
    });
  });
  return out.length ? out.join("　") : "干净";
}

function partFluidInfo(part){
  if(!S.fluids || !S.fluids[part]) return {fluid:null, level:0};
  let best = null, bestV = 0;
  FLUIDS.forEach(f => {
    const v = S.fluids[part][f] || 0;
    if(v > bestV){ bestV = v; best = f; }
  });
  return {fluid:best, level:bestV};
}

function renderFluidPanel(){
  let html = `<div class="space-y-2">`;
  html += `<div class="p-2.5 rounded-lg bg-zinc-950/70 border border-zinc-800/70 text-[10px] text-zinc-400 flex justify-between">`;
  html += `<span>总量 ${fluidTotal()} / 225</span><span>${LEVEL_NAMES[fluidTier()]}</span>`;
  html += `</div>`;
  html += `<div class="grid grid-cols-3 gap-1.5">`;
  BODY_PARTS.forEach(p => {
    const info = partFluidInfo(p);
    const color = info.fluid ? FLUID_COLORS[info.fluid] : "#27272a";
    const label = info.fluid ? FLUID_NAMES[info.fluid] : "—";
    const lv = info.level;
    html += `<div class="p-1.5 rounded-lg bg-zinc-950/60 border border-zinc-800/70">
      <div class="flex items-center justify-between mb-1">
        <span class="text-[9px] text-zinc-400">${PART_NAMES[p]}</span>
        <span class="text-[9px] font-mono" style="color:${color}">${lv}</span>
      </div>
      <div class="h-1 rounded-full bg-zinc-800 overflow-hidden">
        <div class="h-full" style="width:${lv*20}%;background:${color}"></div>
      </div>
      <div class="text-[8px] text-zinc-600 mt-0.5">${label}</div>
    </div>`;
  });
  html += `</div>`;
  html += `<div class="p-2.5 rounded-lg bg-zinc-950/60 border border-zinc-800/70 text-[9px] text-zinc-500 leading-relaxed max-h-20 overflow-y-auto">`;
  html += fluidSummary();
  html += `</div></div>`;
  return html;
}
