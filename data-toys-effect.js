/* 情趣器物使用结算 · 唯一 TOY_EFFECTS 定义处 · 修复版 v2
   修复清单：
   1. useToy 返回 before 快照，toySettlePanel 显示 before→after
   2. getToyBonus 里 activeToys 过期项清理后回写
   3. addActiveToy 同器物只保留一条，刷新到期时间
*/

const TOY_EFFECTS = {

  /* ---------- 入体类 ---------- */
  "暖玉势":{
    type:"insert",parts:["hou","rectum"],arousal:12,stamina:6,
    sensGain:{hou:1,rectum:1},duration:2,
    desc:"{名}把暖玉势握在手里，先灌了一缕灵力。玉身慢慢热起来，热到掌心发烫，才抵在穴口。抵上去的时候，那里先缩了一下，才被热度哄着松开。推进去一半，暖意顺着肉壁往里走，走到深处就散开了。",
    after:"拔出来的时候，玉身还带着体温。穴口合不拢，一时张着，里面的热气往外冒。",
    ban:"火灵根过盛者慎用，久用易燥。",
    note:"与寒髓柱交替使用，冷热相激，兴奋加成 ×1.5。"
  },

  "寒髓柱":{
    type:"insert",parts:["hou","rectum","cervix"],arousal:10,stamina:8,
    sensGain:{hou:1,rectum:1,cervix:1},duration:2,
    desc:"{名}把寒髓柱抵在穴口。柱子是凉的，凉得让那里先缩紧，再一点一点被撑开。推进去的时候，寒气顺着肉壁往里渗，渗到深处，内壁一阵一阵收紧，收得很急。",
    after:"拔出来的时候，穴口还张着，里面的寒气往外散，散到腿根就凉了。",
    ban:"体虚、有孕者禁用。",
    note:"与暖玉势交替使用，冷热相激，兴奋加成 ×1.5。"
  },

  "双头如意":{
    type:"insert",parts:["hou","rectum","colon"],arousal:16,stamina:10,
    sensGain:{hou:1,rectum:1,colon:1},duration:2,
    desc:"{名}把双头如意折开，一端抵在穴口，另一端握在手里。推进去的时候，沉水木吸过百花蜜，贴着肉壁有一点黏。推到深处，撞上窄口，{名}整个人往前窜了一下，被自己按回去。",
    after:"拔出来的时候，木头上的蜜已经化了，顺着如意往下淌，滴在石床上。",
    ban:"折处灵扣若松脱，须及时修补，否则断在体内。",
    note:"折开后可两人各持一端，人数 +1 时字数下限 +400。"
  },

  "九节连环":{
    type:"insert",parts:["hou","rectum"],arousal:14,stamina:9,
    sensGain:{hou:1,rectum:1},duration:3,
    desc:"{名}把九节连环一颗一颗推入。第一颗进去的时候，那里还紧；第三颗进去，肉壁开始让开；推到第五颗，蜜已经顺着灵丝往下淌。珠子在体内排成一串，动一下，整串都跟着动。",
    after:"取珠的时候要一颗一颗来。取到最后一颗，穴口还张着，里面的水灵气渗出来，湿了一片。",
    ban:"灵丝若断，珠子难取，须以灵力吸出。",
    note:"可自行控制深浅与数目，每多推一颗，兴奋 +2，上限九颗。"
  },

  "蛇形探":{
    type:"insert",parts:["hou","rectum","colon","cervix"],arousal:20,stamina:12,
    sensGain:{hou:1,rectum:1,colon:1,cervix:1},duration:2,
    desc:"{名}把蛇形探抵在穴口，灌了一缕灵力。蛇首自己动起来，先探进去一寸，遇阻就转向，贴着肉壁往里走。走到深处，蛇首撞上窄口，停了一下，然后绕过去，探到更里面。",
    after:"拔出来的时候，蛇身三十六节一节一节退出来，退到最后一节，穴口还张着，合不拢。",
    ban:"蛇蜕忌火，近火即脆。",
    note:"可灌灵力令其缓行或急行，急行时兴奋 +5，体力消耗 +3。"
  },

  "玉茎套":{
    type:"wear",parts:["hou"],arousal:8,stamina:4,
    sensGain:{hou:1},duration:1,
    desc:"{名}把玉茎套套上去，纹路贴着皮肉，有一点磨。套到根部，末端留孔，孔里透出一点热。套上之后，纹路可增摩擦，内壁涂了膏脂，滑得很。",
    after:"取下来的时候，套身还带着体温，纹路里嵌着一点膏脂。",
    ban:"纹路过深者初次使用易破皮，须先润透。",
    note:"需配合润玉膏使用，否则初次使用破皮，体魄 −3。"
  },

  /* ---------- 束缚类 ---------- */
  "缚灵索":{
    type:"bind",parts:["aux"],arousal:10,stamina:6,
    sensGain:{aux:1},duration:3,
    desc:"{名}把缚灵索缠上手腕。索身细如小指，缠上去的时候是凉的，缠紧之后，灵力运转迟滞了三成。挣一下，索收得更紧；再挣，收得更紧。",
    after:"解开的时候，腕上留了一圈红痕，红痕要过半个时辰才消。",
    ban:"不可久缚逾三个时辰，否则经脉滞涩。",
    note:"缚上后灵力上限临时 −30%，解开后需静养半个时辰恢复。"
  },

  "软红绦":{
    type:"bind",parts:["aux","nipple"],arousal:12,stamina:5,
    sensGain:{aux:1,nipple:1},duration:2,
    desc:"{名}把软红绦缠上手腕。绦身柔若无骨，缠上去不勒，越挣越松。绦上浸过合欢花汁，贴着皮肤的时候，花汁微微渗出来，渗到的地方开始发软。",
    after:"解开的时候，绦上还留着一点花汁的痕，腕上不红，只是软。",
    ban:"花汁入眼则刺痛，须避。",
    note:"缚时若有肌肤相贴，花汁微渗，全身敏感值临时 +2，持续一个时辰。"
  },

  "锁灵环":{
    type:"bind",parts:["aux"],arousal:6,stamina:8,
    sensGain:{aux:1},duration:6,
    desc:"{名}把锁灵环扣在腕上。扣上的一瞬，环身符纹亮了一下，然后暗下去。灵力被锁在体内，出不来，法术也施不出。环是玄铁的，凉的，贴着腕骨。",
    after:"解开的时候，灵力一下子涌回来，涌得{名}晃了一下，扶住石桌才站稳。",
    ban:"锁逾一日，解后需静养半日方能恢复灵力运转。",
    note:"锁上后灵力上限归零，法术不可施；解开后灵力上限减半，持续半日。"
  },

  "悬梁架":{
    type:"bind",parts:["aux"],arousal:14,stamina:12,
    sensGain:{aux:1},duration:1,
    desc:"{名}把腕扣上皮扣，活轮一放，整个人被悬起来。足尖离地三寸，全身重量落在双腕上。悬起来之后，身不能自主，动一下，架子就晃一下。",
    after:"放下来的时候，腕上勒痕很深，手一时抬不起来。",
    ban:"悬逾半个时辰，腕上须垫软物，否则勒痕难消。",
    note:"悬起后体魄临时 −5，半个时辰内不可行动，需他人放下或自行解扣。"
  },

  "分膝木":{
    type:"bind",parts:["aux"],arousal:8,stamina:4,
    sensGain:{aux:1},duration:2,
    desc:"{名}把分膝木扣在两膝内侧。木杆一撑，双膝被撑开，合不拢腿。撑开之后，腿根绷得很紧，动一下，木杆就顶一下。",
    after:"解开的时候，膝内侧留了两道压痕，腿合上时还有点发麻。",
    ban:"木杆过长者久用伤筋。",
    note:"撑开后后穴与直肠内壁的敏感值临时 +3，持续两个时辰。"
  },

  /* ---------- 震动类 ---------- */
  "鸣蝉子":{
    type:"insert",parts:["hou","rectum"],arousal:18,stamina:10,
    sensGain:{hou:1,rectum:1},duration:1,
    desc:"{名}把鸣蝉子推进去，灌了一缕灵力。薄片立刻振起来，声细如蝉鸣，振动力从弱到强，一档一档往上走。走到第三档，{名}的腰开始抖；走到第五档，抖得停不下来。",
    after:"灵气竭了，薄片慢慢停下来。取出来的时候，内壁还在一阵一阵地收缩。",
    ban:"振至第五档久用，内壁易麻。",
    note:"五档可调：一档兴奋 +3，二档 +6，三档 +9，四档 +12，五档 +15；五档持续超过一刻钟，内壁敏感值 −1。"
  },

  "蜂尾锥":{
    type:"insert",parts:["hou","rectum"],arousal:16,stamina:9,
    sensGain:{hou:1,rectum:1},duration:1,
    desc:"{名}把蜂尾锥推进去，旋动尾端。锥身开始高频轻颤，像蜂尾点刺，一下一下，密得数不清。旋钮转得越深，颤得越急。",
    after:"拔出来的时候，锥身上还带着一点湿。穴口合不拢，还在轻轻抽。",
    ban:"尖端若胶层磨损，须停用。",
    note:"旋钮三档：浅档兴奋 +5，中档 +10，深档 +16；深档持续超过半个时辰，体魄 −2。"
  },

  "雷纹珠":{
    type:"insert",parts:["hou","rectum","colon"],arousal:22,stamina:14,
    sensGain:{hou:1,rectum:1,colon:1},duration:1,
    desc:"{名}把三枚雷纹珠一起推进去。灌灵力引动，三珠互相感应，一珠动则三珠齐动。颤法没有规律，忽轻忽重，重的时候像雷在体内滚。",
    after:"取出来的时候，三珠还带着一点雷气，指尖碰上去麻了一下。",
    ban:"雷灵气躁，体弱者用后心悸。",
    note:"三珠同入，兴奋 +22，体力 −14；体魄低于 30 者使用后心悸，灵力 −10。"
  },

  /* ---------- 灵纹类 ---------- */
  "合欢符":{
    type:"rune",parts:["aux","nipple","hou"],arousal:15,stamina:5,
    sensGain:{aux:1,nipple:1,hou:1},duration:1,
    desc:"{名}把合欢符贴在小腹上。符纹慢慢热起来，热得皮肤发红。贴上之后，触觉被放大，轻碰一下，也像重抚。",
    after:"符力竭了，符纸自己烧起来，烧成一小撮灰，落在石床上。",
    ban:"符燃时须避火，勿贴于伤处。",
    note:"贴上后全身敏感值临时 +5，持续一个时辰；符纸自燃时需避火，否则灼伤，体魄 −2。"
  },

  "缠丝纹（请人画）":{
    type:"rune",parts:["aux"],arousal:12,stamina:4,
    sensGain:{aux:1},duration:6,
    desc:"掌柜以指蘸灵墨，在{名}腰侧、腿根画缠丝纹。纹成之后，那两处触觉敏于常处三倍，衣料擦过都像有人用手在抚。",
    after:"半日之后，纹路自己淡下去，淡到看不见。",
    ban:"画错则纹乱，须以灵墨洗去重画。",
    note:"画纹后腰侧、腿根敏感值临时 +8，持续半日；请人画纹需中品 5 枚。"
  },

  "镜心铃":{
    type:"rune",parts:["aux"],arousal:10,stamina:3,
    sensGain:{aux:1},duration:3,
    desc:"{名}把镜心铃系在足踝上。动作稍大，铃就响。响一声，音灵气散出来，闻者心神微荡，动作更乱，铃更响。",
    after:"解下来的时候，铃身上还留着一点余音，指尖碰上去，麻了一下。",
    ban:"铃音扰神，同室多人时慎用。",
    note:"系上后动作幅度越大，兴奋加成越高：小动 +2，中动 +5，大动 +10；同室多人时，他人心神微荡，好感 +1。"
  },

  /* ---------- 妖兽类 ---------- */
  "鹿茸胶柱":{
    type:"insert",parts:["hou","rectum"],arousal:19,stamina:11,
    sensGain:{hou:1,rectum:1},duration:2,
    desc:"{名}把鹿茸胶柱推进去。柱身遇湿，绒毛根根立起，像无数细刷。绒毛随内壁收缩而伏倒，再立起，一伏一立，密得数不清。",
    after:"拔出来的时候，绒毛上挂着蜜，一根一根都湿了。",
    ban:"绒毛若脱落留于体内，须以灵力引出。",
    note:"绒毛立起时，后穴敏感值 +2；绒毛脱落留于体内，需以灵力引出，否则三日内后穴敏感值 −2。"
  },

  "蛇信双股":{
    type:"insert",parts:["hou","rectum","colon"],arousal:21,stamina:13,
    sensGain:{hou:1,rectum:1,colon:1},duration:2,
    desc:"{名}把蛇信双股推进去。两股分叉，各自探向两侧，一进一退，各行其道。一股顶到前侧，一股顶到后侧，两处同时被顶，{名}整个人弓起来。",
    after:"拔出来的时候，两股还各自弯着，弯的方向不一样。",
    ban:"分叉处易裂，须轻用。",
    note:"两股同时顶弄，直肠内壁与 S 状结肠弯同时计分；分叉处若裂，器物报废。"
  },

  "蛛丝囊":{
    type:"insert",parts:["hou","rectum"],arousal:17,stamina:10,
    sensGain:{hou:1,rectum:1},duration:3,
    desc:"{名}把蛛丝囊推进去。囊口张开，囊内蛛丝缓缓吐出，缠于内壁，越缠越密。缠到第三圈，触之如网，动一下，整张网都跟着动。",
    after:"以灵力一引，蛛丝自回囊中。收完之后，内壁还留着一点被缠过的痕。",
    ban:"蛛丝留于体内逾一日则干结难取。",
    note:"蛛丝缠满三圈后，后穴敏感值 +3；逾一日未取，蛛丝干结，需以灵力引出，体魄 −5。"
  },

  "蛟筋索":{
    type:"bind",parts:["aux"],arousal:13,stamina:9,
    sensGain:{aux:1},duration:2,
    desc:"{名}把蛟筋索缠上去。索身有鳞纹，缠紧之后，鳞纹刮着皮肉，痛痒交加。挣一下，索收得更紧，鳞纹刮得更深。",
    after:"解开的时候，皮肉上留了一道一道的红痕，红痕里有细密的鳞印。",
    ban:"鳞纹粗者易破皮，须垫软物。",
    note:"可缚可抽，抽之留红痕，红痕处敏感值 +2，持续一个时辰；破皮则体魄 −3。"
  },

  /* ---------- 膏脂类 ---------- */
  "润玉膏":{
    type:"lube",parts:["hou"],arousal:5,stamina:2,
    sensGain:{},duration:1,
    desc:"{名}把润玉膏涂在穴口。膏体乳白，涂上去是凉的，抹开之后开始发热。涂过的地方滑得很，手指一按就滑进去。",
    after:"半个时辰后膏体干了，干成一层薄薄的膜，温水一洗就掉。",
    ban:"不可与寒髓柱同用，滑极难持。",
    note:"涂后入体类器物插入时，后穴敏感值 +1；与寒髓柱同用，滑极难持，体力消耗 +5。"
  },

  "暖情脂":{
    type:"lube",parts:["aux","nipple"],arousal:14,stamina:5,
    sensGain:{aux:1,nipple:1},duration:2,
    desc:"{名}把暖情脂涂在腰侧、腿根。脂体淡红，触之即化。涂上去的地方渐渐热起来，血行加快，触觉转敏。",
    after:"两个时辰后热意退下去，皮肤上还留着一点淡红。",
    ban:"涂后勿近火，勿入口。",
    note:"涂后腰侧、腿根、乳头敏感值 +3，持续两个时辰；涂后近火，灼伤，体魄 −4。"
  },

  "锁阳丹":{
    type:"pill",parts:[],arousal:8,stamina:-5,
    sensGain:{},duration:2,
    desc:"{名}把锁阳丹服下。丹丸入腹，热意从小腹升起来，升到胸口，再散到四肢。",
    after:"两个时辰后热意退下去，退得很慢，退完之后有一点虚。",
    ban:"一日不可逾两枚。",
    note:"服后阳物坚挺两个时辰不衰，且不易泄；连服伤本，一日逾两枚，体魄 −5。"
  },

  "止泄散":{
    type:"pill",parts:[],arousal:0,stamina:3,
    sensGain:{},duration:2,
    desc:"{名}把止泄散以水调开，涂在入口。涂上去是凉的，凉意压住了那股往上冲的感觉。",
    after:"两个时辰后药力退下去，退完之后感觉钝了一点。",
    ban:"久用则钝。",
    note:"涂后可缓泄意，延长交合时间；久用则钝，连续使用三次以上，敏感值 −2。"
  },

  "香肌丸":{
    type:"pill",parts:[],arousal:6,stamina:0,
    sensGain:{},duration:72,
    desc:"{名}把香肌丸服下。丸入腹，香气从皮肤底下渗出来，渗到汗里，汗也带香。",
    after:"三日之后香气才散，散到最后，只剩一点很淡的甜。",
    ban:"香气过浓，易招妖兽。",
    note:"服后周身透香三日，魅力 +5；在野外或后山，妖兽袭击概率 +15%。"
  }
};

/* ========== 器物使用 ========== */

function useToy(name){
  const t=TOY_EFFECTS[name];
  if(!t){
    showToast('没有这件器物','warning');
    return null;
  }
  const gain={};
  const before={};
  Object.keys(t.sensGain||{}).forEach(k=>{
    const b=S.sens[k]||0;
    const a=Math.min(100,b+t.sensGain[k]);
    before[k]=b;
    gain[k]=a-b;
    S.sens[k]=a;
  });
  return {
    name:name,
    type:t.type,
    arousal:t.arousal,
    stamina:t.stamina,
    duration:t.duration,
    sensGain:gain,
    sensBefore:before,
    desc:t.desc,
    after:t.after,
    note:t.note
  };
}

function toySettlePanel(r){
  if(!r)return [];
  const lines=[];
  lines.push("器物　"+r.name);
  lines.push("兴奋 +"+r.arousal+"　体力 "+(r.stamina>=0?"−":"+")+Math.abs(r.stamina));
  lines.push("持续 "+r.duration+" 个时辰");
  const parts=Object.keys(r.sensGain);
  if(parts.length===0){
    lines.push("敏感值　无变化");
  }else{
    parts.forEach(k=>{
      const sp=SENS.find(x=>x[0]===k);
      const b=(r.sensBefore&&r.sensBefore[k]!==undefined)?r.sensBefore[k]:0;
      const a=S.sens[k];
      lines.push((sp?sp[1]:k)+"　+"+r.sensGain[k]+"（"+b+"→"+a+"）");
    });
  }
  if(r.note)lines.push("备注　"+r.note);
  return lines;
}

function getToyBonus(){
  if(!S.activeToys)S.activeToys=[];
  const now=S.totalMin;
  S.activeToys=S.activeToys.filter(t=>t.expire>now);
  let arousal=0;
  const sens={};
  S.activeToys.forEach(t=>{
    const def=TOY_EFFECTS[t.name];
    if(!def)return;
    arousal+=Math.round(def.arousal*0.3);
    Object.keys(def.sensGain||{}).forEach(k=>{
      sens[k]=(sens[k]||0)+1;
    });
  });
  return {arousal:arousal,sens:sens};
}

function addActiveToy(name){
  if(!S.activeToys)S.activeToys=[];
  const def=TOY_EFFECTS[name];
  if(!def)return;
  /* 修复：同器物只保留一条，刷新到期时间 */
  const exist=S.activeToys.find(t=>t.name===name);
  if(exist){
    exist.start=S.totalMin;
    exist.expire=S.totalMin+def.duration*60;
    return;
  }
  S.activeToys.push({
    name:name,
    start:S.totalMin,
    expire:S.totalMin+def.duration*60
  });
}
