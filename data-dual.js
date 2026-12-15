/* 双修文案随机生成器 · 修复版 v2
   修复清单：
   1. generateDualText 里 size/species 非法值兜底
   2. genFore/genInsert/genThrust/genClimax/genAfter 里 s/sp 未校验
*/

const DUAL_SIZES={
  small:{name:"小",desc:"比寻常粗一圈，能撑满，但不至于撑到发疼",girth:"一圈半",depth:"到中段"},
  medium:{name:"中",desc:"成年男子小臂粗细，推进时肉壁要一层一层让开",girth:"两圈",depth:"到深处"},
  large:{name:"大",desc:"成年男子小臂还粗，入口要先撑开才进得去",girth:"三圈",depth:"顶到窄口"},
  huge:{name:"巨",desc:"比成年男子小臂更粗，整根推进时肚子会凸起",girth:"四圈以上",depth:"越过结肠瓣"}
};

const DUAL_SPECIES={
  vine:{
    name:"藤",
    texture:"藤身是活的，表面有一层细密的纹路，贴着肉壁的时候会自己蠕动",
    liquid:"藤汁混着蜜，稀薄，带一点草腥",
    sound:"藤身被挤压时发出很轻的吱声",
    after:"藤身退出去以后，穴口还留着藤汁的痕迹，凉的"
  },
  beast:{
    name:"兽",
    texture:"兽根上有一层细密的倒刺，不尖，但刮过肉壁时会留下很清楚的触感",
    liquid:"兽液浓稠，带一点膻气",
    sound:"兽根抽动时带着湿黏的水声",
    after:"兽根退出去以后，穴口被倒刺刮得发红，一时合不拢"
  },
  danling:{
    name:"丹灵",
    texture:"丹灵化形的东西是半透明的，能看见里面的光在流动",
    liquid:"丹液温热，带一点药香",
    sound:"丹灵抽动时几乎没有声音，只有很轻的气流",
    after:"丹灵退出去以后，穴口还留着一点温热的药气"
  },
  flower:{
    name:"花",
    texture:"花茎上有细密的绒毛，贴着肉壁的时候会轻轻扫",
    liquid:"花蜜浓稠，甜得发腻",
    sound:"花茎抽动时带着黏腻的水声",
    after:"花茎退出去以后，穴口还留着花蜜的甜味"
  }
};

const DUAL_PARTNERS={
  1:{name:"单",desc:"一个人"},
  2:{name:"双",desc:"两个人，一前一后"},
  3:{name:"三",desc:"三个人，轮番"}
};

function pick(arr){
  return arr[Math.floor(Math.random()*arr.length)];
}

function genFore(size,species,partnerCount){
  const s=DUAL_SIZES[size];
  const sp=DUAL_SPECIES[species];
  const lines=[];

  lines.push("穴口被碰上去的时候，先缩了一下，才慢慢松开。");
  lines.push("褶皱一层一层地让开，像被什么东西从里面推了一下。");
  lines.push("蜜开始淌，稀薄的一层，顺着腿根往下走，走到膝弯就凉了。");
  lines.push("手指探进去的时候，肉壁是钝的，慢半拍才跟上来，把手指咬在半路。");
  lines.push("停了一下，等那里软下来，才继续往里送。");
  lines.push("加到第三根的时候，蜜已经顺着指缝流到掌根，滴在石床上。");
  lines.push("撤出来的瞬间，穴口还张着，一时合不拢。");
  lines.push(s.desc+"。");
  lines.push(sp.texture+"。");

  if(partnerCount>=2){
    lines.push("另一个人在背后贴上来，手从腰侧绕过去，按在小腹上。");
    lines.push("两只手同时在{名}身上，一只在前面，一只在后面，分不清是谁的。");
  }
  if(partnerCount>=3){
    lines.push("第三个人站在旁边，没动，只是看着。");
    lines.push("他的呼吸很重，重到{名}能听见。");
  }

  return lines.join("");
}

function genInsert(size,species,partnerCount){
  const s=DUAL_SIZES[size];
  const sp=DUAL_SPECIES[species];
  const lines=[];

  lines.push("东西顶上来的时候，是硬撑开的。");
  lines.push("不是手指那种试探，是一寸一寸地挤，肉壁被撑得发白，先前的蜜全被推回里面去。");
  lines.push("{名}吸到一半的气断在那里，腰先绷起来，绷成一条，然后才塌下去。");
  lines.push("推到一半的时候，停了一下，能感觉到那东西在身体里跳，一下，一下，跳得很重。");
  lines.push("又推了一点。这一次推得很慢，慢到能感觉到每一寸肉壁怎么让开，又怎么合回来。");
  lines.push("推到"+s.depth+"的时候，撞上了一处窄口，{名}整个人往前窜了一下，被从腰后按住，拽回来。");
  lines.push("全进去之后，肚子上凸起一条清楚的形状，从下面一直顶到肚脐底下，隔着皮肉都能摸出轮廓。");
  lines.push("那条形状还在动，随着呼吸一起一伏。");
  lines.push(sp.texture+"。");

  if(partnerCount>=2){
    lines.push("第二个人从后面进来的时候，前面那个没有退出去。");
    lines.push("两个东西挤在同一条通道里，肉壁被撑到极限，{名}能听见自己发出一声不像自己的声音。");
    lines.push("前面那个停了一下，等后面那个也进来，才一起动。");
  }
  if(partnerCount>=3){
    lines.push("第三个人没有进来，只是把手伸过来，按在肚子上，按着那条凸起的形状。");
    lines.push("他的手很烫，烫得{名}觉得肚子里那两样东西也跟着烫起来。");
  }

  return lines.join("");
}

function genThrust(size,species,partnerCount){
  const s=DUAL_SIZES[size];
  const sp=DUAL_SPECIES[species];
  const lines=[];

  lines.push("它开始动。");
  lines.push("先慢。每一寸退出去时，肉壁跟着往外翻一点，翻出一点软肉，再被带回去。");
  lines.push("蜜被挤出来，发出很轻的一声「咕」。");
  lines.push("退到只剩一个头的时候，停了一下，然后又推回来，推得很慢，慢到能数清它经过了哪几处。");
  lines.push("节奏变快之后，里面被撞得一阵一阵收紧，腰跟着一下一下地弹。");
  lines.push("抓在石床边缘的手指松开又攥紧。");
  lines.push(sp.sound+"。");
  lines.push("皮肉相撞的声音在石室里回响，很响，响得{名}觉得整个洞府都能听见。");
  lines.push(sp.liquid+"，顺着交合的地方往下淌，积在腰窝里，凉了。");

  if(partnerCount>=2){
    lines.push("两个人一前一后，节奏不一样。");
    lines.push("前面那个慢，后面那个快，快慢交错着来，撞得{名}分不清是哪一下顶到了哪里。");
    lines.push("有时候两个一起撞进来，撞得{名}整个人往前窜，又被拽回来。");
    lines.push("有时候一个退出去，另一个正好撞进来，中间那一下空得很短，短到{名}觉得它们从来没有分开过。");
  }
  if(partnerCount>=3){
    lines.push("第三个人终于也进来了。");
    lines.push("三条通道被撑到极限，肚子上凸起的形状已经不止一条，是好几条交叠在一起。");
    lines.push("{名}张着嘴，说不出完整的字，只能发出很轻的气声。");
    lines.push("他们三个人的节奏慢慢合到一起，一起进，一起退，一起撞到最深处。");
  }

  return lines.join("");
}

function genClimax(size,species,partnerCount){
  const s=DUAL_SIZES[size];
  const sp=DUAL_SPECIES[species];
  const lines=[];

  lines.push("热流冲在最深处的时候，是一股一股的。");
  lines.push("第一股冲进来，{名}整个人抖了一下；第二股，肚子开始鼓；第三股，鼓得更明显了，隔着皮肉能摸出形状。");
  lines.push("{名}张着嘴，声音卡在喉咙里出不来，只落出很轻的气。");
  lines.push("它没有立刻退出去，只是停在里面，等那股热流慢慢散开。");
  lines.push("散开的时候，能感觉到那东西在里面跳，跳得比先前慢。");

  if(partnerCount>=2){
    lines.push("前面那个射完，后面那个还在动。");
    lines.push("后面那个撞得更重，每撞一下，前面那个留在里面的东西就被挤出来一点，顺着腿根往下淌。");
    lines.push("后面那个射进来的时候，肚子又鼓了一层，鼓得比先前更明显。");
  }
  if(partnerCount>=3){
    lines.push("第三个人是最后射的。");
    lines.push("他射得很深，深到{名}觉得那东西已经顶到了胃。");
    lines.push("三个人都射完以后，肚子鼓得像揣了一个小东西，隔着皮肉能摸出好几条交叠的形状。");
    lines.push("{名}躺在那里，动不了，只能感觉到里面的东西在慢慢往外淌。");
  }

  return lines.join("");
}

function genAfter(size,species,partnerCount){
  const s=DUAL_SIZES[size];
  const sp=DUAL_SPECIES[species];
  const lines=[];

  lines.push("拔出去那一下，穴口合不拢，还张着。");
  lines.push("里面的东西沿着腿根往下淌，淌到膝弯，滴在石床上。");
  lines.push("腿合不上，腰还在抖。");
  lines.push(sp.after+"。");
  lines.push("空气里全是草药的味道，比先前浓。浓得有点呛。");

  if(partnerCount>=2){
    lines.push("两个人先后退出去，穴口张得更久，久到{名}觉得它合不上了。");
    lines.push("里面的东西一起涌出来，涌得比先前多，顺着腿根往下淌，淌到石床上，积了一小滩。");
  }
  if(partnerCount>=3){
    lines.push("三个人都退出去以后，{名}趴在那里，动不了。");
    lines.push("肚子上的形状慢慢消下去，消得很慢，慢到{名}觉得它不会消了。");
    lines.push("穴口还张着，里面的东西一股一股地往外涌，涌到最后，只剩下一点很轻的抽动。");
  }

  return lines.join("");
}

function generateDualText(opts){
  const o = opts || {};
  const size = DUAL_SIZES[o.size] ? o.size : "medium";
  const species = DUAL_SPECIES[o.species] ? o.species : "vine";
  const partnerCount = [1,2,3].indexOf(o.partnerCount) >= 0 ? o.partnerCount : 1;

  const fore=genFore(size,species,partnerCount);
  const insert=genInsert(size,species,partnerCount);
  const thrust=genThrust(size,species,partnerCount);
  const climax=genClimax(size,species,partnerCount);
  const after=genAfter(size,species,partnerCount);

  return {
    size:size,
    species:species,
    partnerCount:partnerCount,
    fore:fore,
    insert:insert,
    thrust:thrust,
    climax:climax,
    after:after,
    full:fore+insert+thrust+climax+after
  };
}

function countHan(text){
  const m=String(text||"").match(/[\u4e00-\u9fa5]/g);
  return m?m.length:0;
}
