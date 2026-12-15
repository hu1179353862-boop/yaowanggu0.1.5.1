/* 火种图鉴 · 五阶九纹
   基础值 × n = 第n纹所需灵气
   九纹累计 = 基础值 × 45
   升阶额外 = 基础值 × 30
   升阶总耗 = 基础值 × 75
*/
const FIRE_TIERS=[
  {
    key:"fan",name:"凡火",base:10,stone:7.5,
    forms:"灶火、炭火、松明火、地火引火",
    color:"橙黄，焰头不稳，遇风则歪",
    temp:"约600~900℃",
    pillTier:"一品~二品",
    fireMod:-5,boomMod:10,
    desc:"凡火是修士入门的第一把火。烧的是凡间柴炭，引的是地脉余温，没有灵性，全凭炼者以灵力托着。火苗舔上炉底时忽高忽低，须时时以灵力压着，一松手就散。",
    types:[
      {name:"灶火",element:"凡",nature:"平",use:"最贱，只炼凡丹"},
      {name:"炭火",element:"凡",nature:"温",use:"火性稳，炼凡丹不易炸炉"},
      {name:"松明火",element:"木",nature:"烈",use:"火性烈，炼凡丹易焦"},
      {name:"地火引火",element:"土",nature:"温",use:"火性沉，炼凡丹药性偏温"}
    ]
  },
  {
    key:"ling",name:"灵火",base:100,stone:75,
    forms:"青木灵火、地心熔火、松风灵火",
    color:"青中带白，焰头稳定，内焰有细纹流转",
    temp:"约1200~1600℃",
    pillTier:"三品~四品",
    fireMod:0,boomMod:0,
    desc:"灵火已有灵性，能自行辨药、自行调温。灵火炼三品玄丹，火候不必时时守着，但遇丹纹初成那一瞬，仍须以神识压住火头，否则纹路会走歪。",
    types:[
      {name:"青木灵火",element:"木",nature:"温",use:"温养固元，最宜疗愈、固本丹"},
      {name:"地心熔火",element:"土兼火",nature:"烈",use:"刚猛，最宜攻伐、炼体丹"},
      {name:"松风灵火",element:"木",nature:"平",use:"火性轻，最宜凝神、安神丹"},
      {name:"赤阳灵火",element:"火",nature:"热",use:"火性燥，最宜破寒、温阳丹"},
      {name:"玄水灵火",element:"水",nature:"寒",use:"火性冷，最宜滋阴、清热丹"}
    ]
  },
  {
    key:"zhen",name:"珍火",base:1000,stone:750,
    forms:"赤阳真火、九幽阴火、雷泽紫火",
    color:"赤中带金，焰头凝而不散，焰心有一点白",
    temp:"约2000~2800℃",
    pillTier:"五品~六品",
    fireMod:5,boomMod:-10,
    desc:"珍火已能离体三尺，焰头可随神识转向。珍火炼五品天丹，须在灵脉节点上炼，火借灵脉，丹气才不散。",
    types:[
      {name:"赤阳真火",element:"火",nature:"至热",use:"至阳，炼五品破境丹最宜"},
      {name:"九幽阴火",element:"水",nature:"至寒",use:"至阴，炼六品疗愈丹最宜"},
      {name:"雷泽紫火",element:"雷",nature:"烈",use:"带雷性，炼破境、攻伐丹最宜"},
      {name:"金乌真火",element:"火",nature:"热",use:"带金性，炼攻伐、炼体丹最宜"},
      {name:"月华真火",element:"水",nature:"寒",use:"带月性，炼凝神、安神丹最宜"}
    ]
  },
  {
    key:"xian",name:"仙火",base:10000,stone:7500,
    forms:"太初紫火、混沌青火、鸿蒙白焰",
    color:"紫中带白，焰头无形，只见光不见焰",
    temp:"约4000~6000℃",
    pillTier:"七品~八品",
    fireMod:10,boomMod:-15,
    desc:"仙火已非凡火，焰头可化形，可离体十丈。仙火炼七品以上丹，须在洞天福地炼，火借洞天灵气，丹气才成。",
    types:[
      {name:"太初紫火",element:"仙性",nature:"平",use:"火随道纹走，炼七品道丹最宜"},
      {name:"混沌青火",element:"仙性",nature:"平",use:"火性混沌，能容百药，炼八品圣丹最宜"},
      {name:"鸿蒙白焰",element:"仙性",nature:"平",use:"火性至纯，不伤药性，炼续命丹最宜"},
      {name:"九幽紫火",element:"仙性",nature:"寒",use:"火性阴，炼滋阴、疗毒丹最宜"},
      {name:"赤阳金火",element:"仙性",nature:"热",use:"火性阳，炼攻伐、破境丹最宜"}
    ]
  },
  {
    key:"shen",name:"神火",base:100000,stone:75000,
    forms:"混沌神火、鸿蒙道火、太初真火",
    color:"无色，只见虚空扭曲，不见焰形",
    temp:"不可测",
    pillTier:"九品~仙品",
    fireMod:15,boomMod:-20,
    desc:"神火已无焰形，只见虚空扭曲。神火炼九品以上丹，须以人主契，丹灵自行合炼，非炉火可成。",
    types:[
      {name:"混沌神火",element:"仙性100+",nature:"平",use:"火性混沌，能容五行，炼九品仙丹最宜"},
      {name:"鸿蒙道火",element:"仙性100+",nature:"平",use:"火性至道，能改一界灵脉，炼仙品神丹最宜"},
      {name:"太初真火",element:"仙性100+",nature:"平",use:"火性至初，能开一处洞天，炼仙品神丹最宜"},
      {name:"九幽神火",element:"仙性100+",nature:"寒",use:"火性至阴，炼镇界、封印丹最宜"},
      {name:"赤阳神火",element:"仙性100+",nature:"热",use:"火性至阳，炼开天、破界丹最宜"}
    ]
  }
];

/* 火种计算 */
function fireMarkCost(tierIdx,n){
  const t=FIRE_TIERS[tierIdx];
  return t.base*n;
}
function fireTotalMarks(tierIdx){
  return FIRE_TIERS[tierIdx].base*45;
}
function fireUpgradeCost(tierIdx){
  return FIRE_TIERS[tierIdx].base*75;
}
function fireStoneCost(tierIdx){
  return FIRE_TIERS[tierIdx].stone;
}
