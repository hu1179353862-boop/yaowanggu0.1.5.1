/* DoL 式行动渲染 · 修复版 v2
   修复清单：
   1. renderFieldUnionActions 与 renderActions 无限递归（__inFieldRender 标志）
   2. renderCombatActions 同名覆盖（统一到本文件，data-combat.js 不再定义）
   3. renderFieldUnionActions 未定义时兜底清理 battle 态
   4. 行动函数执行抛错时捕获并提示，不静默失败
   5. 战斗态结构校验加强，enemies 为空时清理
*/

let __inFieldRender = false;
let __inCombatRender = false;

function resolveActionFn(fn){
  if(typeof fn === "function") return fn;
  if(typeof fn === "string" && typeof window[fn] === "function") return window[fn];
  return null;
}

function renderActions(){
  const g = document.getElementById('actions');
  if(!g){
    console.error('[renderActions] #actions 容器不存在');
    return;
  }
  g.innerHTML = "";

  /* 灵田联合双修态优先（防递归） */
  if(S.battle && S.battle.active === true && S.battle.type === "field"){
    if(__inFieldRender){
      console.warn('[renderActions] 检测到 field 递归，已中断');
      return;
    }
    if(typeof renderFieldUnionActions === "function"){
      __inFieldRender = true;
      try{
        renderFieldUnionActions();
      }catch(e){
        console.error('[renderActions] renderFieldUnionActions 抛错，回落普通行动', e);
        S.battle = null;
        __inFieldRender = false;
        renderActions();
        return;
      }finally{
        __inFieldRender = false;
      }
      return;
    }else{
      console.warn('[renderActions] renderFieldUnionActions 未定义，清理 battle 态');
      S.battle = null;
    }
  }

  /* 战斗态优先（防递归） */
  if(S.combat && S.combat.active === true){
    if(__inCombatRender){
      console.warn('[renderActions] 检测到 combat 递归，已中断');
      return;
    }
    if(Array.isArray(S.combat.enemies) && S.combat.enemies.length > 0){
      __inCombatRender = true;
      try{
        renderCombatActions();
      }catch(e){
        console.error('[renderActions] renderCombatActions 抛错，已清理战斗态', e);
        S.combat = null;
        __inCombatRender = false;
        renderActions();
        return;
      }finally{
        __inCombatRender = false;
      }
      return;
    }else{
      console.warn('[renderActions] S.combat 结构不完整，已清理', S.combat);
      S.combat = null;
    }
  }

  /* 地点失效则回落 */
  if(typeof NODES !== "undefined" && !NODES[S.loc]){
    console.warn('[renderActions] S.loc 失效：' + S.loc + '，回落到 hall');
    S.loc = "hall";
  }

  const node = NODES[S.loc];
  if(!node){
    console.error('[renderActions] 地点数据缺失：' + S.loc);
    renderFallbackActions(g);
    return;
  }

  const list = Array.isArray(node.actions) ? node.actions : [];
  if(list.length === 0){
    renderFallbackActions(g);
    return;
  }

  let rendered = 0;
  list.forEach(it => {
    if(!it || !it.label) return;
    if(typeof it.cond === "function"){
      try{
        if(!it.cond()) return;
      }catch(e){
        console.warn('[renderActions] cond 抛错，跳过该项', it.label, e);
        return;
      }
    }
    const fn = resolveActionFn(it.fn);
    if(!fn){
      console.warn('[renderActions] 行动函数未定义：' + it.fn + '（' + it.label + '）');
      return;
    }
    const b = document.createElement('button');
    b.className = "act-btn " + (it.cls || "");
    b.innerHTML = `<i data-lucide="${it.icon || 'circle'}" class="w-4 h-4"></i><span>${it.label}</span>`;
    b.onclick = function(){
      const args = Array.isArray(it.args) ? it.args : [];
      try{
        fn.apply(null, args);
      }catch(e){
        console.error('[renderActions] 行动执行抛错：' + it.label, e);
        if(typeof showToast === "function") showToast('行动出错：' + e.message, 'error');
      }
    };
    g.appendChild(b);
    rendered++;
  });

  if(rendered === 0){
    renderFallbackActions(g);
  }

  if(typeof lucide !== "undefined" && lucide.createIcons){
    try{ lucide.createIcons() }catch(e){}
  }
}

function renderFallbackActions(g){
  const fallback = [
    {label:"问话", icon:"message-circle", fn:"doAskHere"},
    {label:"查看面板", icon:"layout-dashboard", fn:"openPanelPage"}
  ];
  fallback.forEach(it => {
    const fn = resolveActionFn(it.fn);
    if(!fn) return;
    const b = document.createElement("button");
    b.className = "act-btn";
    b.innerHTML = `<i data-lucide="${it.icon}" class="w-4 h-4"></i><span>${it.label}</span>`;
    b.onclick = fn;
    g.appendChild(b);
  });
}

/* 战斗行动 · 唯一实现（data-combat.js 不再定义同名函数） */
function renderCombatActions(){
  const g = document.getElementById('actions');
  if(!g) return;
  g.innerHTML = "";
  const c = S.combat;
  if(!c || !c.active){
    renderActions();
    return;
  }
  const e = c.enemies[0];
  if(!e){
    S.combat = null;
    renderActions();
    return;
  }
  const my = Math.floor((S.hp||0)/10);
  const penalty = c.night ? 3 : 0;
  const need = c.night ? 18 : 15;
  const opts = [
    {key:"fight", label:"反抗", icon:"swords", odds: clamp(Math.round((21 - (e.power - my)) / 20 * 100), 5, 95)},
    {key:"flee", label:"挣脱", icon:"wind", odds: clamp(Math.round((21 - e.speed + penalty) / 20 * 100), 5, 95)},
    {key:"submit", label:"顺从", icon:"hand", odds: 100},
    {key:"call", label:"呼救", icon:"megaphone", odds: clamp(Math.round((21 - need) / 20 * 100), 5, 95)}
  ];
  opts.forEach(o => {
    const b = document.createElement('button');
    b.className = "act-btn battle";
    b.innerHTML = `<i data-lucide="${o.icon}" class="w-4 h-4"></i><span>${o.label}</span><span class="text-[9px] text-zinc-500">${o.odds}%</span>`;
    b.onclick = () => {
      const log = combatTurn(o.key);
      const sys = [
        "回合 " + (S.combat ? S.combat.turn : c.turn),
        "压制 " + (S.combat ? S.combat.restraints : 100) + " / 100",
        "兴奋 " + (S.combat ? S.combat.arousal : c.arousal) + " / 100"
      ];
      const body = [];
      (log||[]).forEach(l => {
        if(l.indexOf("掷得") === 0) sys.push(l);
        else body.push(l);
      });
      showPage(body.map(l => "<p>" + l + "</p>").join(""), sys);
      if(S.combat) renderCombatActions();
      else renderActions();
    };
    g.appendChild(b);
  });
  if(typeof lucide !== "undefined" && lucide.createIcons){
    try{ lucide.createIcons() }catch(e){}
  }
}
