/* 合欢阁 · 界面与行动 · 修复版 v2
   修复清单：
   1. toySettlePanel 显示的是加过之后的值 → useToy 返回 before 快照，面板显示 before→after
   2. applyToy 里 advance 后再渲染，确保时间同步
*/

function doToysCatalog(){
  const cats=["全部","入体","束缚","震动","灵纹","妖兽","膏脂"];
  let html=`<div class="space-y-2">`;
  html+=`<div class="p-3 rounded-xl bg-zinc-950/70 border border-zinc-800/70 text-[11px] text-zinc-400 leading-relaxed">${SHOP_TOYS.desc}</div>`;
  html+=`<div class="flex flex-wrap gap-1.5">`;
  cats.forEach(c=>{
    html+=`<button onclick="filterToys('${c}')" class="px-2.5 py-1 rounded-lg text-[10px] border bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-violet-500/40">${c}</button>`;
  });
  html+=`</div>`;
  html+=`<div id="toys-catalog" class="space-y-2">`;
  html+=renderToysCatalog("全部");
  html+=`</div>`;
  html+=`<div class="p-3 rounded-xl bg-zinc-950/60 border border-zinc-800/70 text-[10px] text-zinc-500 leading-relaxed space-y-1">`;
  SHOP_TOYS.notes.forEach(n=>{html+=`<div>· ${n}</div>`});
  html+=`</div></div>`;
  openModal("合欢阁 · 器物图鉴",html);
}

function renderToysCatalog(cat){
  const list=cat==="全部"?SHOP_TOYS.goods:SHOP_TOYS.goods.filter(g=>g.cat===cat);
  let html="";
  list.forEach(g=>{
    const p=g.price[0]===g.price[1]?g.price[0]+" "+PRICE_UNITS[g.unit].name:g.price[0]+"~"+g.price[1]+" "+PRICE_UNITS[g.unit].name;
    html+=`<div class="p-3 rounded-xl bg-zinc-950/60 border border-zinc-800/70 space-y-1">
      <div class="flex justify-between items-start gap-2">
        <span class="text-zinc-200 text-[12px]">${g.name}</span>
        <span class="text-amber-300 font-mono text-[11px] shrink-0">${p}</span>
      </div>
      <div class="text-[10px] text-zinc-500">${g.cat}</div>
      <div class="text-[10px] text-zinc-400 leading-relaxed"><span class="text-zinc-600">形制　</span>${g.form}</div>
      <div class="text-[10px] text-zinc-400 leading-relaxed"><span class="text-zinc-600">材质　</span>${g.mat}</div>
      <div class="text-[10px] text-zinc-400 leading-relaxed"><span class="text-zinc-600">用法　</span>${g.use}</div>
      <div class="text-[10px] text-rose-300/80 leading-relaxed"><span class="text-zinc-600">禁忌　</span>${g.ban}</div>
    </div>`;
  });
  return html;
}

function filterToys(cat){
  const box=document.getElementById('toys-catalog');
  if(box)box.innerHTML=renderToysCatalog(cat);
}

function doUseToy(){
  const owned=Object.keys(S.inventory).filter(k=>TOY_EFFECTS[k]&&S.inventory[k]>0);
  if(owned.length===0){
    showPage("<p>匣子里空着。</p>",["没有器物可用"]);
    showToast('没有器物可用','warning');
    return;
  }
  let html=`<div class="space-y-2">`;
  html+=`<div class="text-[11px] text-zinc-500">选一件器物。</div>`;
  html+=`<div class="space-y-1.5">`;
  owned.forEach(name=>{
    const def=TOY_EFFECTS[name];
    html+=`<div class="shop-item">
      <div class="flex-1 min-w-0">
        <div class="text-zinc-200 truncate">${name}</div>
        <div class="text-[10px] text-zinc-500 mt-0.5">持有 ${S.inventory[name]} 件　${def.type}</div>
      </div>
      <button onclick="applyToy('${name}')" class="shrink-0 px-2.5 py-1 rounded-lg bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/40 text-[10px] text-violet-200 transition">使用</button>
    </div>`;
  });
  html+=`</div></div>`;
  openModal("用器物",html);
}

function applyToy(name){
  closeModal();
  const r=useToy(name);
  if(!r)return;
  S.inventory[name]--;
  if(S.inventory[name]<=0)delete S.inventory[name];
  addActiveToy(name);
  advance(0.5);
  const sys=toySettlePanel(r);
  showPage("<p>"+r.desc+"</p><p>"+r.after+"</p>",sys);
  showToast('已使用 '+name,'success');
}

function doToysBargain(){
  const owned=SHOP_TOYS.goods;
  let html=`<div class="space-y-2">`;
  html+=`<div class="p-3 rounded-xl bg-zinc-950/70 border border-zinc-800/70 text-[11px] text-zinc-400">当前好感 ${(S.toys.favor||0)} / 100　${toysFavorTier().name}　折扣 ${Math.round(toysFavorTier().discount*100)}%</div>`;
  html+=`<div class="space-y-1.5">`;
  owned.forEach(g=>{
    html+=`<div class="shop-item">
      <div class="flex-1 min-w-0">
        <div class="text-zinc-200 truncate">${g.name}</div>
        <div class="text-[10px] text-zinc-500 mt-0.5">${g.price[0]} ${PRICE_UNITS[g.unit].name}　现价 ${toysPrice(g)}</div>
      </div>
      <button onclick="tryBargain('${g.name}')" class="shrink-0 px-2.5 py-1 rounded-lg bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/40 text-[10px] text-violet-200 transition">议价</button>
    </div>`;
  });
  html+=`</div></div>`;
  openModal("议价",html);
}

function tryBargain(name){
  const g=SHOP_TOYS.goods.find(x=>x.name===name);
  if(!g)return;
  const r=toysBargain(g);
  advance(0.25);
  closeModal();
  showPage("<p>"+r.text+"</p>",[
    "掷得 "+r.roll+"，需 ≥"+r.need+"，"+(r.pass?"成功":"失败"),
    r.pass?("可减 "+r.cut+" "+PRICE_UNITS[g.unit].name):"价格不变",
    "好感 "+(S.toys.favor||0)+" / 100"
  ]);
  showToast(r.pass?'议价成功':'议价失败',r.pass?'success':'warning');
}

function doToysCredit(){
  const used=toysCreditUsed();
  const limit=toysCreditLimit();
  showPage("<p>掌柜翻开册子，把笔搁在册页上。</p>",[
    "当前好感 "+(S.toys.favor||0)+" / 100",
    "档位　"+toysFavorTier().name,
    "赊账额度　中品 "+limit,
    "已用　中品 "+used,
    "剩余　中品 "+(limit-used)
  ]);
}

function doToysRepay(){
  const used=toysCreditUsed();
  if(used<=0){
    showPage("<p>掌柜翻了翻册子。</p>",["没有未清的账"]);
    return;
  }
  const costWen=toWen(used,"zhong");
  if(walletTotalWen()<costWen){
    showPage("<p>掌柜看了看{名}的钱袋。</p>",[
      "欠账　中品 "+used,
      "钱不够"
    ]);
    return;
  }
  payWen(costWen);
  toysRepay(used);
  advance(0.25);
  showPage("<p>掌柜把册子上那一行划掉了，笔尖在纸上顿了一下。</p>",[
    "已还清　中品 "+used,
    "好感 +8，当前 "+(S.toys.favor||0)+" / 100"
  ]);
  showToast('账已还清','success');
}

function toysInnerRoom(){
  const tier=toysFavorTier();
  if(!tier.inner){
    showPage("<p>掌柜把帘子按住了。</p><p>「里间要熟人带。」她说。</p>",[
      "当前好感 "+(S.toys.favor||0)+" / 100",
      "需好感 50 以上方可入里间"
    ]);
    return;
  }
  if(toysCreditUsed()>0){
    showPage("<p>掌柜看了{名}一眼，没掀帘子。</p><p>「账先还了。」她说。</p>",[
      "赊账未清　中品 "+toysCreditUsed(),
      "还清后方可入里间"
    ]);
    return;
  }
  advance(0.5);
  let html=`<div class="space-y-2">`;
  html+=`<div class="p-3 rounded-xl bg-zinc-950/70 border border-zinc-800/70 text-[11px] text-zinc-400 leading-relaxed">掌柜掀开帘子，里面比外间暗，架子上摆着玉匣，匣上没贴签。</div>`;
  html+=`<div class="space-y-1.5">`;
  TOYS_INNER.forEach(g=>{
    html+=`<div class="p-3 rounded-xl bg-zinc-950/60 border border-zinc-800/70 space-y-1">
      <div class="flex justify-between items-start gap-2">
        <span class="text-zinc-200 text-[12px]">${g.name}</span>
        <span class="text-amber-300 font-mono text-[11px] shrink-0">${g.ask}</span>
      </div>
      <div class="text-[10px] text-zinc-400 leading-relaxed">${g.desc}</div>
    </div>`;
  });
  html+=`</div></div>`;
  S.toys.innerRoom=true;
  openModal("合欢阁 · 里间",html);
  showToast('里间已开','success');
}
