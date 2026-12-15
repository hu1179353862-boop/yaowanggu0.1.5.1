/* 战斗轮 · 街头袭击 · 夜间加成 · 宗门安全区 · 详细文案 · 修复版 v2
   修复清单：
   1. assaultChance 里 alone 判定（S.locNPCs[S.loc] 是对象，永远 truthy）
   2. combatTurn 里 e 可能为空
   3. 删除 renderCombatActions（统一到 ui-actions.js，避免同名覆盖）
*/

const ASSAULT_NAMES = ["醉醺醺的散修","两个结伴的修士","戴斗笠的人","巷子里的手","收夜香的老汉","蹲在墙根的流浪汉"];

function assaultChance(){
  if(isSafeZone(S.loc)) return 0;

  const base = 4;
  const expo = Math.floor((S.exposure||0) * 0.15);
  const fame = Math.floor((S.fameLust||0) * 0.25);
  const fluid = fluidTier() * 4;

  /* 修复：只有 list 非空且未过期才算有人陪，否则算独行 */
  let alone = 5;
  if(S.locNPCs && S.locNPCs[S.loc]){
    const entry = S.locNPCs[S.loc];
    if(entry && Array.isArray(entry.list) && entry.list.length > 0 && entry.expire > S.totalMin){
      alone = 0;
    }
  }

  let raw = base + expo + fame + fluid + alone;

  const mult = nightAssaultMultiplier();
  raw = raw * mult;

  if(isNight()) raw += 10;

  return clamp(Math.round(raw), 0, 92);
}

function makeAssaulter(i){
  const night = isNight();
  return {
    id: "E" + i,
    name: ASSAULT_NAMES[Math.floor(Math.random()*ASSAULT_NAMES.length)],
    sex: "male",
    power: (night ? 14 : 10) + Math.floor(Math.random()*15),
    speed: (night ? 12 : 8) + Math.floor(Math.random()*12),
    grip: 0,
    intent: ["拖走","按住","撕衣","灌酒","捂嘴"][Math.floor(Math.random()*5)]
  };
}

function rollAssault(){
  if(isSafeZone(S.loc)) return false;
  const chance = assaultChance();
  if(chance <= 0) return false;
  const roll = 1 + Math.floor(Math.random()*100);
  if(roll <= chance){
    startAssault();
    return true;
  }
  return false;
}

function startAssault(){
  const night = isNight();
  const maxN = night ? 3 : 2;
  const n = Math.random() < (night ? 0.45 : 0.25) ? maxN : 1;
  const enemies = [];
  for(let i = 0; i < n; i++) enemies.push(makeAssaulter(i));
  S.combat = {
    active: true,
    type: "assault",
    enemies: enemies,
    turn: 0,
    playerStance: "defend",
    arousal: 0,
    restraints: 0,
    night: night
  };
  showPage(
    assaultOpening().split("\n").map(l => "<p>" + l + "</p>").join(""),
    [
      "遭遇袭击",
      "人数　" + n + " 人",
      "时段　" + (night ? nightLabel() : "白昼"),
      "压制 0 / 100　兴奋 0 / 100"
    ]
  );
  renderCombatActions();
}

/* ========== 开场文案 ========== */

function assaultOpening(){
  const c = S.combat;
  const n = c.enemies.length;
  const night = c.night;
  const lines = [];

  if(night){
    lines.push("巷子里的灯早灭了。你走到一半，听见身后有脚步声，不快不慢，跟着你走了十几步。");
    lines.push("你停下，那脚步也停。你回头，墙根下站着一个人，看不清脸，只能看见他肩膀的轮廓。");
  }else{
    lines.push("街上人不多。你从摊子边上走过去，有人从后面跟上来，肩膀擦着你的肩膀。");
    lines.push("他没有让开，反而往你这边靠了靠。");
  }

  if(n === 1){
    lines.push("「一个人？」他问。声音不高，带着酒气。");
    lines.push("他往前一步，手已经伸过来了，抓在你的手腕上。抓得很紧，指头陷进皮肉里。");
  }else if(n === 2){
    lines.push("「一个人。」另一个人从墙那边绕过来，堵在你后面。");
    lines.push("前面那个抓住你的手腕，后面那个把手按在你的后颈上，往下一压。");
  }else{
    lines.push("「一个人。」第三个人从巷口那边走过来，把路堵死了。");
    lines.push("前面那个抓住你的手腕，后面那个把手按在你的后颈上，第三个站在旁边，没动，只是看着。");
  }

  lines.push("你的后背撞在墙上，凉的。他的手撑在你脸旁边，把你圈在里面。");
  return lines.join("\n");
}

/* ========== 反抗 ========== */

const FIGHT_WIN = [
  "你把手腕往里一拧，从他的虎口底下抽出来。他愣了一下，你顺势用肩膀撞在他胸口，撞得他往后退了半步。他的鞋底在青石上蹭出一声。你趁机把手抽回来，退开一步，背靠着墙，喘着气看他。他的脸色变了，手在身侧攥了一下，又松开。",
  "你抬起膝盖，往他腿上顶。他闷哼一声，抓着你手腕的手松了一下。你立刻把另一只手抽出来，反手抓住他的手腕，往旁边一掰。他整个人歪过去，肩膀撞在墙上，发出一声闷响。你退开半步，胸口起伏得很急，手心全是汗。",
  "你低下头，用额头撞在他的鼻梁上。他往后仰，手松开了。你趁机挣出来，往旁边挪了两步。他捂着鼻子，指缝里渗出一点红。他骂了一句，声音闷在手掌里。你没有停，继续往后退，退到能跑的距离。",
  "你把手肘往上一抬，撞在他的下巴上。他的头往后一仰，抓着你手腕的手彻底松了。你趁这个空档把手抽回来，往旁边一闪。他踉跄了一下，扶住墙才站稳。他抬起头看你，眼睛在暗处亮了一下，没有再立刻扑上来。"
];

const FIGHT_LOSE = [
  "你挣了一下，没挣开。他的手指反而扣得更紧，指甲陷进你的皮肉里。你换了个方向再挣，他干脆把另一只手也压上来，把你的手腕按在墙上。你的手背贴着凉的石面，动不了。他往前一步，整个人的重量压过来，你被挤在墙和他之间，胸口贴着他的胸口，能感觉到他呼吸的热。",
  "你抬腿想踢，他先一步把膝盖顶进来，压在你的腿间。你的腿被分开，使不上力。他低下头，脸凑得很近，酒气喷在你的脸上。你偏过头，他就把脸跟过来，鼻尖蹭在你的颈侧。你伸手去推他的胸口，推不动，他的身体像一堵墙。",
  "你用力往旁边挣，挣到一半被他拽回来。这一拽，你的后背重重撞在墙上，撞得你眼前发白。他的手从手腕滑到你的胳膊上，一路往上，按在你的肩上，把你钉在墙上。你抬起另一只手去推，被他一把抓住，两只手都被按在头顶上。",
  "你伸手去抓他的脸，他偏头躲开，反手抓住你的手腕，往下一压。你的胳膊被拧到背后，肩膀传来一阵钝痛。你整个人被压得往前倾，脸几乎贴在墙上。他的手按在你的后颈上，把你按得更低。你听见自己喘气的声音，很急，很响。"
];

function pickFightWin(){ return FIGHT_WIN[Math.floor(Math.random()*FIGHT_WIN.length)]; }
function pickFightLose(){ return FIGHT_LOSE[Math.floor(Math.random()*FIGHT_LOSE.length)]; }

/* ========== 挣脱 ========== */

const FLEE_WIN = [
  "你把手往下猛地一沉，从他的手里滑出来。他伸手来抓，抓了个空。你转身就跑，鞋底在青石上打滑了一下，又稳住。身后传来他的骂声，还有脚步声，但脚步声越来越远。你跑过两个巷口，才敢停下来，扶着墙喘气。回头看了一眼，巷子里没有人。",
  "你侧过身子，从他胳膊底下钻出去。他的手指擦过你的衣角，没抓住。你往前冲了两步，撞开巷口堆着的竹筐，筐子倒了一地。你没有停，一直跑到有灯的地方。灯光照在你脸上，你才发现自己在抖，抖得停不下来。",
  "你抬起脚，往他的脚背上踩下去。他吃痛，手一松。你立刻抽身，往反方向跑。跑出去十几步，听见身后有东西砸在墙上，是石头。你没有回头，一直跑到街口，才敢放慢脚步。街上有人，你混进去，心跳得很厉害。",
  "你猛地往下一蹲，从他的手臂下面钻过去。他反应过来的时候，你已经跑出去一丈远。他在后面追了几步，脚步慢下来。你听见他骂了一句，然后就没有声音了。你一直跑到镇子中间那口井边上，才停下来，手撑着井沿，喘得说不出话。"
];

const FLEE_LOSE = [
  "你刚转身，他的手就抓在你的后领上，把你拽回来。你被拽得往后仰，后背撞进他怀里。他的手臂从后面绕过来，箍在你的腰上，箍得很紧。你挣了两下，箍得更紧。他把下巴搁在你的肩上，呼吸喷在你的耳边，热的。",
  "你往前冲了两步，脚下一绊，整个人往前扑。他追上来，一脚踩住你的衣角。你被绊得跪下去，膝盖磕在石头上，疼得眼前一黑。他弯下腰，抓住你的胳膊，把你从地上拽起来。你还没站稳，就被他推着往巷子深处走。",
  "你跑出去没几步，前面巷口又出来一个人，堵在那里。你急停，转身，后面那个已经追上来。两个人一前一后，把你夹在中间。你退了一步，背撞在墙上。他们慢慢走过来，不着急，像是知道你没地方跑了。",
  "你伸手去推他，想从他身边挤过去。他侧了一下身，让开半步，等你挤过去的时候，他的手从后面伸过来，抓住你的腰。你被拽得往后一退，整个人贴在他身上。他低下头，在你耳边说了句什么，你没听清，只听见他在笑。"
];

function pickFleeWin(){ return FLEE_WIN[Math.floor(Math.random()*FLEE_WIN.length)]; }
function pickFleeLose(){ return FLEE_LOSE[Math.floor(Math.random()*FLEE_LOSE.length)]; }

/* ========== 顺从 ========== */

const SUBMIT_LINES = [
  "你没有挣。他的手在你手腕上停了一下，像是没料到。然后他慢慢松开，手往下滑，滑到你的手心里，把手指扣进来。他的手掌很热，掌心有一层薄汗。他低下头，鼻尖蹭在你的颈侧，蹭了一下，又蹭了一下。你仰起头，后脑贴在墙上，凉的。",
  "你没有挣。他愣了一下，然后笑了一声，声音很低。他的手从你的手腕上松开，改成扶着你的腰。他的另一只手抬起来，捏住你的下巴，把你的脸抬起来。他看着你，看了很久，然后低下头，嘴唇落在你的嘴角上，没有深入，只是贴着。",
  "你没有挣。他的动作慢下来，不再那么急。他把你的手从墙上拿下来，握在自己手里，一根一根地掰开你的手指，再一根一根地扣回去。他的呼吸落在你的脸上，一下一下，很匀。他低下头，把额头抵在你的额头上，停在那里，没有动。",
  "你没有挣。他把你往墙里又压了压，压得更紧。他的手从你的腰上滑下去，滑到你的腿根，在那里停住。他的手指隔着衣料按了一下，按得很轻。你抖了一下，他感觉到了，手停在那里，没有再动，只是按着。"
];

function pickSubmit(){ return SUBMIT_LINES[Math.floor(Math.random()*SUBMIT_LINES.length)]; }

/* ========== 呼救 ========== */

const CALL_WIN = [
  "你张开嘴，喊了一声。声音在巷子里撞了一下，传出去。过了两息，巷口那边有灯亮起来，有人问了一句「谁在那儿」。抓着你的人手一松，往后退了半步。他没有再动，只是看着巷口。灯越来越近，他骂了一句，转身往巷子深处走了。你靠着墙，腿有点软。",
  "你喊了一声「来人」。巷子那头有人应了一声，然后是脚步声。抓着你的人立刻松了手，往旁边一闪，钻进墙根的暗处。脚步声近了，是个提着灯笼的老汉。他把灯笼举起来，照了照你的脸，问你有没有事。你点点头，说不出话。",
  "你喊了一声。声音不大，但巷子里很静，传得很远。过了一会儿，墙那边有窗户推开的声音，有人探出头来骂了一句。抓着你的人抬头看了一眼，松开手，往后退。他退了两步，转身走了，走得不快，但也没有回头。你站在原地，听着自己的心跳。",
  "你喊了一声。巷口那边立刻有人应，不止一个。抓着你的人手一松，往后退。他退到墙边，看了一眼巷口，又看了一眼你，然后转身走了。巷口来了两个人，提着灯，问你出了什么事。你摇摇头，说没事。他们看了看巷子里，没看见人，就走了。"
];

const CALL_LOSE = [
  "你张开嘴，还没喊出声，他的手就捂上来了。手掌压在你的嘴上，压得很紧，你的声音全被堵回去，只在喉咙里闷了一下。他的另一只手按在你的后脑上，把你往他怀里按。你挣了两下，挣不开。他在你耳边说了一句「别喊」，声音很轻，但很清楚。",
  "你喊了一声，声音在巷子里散开，没有人应。抓着你的人笑了一下，笑得很轻。他把你的脸往墙上按了按，说「这地方，喊也没用」。你听见自己的呼吸声，很急。巷子里很静，静得能听见远处的水声。",
  "你喊了一声。巷子那头没有动静。抓着你的人没有拦，只是等你喊完，才慢慢地说「喊完了？」。他的手从你的肩上滑下来，滑到你的腰上。你往后退，背已经贴到墙上了，退不了。",
  "你喊了一声，声音有点抖。巷口那边有灯亮了一下，又灭了。抓着你的人抬头看了一眼，然后低下头，看着你。他说「没人来」。他的手按在你的肩上，把你往巷子深处推。你被推得往后退，退一步，他就往前一步。"
];

function pickCallWin(){ return CALL_WIN[Math.floor(Math.random()*CALL_WIN.length)]; }
function pickCallLose(){ return CALL_LOSE[Math.floor(Math.random()*CALL_LOSE.length)]; }

/* ========== 被拖走 ========== */

function draggedAway(){
  const c = S.combat;
  const n = c.enemies.length;
  const lines = [];

  lines.push("他把你往巷子深处拖。你的脚在地上蹭，蹭过一片湿的苔，蹭过一块碎瓦。");
  lines.push("巷子越来越窄，两边是墙，墙上有水往下淌。走到尽头，是一扇没有门的门洞。");
  lines.push("他把你推进去。里面很暗，只有从门洞那边透进来的一点光。地上铺着干草，草是潮的。");

  if(n === 1){
    lines.push("他把你按在干草上，一只手压着你的肩，另一只手去解自己的腰带。");
  }else if(n === 2){
    lines.push("两个人一起进来。一个把你按在干草上，另一个蹲下来，抓住你的脚踝，把你的腿分开。");
  }else{
    lines.push("三个人一起进来。一个把你按在干草上，一个抓住你的脚踝，第三个蹲在旁边，看着。");
  }

  lines.push("你听见布料被扯开的声音，很响。");
  return lines.join("\n");
}

/* ========== 回合处理 ========== */

function combatTurn(action){
  const c = S.combat;
  if(!c || !c.active) return null;
  c.turn++;
  const e = c.enemies[0];
  if(!e){
    S.combat = null;
    renderActions();
    return ["战斗对象缺失，已退出战斗。"];
  }
  const roll = rollD20();
  const log = [];

  if(action === "fight"){
    const my = roll + Math.floor((S.hp||0) / 10);
    if(my >= e.power){
      e.grip = Math.max(0, e.grip - 15);
      log.push(pickFightWin());
      log.push("掷得 " + roll + "，加体魄修正 " + Math.floor((S.hp||0)/10) + "，共 " + my + "，≥ " + e.power + "，成功。");
    } else {
      c.restraints = clamp(c.restraints + 10, 0, 100);
      log.push(pickFightLose());
      log.push("掷得 " + roll + "，加体魄修正 " + Math.floor((S.hp||0)/10) + "，共 " + my + "，< " + e.power + "，失败。");
    }
  }

  if(action === "flee"){
    const penalty = c.night ? 3 : 0;
    if(roll - penalty >= e.speed){
      c.active = false;
      log.push(pickFleeWin());
      log.push("掷得 " + roll + (penalty ? "，夜间 −" + penalty : "") + "，≥ " + e.speed + "，脱身。");
      S.combat = null;
      renderActions();
      return log;
    } else {
      c.restraints = clamp(c.restraints + 15, 0, 100);
      log.push(pickFleeLose());
      log.push("掷得 " + roll + (penalty ? "，夜间 −" + penalty : "") + "，< " + e.speed + "，被拽回。");
    }
  }

  if(action === "submit"){
    c.arousal = clamp(c.arousal + 10, 0, 100);
    log.push(pickSubmit());
    log.push("顺从，压制未增，兴奋 +10。");
  }

  if(action === "call"){
    const need = c.night ? 18 : 15;
    if(roll >= need){
      c.active = false;
      log.push(pickCallWin());
      log.push("掷得 " + roll + "，≥ " + need + "，有人来。");
      S.combat = null;
      renderActions();
      return log;
    } else {
      c.restraints = clamp(c.restraints + 5, 0, 100);
      log.push(pickCallLose());
      log.push("掷得 " + roll + "，< " + need + "，无人应。");
    }
  }

  if(c.restraints >= 100){
    c.active = false;
    log.push(draggedAway());
    stain("hole","semen",3);
    stain("legs","honey",2);
    stain("mouth","saliva",1);
    stain("chest","saliva",1);
    S.fameLust = clamp((S.fameLust||0) + 2, 0, 100);
    S.combat = null;
    renderActions();
  }
  return log;
}
