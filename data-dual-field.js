/* 灵田联合双修 · 万根合株 · 修复版 v2
   修复清单：
   1. renderFieldUnionActions 里 renderActions 递归（改为直接清空并给提示，不回调）
   2. settleFieldUnion 里 dualLv 修正标待裁定
   3. doFieldUnionTurn 里 b.list 类型不一致（改为传 list 对象数组）
*/

function fieldUnionCandidates(){
  return (S.plants || []).filter(p => p && p.field);
}

function fieldUnionMain(){
  return (S.plants || []).find(p => p && p.main) || null;
}

function fieldUnionAll(){
  const list = [];
  const seen = {};
  const push = (p) => {
    if(!p || !p.id || seen[p.id]) return;
    seen[p.id] = true;
    list.push(p);
  };
  fieldUnionCandidates().forEach(push);
  push(fieldUnionMain());
  return list;
}

function canFieldUnion(){
  const list = fieldUnionAll();
  if(list.length < 2) return {ok:false, why:"灵田里至少要有两株植株（含本命）"};
  if(S.loc !== "soil" && S.loc !== "hall" && S.loc !== "cave"){
    return {ok:false, why:"须在灵土区，或回中央大厅、居住洞室"};
  }
  return {ok:true, list:list};
}

function fieldRootSize(list){
  let yearSum = 0;
  list.forEach(p => { yearSum += (p.year || 0); });
  const n = list.length;
  const score = yearSum / 100 + n * 2;
  if(score < 12) return {key:"medium", name:"中", girth:"两圈", desc:"成年男子小臂粗细，推进时肉壁要一层一层让开"};
  if(score < 40) return {key:"large", name:"大", girth:"三圈", desc:"成年男子小臂还粗，入口要先撑开才进得去"};
  if(score < 120) return {key:"huge", name:"巨", girth:"四圈以上", desc:"比成年男子小臂更粗，整根推进时肚子会凸起"};
  return {key:"colossal", name:"极巨", girth:"五圈以上", desc:"粗过成年男子大腿，须先以根须撑开半炷香才进得去"};
}

function fieldRootSizeName(k){
  return {medium:"中", large:"大", huge:"巨", colossal:"极巨"}[k] || "大";
}
function fieldRootSizeGirth(k){
  return {medium:"两圈", large:"三圈", huge:"四圈以上", colossal:"五圈以上"}[k] || "三圈";
}
function fieldRootSizeDesc(k){
  return {
    medium:"成年男子小臂粗细，推进时肉壁要一层一层让开",
    large:"成年男子小臂还粗，入口要先撑开才进得去",
    huge:"比成年男子小臂更粗，整根推进时肚子会凸起",
    colossal:"粗过成年男子大腿，须先以根须撑开半炷香才进得去"
  }[k] || "";
}

const FIELD_UNION_TEXT = {

  fore: function(list, size, names){
    const L = [];
    L.push("灵土区的土先动了。北块的土面裂开一道缝，缝里钻出第一根须，须尖是白的，抖了两下，朝着{名}的脚踝探过来。");
    L.push("接着是中块、南块、贴泉那块，四块田的土一起翻，须从底下往上顶，顶得土粒簌簌往下掉。");
    L.push("须在半空里缠，一根绕一根，绕成一股，越绕越粗。绕到后来，那股须已经不像须了，像一条从土里长出来的根茎，通体青白，表面有细密的纹路在走。");
    L.push("根茎垂下来，垂到{名}面前，停住。它没有立刻动，只是在那里悬着，须尖一下一下地颤，颤得空气里那股草药味越来越浓。");
    L.push("「都来了。」小藤的声音从土那边传过来，很轻，「{名}要一起？」");
    L.push("{名}没答，先蹲下去，把手按在北块的土上。土是温的，底下有东西在顶掌心。");
    L.push("根茎这才动。它先贴着{名}的腿根蹭，蹭得很慢，须尖从膝弯一路扫上来，扫到大腿内侧就停住，在那里打转。");
    L.push("衣料被须尖挑开，一层一层往下褪。褪到腰上的时候，须尖探到腰窝，在腰窝里碾了一下，{名}整个人往前倾，被根茎从背后托住。");
    L.push("穴口被碰上去的时候，先缩了一下，才慢慢松开。褶皱一层一层地让开，像被什么东西从里面推了一下。");
    L.push("蜜开始淌，稀薄的一层，顺着腿根往下走，走到膝弯就凉了。须尖蘸了一点，又探回来，这一次探进去半寸。");
    L.push("肉壁是钝的，慢半拍才跟上来，把须尖咬在半路。它停了一下，等那里软下来，才继续往里送。");
    L.push("加到第三根须的时候，蜜已经顺着须身流下来，滴在土上，滴出一点很轻的响。");
    L.push("根茎这才抵上来。它比须粗得多，" + size.desc + "。抵在穴口的时候，那里被撑得发白，先前的蜜全被推回里面去。");
    L.push("{名}吸到一半的气断在那里，腰先绷起来，绷成一条，然后才塌下去。");
    return L.join("");
  },

  insert: function(list, size, names){
    const L = [];
    L.push("推进去的时候是硬撑开的。不是须尖那种试探，是一寸一寸地挤。");
    L.push("第一寸最难。穴口被撑到极限，褶皱全部绷平，边缘泛出一圈白。根茎停在那里，等，等到那里自己松了一线，才又往里送。");
    L.push("第二寸过去，肉壁开始让。让开的地方被撑成薄薄一层，贴着根茎的纹路，纹路走一下，那层肉就跟着动一下。");
    L.push("推到一半的时候，根茎停住。停住的时候，能感觉到它在身体里跳，一下，一下，跳得很重，跳得小腹上的皮肉跟着抽。");
    L.push("又推了一点。这一次推得很慢，慢到能感觉到每一寸肉壁怎么让开，又怎么合回来。");
    L.push("全进去之后，肚子上凸起一条清楚的形状，从下面一直顶到肚脐底下，隔着皮肉都能摸出轮廓。那条形状还在动，随着根茎的跳动一起一伏。");
    L.push("根茎在深处散开。不是抽出去，是从主根上分出须来，一根一根往四边探。");
    L.push("第一根须探到前侧那一小块，压上去，{名}的腰立刻塌下去，前面贴着肚皮立起来，抖了一下。");
    L.push("第二根须越过结肠瓣，进到更深的地方。那地方先前没被碰过，碰上去的时候，{名}听见自己发出一声不像自己的声音。");
    L.push("第三根、第四根，须越来越多，把整条通道撑得满满当当，撑得连蜜都流不出来，全积在里面。");
    L.push("土那边传来一片很轻的响，是四块田的须同时绷紧的声音。");
    L.push(names + "，都在里面。");
    return L.join("");
  },

  thrust: function(list, size, names){
    const L = [];
    L.push("根茎开始动。先慢。");
    L.push("每一寸退出去时，肉壁跟着往外翻一点，翻出一点软肉，再被带回去。蜜被挤出来，发出很轻的一声「咕」。");
    L.push("退到只剩一个头的时候，它停了一下，然后又推回来，推得很慢，慢到能数清它经过了哪几处。");
    L.push("节奏变快之后，里面被撞得一阵一阵收紧，腰跟着一下一下地弹。抓在土上的手指插进泥里，松开又攥紧。");
    L.push("须在深处各自动。有的顶前列腺，有的碾子宫颈，有的在S状结肠弯里搅。三处一起动，动得{名}分不清是哪一下顶到了哪里。");
    L.push("皮肉相撞的声音在灵土区里回响，很响，响得四块田的土都在震。");
    L.push("蜜从交合的地方往下淌，淌到腰窝里，积了一小滩，凉了。");
    L.push("「{名}。」小藤的声音从土里出来，断断续续的，「它们……都在长。」");
    L.push("根茎撞得更重。每撞一下，{名}的背就往上滑一点，滑到田埂边上，又被须从腰后拽回来。");
    L.push("拽回来的时候，根茎会退出去一半，然后再撞进来，撞得更深。");
    L.push("深处那些须开始缠。缠住前列腺，缠住子宫颈，缠住结肠瓣，一圈一圈地收。");
    L.push("收得{名}整个人弓起来，喉咙里的声音全被堵在嘴里，只落出很轻的气。");
    L.push("四块田的土面一起起伏，像有什么在底下呼吸。");
    return L.join("");
  },

  climax: function(list, size, names){
    const L = [];
    L.push("第一股热流冲进来的时候，{名}整个人抖了一下。");
    L.push("不是一股。是很多股，从每一根须的尖端同时涌出来，涌在最深处，涌得那里一下子满了。");
    L.push("第二股，肚子开始鼓。第三股，鼓得更明显了，隔着皮肉能摸出形状。");
    L.push("{名}张着嘴，声音卡在喉咙里出不来，只落出很轻的气。");
    L.push("根茎没有立刻退出去，只是停在里面，等那些热流慢慢散开。散开的时候，能感觉到它在里面跳，跳得比先前慢。");
    L.push("土那边，四块田的须一根一根地松开，松开的时候带着湿，带着蜜，带着刚灌进去的东西。");
    L.push("小藤的声音传过来，很轻，像是怕吵到什么：「北块……进了一阶。」");
    L.push("「中块也是。」");
    L.push("「贴泉那块，须变粗了。」");
    L.push("肚子鼓得很明显，鼓得能看见。隔着皮肉摸上去，能摸出好几条交叠的形状。");
    return L.join("");
  },

  after: function(list, size, names){
    const L = [];
    L.push("根茎退出去。退得很慢，慢到能感觉到每一寸肉壁怎么合回来。");
    L.push("退到一半的时候，它停了一下，然后又退了一点，才完全退出去。");
    L.push("拔出去那一下，穴口合不拢，还张着。里面的东西沿着腿根往下淌，淌到膝弯，滴在土上。");
    L.push("腿合不上，腰还在抖。");
    L.push("须一根一根缩回土里。缩回去的时候，土面留下一个个小孔，孔里往外冒白气。");
    L.push("空气里全是草药的味道，比先前浓。浓得有点呛。");
    L.push("四块田的土色都深了一层，深得发黑，指尖插进去，能感觉到灵气在土粒之间走。");
    return L.join("");
  }
};

function doFieldUnion(){
  const chk = canFieldUnion();
  if(!chk.ok){
    showToast(chk.why, "warning");
    return;
  }
  const list = chk.list;
  const names = list.map(p => p.name).join("、");
  const size = fieldRootSize(list);

  const before = list.map(p => ({
    id: p.id,
    name: p.name,
    year: p.year,
    tier: tierOf(p.year)
  }));

  S.battle = {
    active: true,
    type: "field",
    turn: 0,
    stage: "fore",
    arousal: 0,
    stamina: 100,
    used: {},
    list: list.map(p => p.id),
    before: before,
    size: size.key,
    names: names
  };

  const sys = [
    "灵田联合双修",
    "参与株 " + list.length + " 株",
    "对象 " + names,
    "根茎 " + size.name + "（" + size.girth + "）",
    "阶段 进入前",
    "兴奋 0 / 100　体力 100 / 100"
  ];

  const body = FIELD_UNION_TEXT.fore(list, size, names);

  if(typeof YWG_AI !== "undefined" && YWG_AI.isReady()){
    showPage("<p class='text-zinc-500 text-xs'>执笔中…</p>", sys);
    YWG_AI.chatWithMin({
      tag: "双修",
      context: "灵田联合双修。参与株：" + names + "。根茎尺寸：" + size.name + "（" + size.girth + "）。主控姓名：" + (S.hero.name || "姜沅") + "。当前敏感值：" + SENS.map(sp => sp[1] + " " + S.sens[sp[0]]).join("，") + "。",
      user: "写这一场灵田联合双修的开头：所有定田植株的根须在土里结成一株巨根，进入前的气氛、身体反应、挑逗与扩张。写清穴口现在什么状态、须怎么试探、撑到哪一步才进得去、腰先塌下去还是先绷起来。主角用第三人称，名字用「" + (S.hero.name || "姜沅") + "」，不要用第二人称。不少于三百字。"
    }, 300, (d, full) => {
      document.getElementById("page-body").innerHTML = nm(full.split("\n").filter(Boolean).map(l => "<p>" + l + "</p>").join(""));
    }).catch(err => {
      showPage("<p>" + body + "</p>", sys);
      showToast("AI 调用失败，已用内置文案：" + err.message, "warning");
    });
  } else {
    showPage("<p>" + body + "</p>", sys);
  }

  renderFieldUnionActions();
}

const FIELD_UNION_ACTS = [
  {key:"tendril", name:"须扫", stage:["fore","insert","thrust"], a:8, s:5},
  {key:"push",    name:"挺入", stage:["insert","thrust"], a:12, s:9},
  {key:"deep",    name:"深顶", stage:["thrust"], a:14, s:12},
  {key:"grind",   name:"碾磨", stage:["thrust"], a:11, s:8},
  {key:"fast",    name:"急抽", stage:["thrust","climax"], a:16, s:14},
  {key:"fill",    name:"灌注", stage:["climax"], a:20, s:10},
  {key:"withdraw",name:"退出", stage:["climax","after"], a:-4, s:2}
];

function renderFieldUnionActions(){
  const g = document.getElementById("actions");
  if(!g) return;
  g.innerHTML = "";
  const b = S.battle;
  if(!b || !b.active || b.type !== "field"){
    /* 修复：不再回调 renderActions，直接给提示，避免递归 */
    g.innerHTML = '<div class="col-span-full text-center text-[11px] text-zinc-500 py-2">战斗态已结束，请点刷新</div>';
    return;
  }

  FIELD_UNION_ACTS.forEach(a => {
    if(a.stage.indexOf(b.stage) < 0) return;
    const el = document.createElement("button");
    el.className = "act-btn battle";
    el.innerHTML = `<i data-lucide="sprout" class="w-4 h-4"></i><span>${a.name}</span>`;
    el.onclick = () => doFieldUnionTurn(a.key);
    g.appendChild(el);
  });

  const end = document.createElement("button");
  end.className = "act-btn";
  end.innerHTML = `<i data-lucide="x" class="w-4 h-4"></i><span>收势</span>`;
  end.onclick = () => {
    showPage("<p>{名}把手按在田埂上，示意停下。</p>", ["收势", "本场未达高潮", "不计增龄与灵点"]);
    S.battle = null;
    renderActions();
    showToast("已收势，本场未结算", "info");
  };
  g.appendChild(end);

  if(typeof lucide !== "undefined" && lucide.createIcons){
    try{ lucide.createIcons() }catch(e){}
  }
}

function doFieldUnionTurn(key){
  const b = S.battle;
  if(!b || !b.active || b.type !== "field") return;

  const act = FIELD_UNION_ACTS.find(a => a.key === key);
  if(!act) return;

  b.turn++;

  const sensKeys = ["hou","rectum","colon","cervix","womb"];
  let m = 0;
  sensKeys.forEach(k => {
    const lv = sensLevelOf(S.sens[k]).lv;
    m = Math.max(m, 0.6 + lv * 0.17);
  });

  const ag = Math.round(act.a * m);
  const sc = Math.round(act.s * (0.7 + m * 0.35));

  b.arousal = clamp(b.arousal + ag, 0, 100);
  b.stamina = clamp(b.stamina - sc, 0, 100);

  let ns = "fore";
  STAGES.forEach(st => { if(b.arousal >= st[2]) ns = st[0]; });
  const changed = ns !== b.stage;
  b.stage = ns;
  const stageName = (STAGES.find(s => s[0] === b.stage) || STAGES[0])[1];

  const hitMap = {
    tendril: ["aux","hou"],
    push:    ["hou","rectum"],
    deep:    ["colon","cervix"],
    grind:   ["rectum","womb"],
    fast:    ["hou","rectum","colon"],
    fill:    ["cervix","womb"],
    withdraw:["hou"]
  };
  (hitMap[key] || []).forEach(k => {
    b.used[k] = (b.used[k] || 0) + 1;
  });

  const size = {key:b.size, name:fieldRootSizeName(b.size), girth:fieldRootSizeGirth(b.size), desc:fieldRootSizeDesc(b.size)};
  let text = "";
  if(stageName === "进入前") text = FIELD_UNION_TEXT.fore(b.list, size, b.names);
  else if(stageName === "插入") text = FIELD_UNION_TEXT.insert(b.list, size, b.names);
  else if(stageName === "抽插") text = FIELD_UNION_TEXT.thrust(b.list, size, b.names);
  else if(stageName === "高潮") text = FIELD_UNION_TEXT.climax(b.list, size, b.names);
  else text = FIELD_UNION_TEXT.after(b.list, size, b.names);

  const sys = [
    "回合 " + b.turn + "　" + act.name,
    "兴奋 " + Math.round(b.arousal) + " / 100",
    "体力 " + Math.round(b.stamina) + " / 100",
    "阶段　" + stageName + (changed ? "（推进）" : ""),
    "参与株 " + b.list.length + " 株"
  ];

  const fallback = "<p>" + act.name + "。兴奋 +" + ag + "，体力 −" + sc + "。</p>" +
    (changed ? "<p class='text-violet-300 text-xs'>—— " + stageName + " ——</p>" : "") +
    "<p>" + text + "</p>";

  if(typeof YWG_AI !== "undefined" && YWG_AI.isReady()){
    showPage("<p class='text-zinc-500 text-xs'>执笔中…</p>", sys);
    YWG_AI.chatStream({
      tag: "双修",
      context: "灵田联合双修。参与株：" + b.names + "。当前阶段：" + stageName + "。本回合动作：" + act.name + "。兴奋 " + Math.round(b.arousal) + "/100，体力 " + Math.round(b.stamina) + "/100。主控姓名：" + (S.hero.name || "姜沅") + "。",
      user: "写这一回合：" + act.name + "。只写这一个动作带来的身体反应与所有参与株的回应，不要推进到下一阶段，不要写事后。不少于两百字。主角用第三人称，名字用「" + (S.hero.name || "姜沅") + "」，不要用第二人称。"
    }, (d, full) => {
      document.getElementById("page-body").innerHTML = nm(full.split("\n").filter(Boolean).map(l => "<p>" + l + "</p>").join(""));
    }).catch(err => {
      showPage(fallback, sys);
      showToast("AI 调用失败：" + err.message, "error");
    });
  } else {
    showPage(fallback, sys);
  }

  if(b.arousal >= 100){
    settleFieldUnion();
  } else if(b.stamina <= 0){
    showToast("体力耗尽，本场中止", "warning");
    S.battle = null;
    renderActions();
  } else {
    renderFieldUnionActions();
  }
}

function settleFieldUnion(){
  const b = S.battle;
  if(!b || b.type !== "field") return;

  const dualLv = skillOf("dual").lv;
  const pregActive = (S.breed.seed.batch !== "无" && S.breed.seed.count > 0 && S.breed.seed.pct < 100);

  let lingTotal = 0;
  const lines = [];
  const tierChanges = [];

  b.before.forEach(bf => {
    const p = S.plants.find(x => x.id === bf.id);
    if(!p) return;

    /* 待裁定：dualLv 修正为自拟系数，规则未给，暂按原值保留 */
    const ling = Math.round(bf.year * 100 * (1 + (dualLv - 1) * 0.05));
    lingTotal += ling;

    const ageAdd = pregActive ? 0 : 50;
    p.year += ageAdd;

    const afterTier = tierOf(p.year);
    if(afterTier !== bf.tier){
      tierChanges.push(p.name + " " + bf.tier + "→" + afterTier + "（" + bf.year + "→" + p.year + " 年）");
    }
    lines.push(p.name + "　" + bf.year + "→" + p.year + " 年　灵点 +" + ling);
  });

  const hpBefore = S.hp;
  S.hp = clamp(S.hp + 5, 0, 100);
  S.charm += 5;

  const detail = [];
  let total = 0;
  SENS.forEach(sp => {
    const times = Math.min(3, b.used[sp[0]] || 0);
    if(times <= 0) return;
    const gain = sp[2] * times;
    const before = S.sens[sp[0]];
    const after = Math.min(100, before + gain);
    const real = after - before;
    S.sens[sp[0]] = after;
    total += real;
    detail.push(sp[1] + "　+" + real + "（" + before + "→" + after + "，Lv." + sensLevelOf(after).lv + " " + sensLevelOf(after).name + "）");
  });

  S.unionCount++;
  if(!pregActive) S.ling += lingTotal;
  S.lastUnion = S.totalMin;

  const sys = [];
  sys.push("灵田联合双修 1 次");
  sys.push("参与株 " + b.before.length + " 株");
  if(pregActive) sys.push("孕期交合　不给灵植增龄、不产灵点");
  else sys.push("灵点合计 +" + lingTotal);
  sys.push("体魄 +" + (S.hp - hpBefore) + "　魅力 +5");
  sys.push("沉溺值 " + total + "　回合数 " + b.turn);
  lines.forEach(l => sys.push(l));
  if(tierChanges.length){
    sys.push("── 升品 ──");
    tierChanges.forEach(l => sys.push("★ " + l));
  }
  detail.forEach(l => sys.push(l));

  const sk = skillGain("dual", 15);
  if(sk && sk.up) sys.push("★ 双修 升至 Lv." + sk.after);

  if(pregActive){
    const seed = S.breed.seed;
    const before = seed.pct || 0;
    let after, capped = false, raw = 0, add = 0;
    if(before >= 70){
      after = Math.min(100, before + 1);
      capped = true;
      seed.favor = Math.min(20, (seed.favor || 0) + 1);
    } else {
      raw = rollD20();
      add = raw + 5;
      after = Math.min(70, before + add);
    }
    seed.pct = after;
    sys.push("── 孕胎加速 ──");
    sys.push("目标　" + seed.batch);
    if(capped) sys.push("已封顶　本次只加 1%，折余泽 +1（累计 " + seed.favor + "）");
    else sys.push("掷得 " + raw + "，+5 得 " + add + "%");
    sys.push("进度　" + before + "% → " + after + "%");
    S.diceLog.push({turn:S.unionCount, time:clockText(), raw:raw, add:add, before:before, after:after, capped:capped});
    if(S.diceLog.length > 30) S.diceLog.shift();
  }

  advance(2);

  const size = {key:b.size, name:fieldRootSizeName(b.size), girth:fieldRootSizeGirth(b.size), desc:fieldRootSizeDesc(b.size)};
  const fallback = "<p>" + FIELD_UNION_TEXT.after(b.list, size, b.names) + "</p>";

  if(typeof YWG_AI !== "undefined" && YWG_AI.isReady()){
    showPage("<p class='text-zinc-500 text-xs'>执笔中…</p>", sys);
    YWG_AI.chatWithMin({
      tag: "双修",
      context: "灵田联合双修事后。参与株：" + b.names + "。本场回合数 " + b.turn + "，沉溺值 " + total + "。主控姓名：" + (S.hero.name || "姜沅") + "。",
      user: "写这一场灵田联合双修的事后段落：根茎退出、穴口合不拢、蜜沿着腿根往下淌、肚子上的形状慢慢消下去、须缩回土里、四块田的土色变深、空气里的气味。主角用第三人称，名字用「" + (S.hero.name || "姜沅") + "」，不要用第二人称。不少于二百五十字。"
    }, 250, (d, full) => {
      document.getElementById("page-body").innerHTML = nm(full.split("\n").filter(Boolean).map(l => "<p>" + l + "</p>").join(""));
    }).catch(err => {
      showPage(fallback, sys);
      showToast("AI 调用失败：" + err.message, "warning");
    });
  } else {
    showPage(fallback, sys);
  }

  S.battle = null;
  renderActions();
  showToast("灵田联合双修完成，灵点 +" + lingTotal, "success");
}
