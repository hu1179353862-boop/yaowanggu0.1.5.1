/* DoL 式地图数据 · 完整版 · 修复版 v2
   修复清单：
   1. moveToNode / moveToRegion 里重复 renderAll
   2. moveToNode 里 showPage 与 renderActions 顺序
   3. 加注释说明跨区移动耗时
*/

const NODES = {

  /* ---------- 洞府 ---------- */
  hall:{
    name:"中央大厅", sub:"洞府 · 核心区", icon:"home", region:"dongfu", safe:true,
    desc:"八百平米的石厅，穹顶垂着几根钟乳，地上铺着旧蒲团。",
    npcs:["N_HALL_01"],
    actions:[
      {label:"双修", icon:"heart-handshake", fn:"doUnion", cls:"primary"},
      {label:"打坐吐纳", icon:"brain", fn:"doTrain"},
      {label:"采蜜", icon:"droplet", fn:"doHoney"},
      {label:"休息", icon:"moon", fn:"doRest"},
      {label:"抚摸灵宠", icon:"hand-heart", fn:"doTouch"},
      {label:"进食", icon:"utensils", fn:"doEat"},
      {label:"洗身", icon:"droplets", fn:"doWash"},
      {label:"用器物", icon:"sparkles", fn:"doUseToy"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"丹药", icon:"pill", fn:"doPillPanel"},
      {label:"温养", icon:"flame", fn:"doPillWarm"},
      {label:"查丹", icon:"search", fn:"doPillCheck"},
      {label:"丹灵", icon:"ghost", fn:"doDanling"},
      {label:"洞府升级", icon:"home", fn:"doHomeUp"},
      {label:"查看面板", icon:"layout-dashboard", fn:"openPanelPage"}
    ],
    events:[
      {id:"hall_night_sound", chance:0.05, cond:()=>isNight(), text:"石厅里有声音。不是风，风不这样走。", hook:"doPlaza"}
    ]
  },

  cave:{
    name:"居住洞室", sub:"洞府 · 内室", icon:"bed", region:"dongfu", safe:true,
    desc:"石床、石桌、一盏长明灯，墙角堆着旧书。",
    npcs:["N_CAVE_01"],
    actions:[
      {label:"双修", icon:"heart-handshake", fn:"doUnion", cls:"primary"},
      {label:"打坐吐纳", icon:"brain", fn:"doTrain"},
      {label:"采蜜", icon:"droplet", fn:"doHoney"},
      {label:"休息", icon:"moon", fn:"doRest"},
      {label:"抚摸灵宠", icon:"hand-heart", fn:"doTouch"},
      {label:"进食", icon:"utensils", fn:"doEat"},
      {label:"洗身", icon:"droplets", fn:"doWash"},
      {label:"用器物", icon:"sparkles", fn:"doUseToy"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"丹药", icon:"pill", fn:"doPillPanel"},
      {label:"温养", icon:"flame", fn:"doPillWarm"},
      {label:"查丹", icon:"search", fn:"doPillCheck"},
      {label:"丹灵", icon:"ghost", fn:"doDanling"},
      {label:"洞府升级", icon:"home", fn:"doHomeUp"},
      {label:"查看面板", icon:"layout-dashboard", fn:"openPanelPage"}
    ]
  },

  spring:{
    name:"灵泉室", sub:"洞府 · 灵泉", icon:"droplets", region:"dongfu", safe:true,
    desc:"直径一丈五的泉眼，水面上浮着一层薄雾，灵气从水里往上冒。",
    npcs:["N_SPR_01"],
    actions:[
      {label:"取水", icon:"droplet", fn:"doSpring"},
      {label:"洗身", icon:"droplets", fn:"doWash"},
      {label:"洞府升级", icon:"home", fn:"doHomeUp"},
      {label:"回大厅", icon:"arrow-left", fn:"moveToNode", args:["hall"]}
    ]
  },

  soil:{
    name:"灵土区", sub:"洞府 · 三亩", icon:"sprout", region:"dongfu", safe:true,
    desc:"北中南三块田，土色深浅不一，田埂上插着旧木牌。",
    npcs:["N_SOIL_01"],
    actions:[
      {label:"灵田总览", icon:"wheat", fn:"doFieldPanel"},
      {label:"灵植名录", icon:"leaf", fn:"doPlantList"},
      {label:"分植", icon:"git-branch", fn:"doSplit"},
      {label:"万根合株", icon:"sprout", fn:"doFieldUnion", cls:"primary"},
      {label:"供田", icon:"droplets", fn:"doSupply"},
      {label:"移栽", icon:"sprout", fn:"doAssign"},
      {label:"灵兽档案", icon:"paw-print", fn:"doBeastPanel"},
      {label:"繁殖", icon:"heart", fn:"doBeastBreed"},
      {label:"洞府升级", icon:"home", fn:"doHomeUp"},
      {label:"回大厅", icon:"arrow-left", fn:"moveToNode", args:["hall"]}
    ]
  },

  store:{
    name:"储物工坊", sub:"洞府 · 外仓", icon:"package", region:"dongfu", safe:true,
    desc:"木架、陶瓮、几口旧箱，空气里有干药材的味道。",
    npcs:["N_STO_01"],
    actions:[
      {label:"开炉炼丹", icon:"flame", fn:"doAlchemy", cls:"primary"},
      {label:"提纯", icon:"sparkles", fn:"doRefine"},
      {label:"丹药总览", icon:"pill", fn:"doPillPanel"},
      {label:"火种", icon:"flame", fn:"doFirePanel"},
      {label:"引火纹", icon:"sparkles", fn:"doFireMark"},
      {label:"火种升阶", icon:"arrow-up-circle", fn:"doFireUp"},
      {label:"灵兽档案", icon:"paw-print", fn:"doBeastPanel"},
      {label:"繁殖", icon:"heart", fn:"doBeastBreed"},
      {label:"灵植名录", icon:"leaf", fn:"doPlantList"},
      {label:"洞府升级", icon:"home", fn:"doHomeUp"},
      {label:"回大厅", icon:"arrow-left", fn:"moveToNode", args:["hall"]}
    ]
  },

  gate:{
    name:"山谷入口", sub:"洞府 · 隐蔽", icon:"door-open", region:"dongfu", safe:true,
    desc:"藤蔓遮住的石缝，外面是下山的路。",
    npcs:["N_GATE_01"],
    actions:[
      {label:"下山去镇子", icon:"arrow-down", fn:"moveToNode", args:["town"], cls:"primary"},
      {label:"回大厅", icon:"arrow-up", fn:"moveToNode", args:["hall"]},
      {label:"洞府升级", icon:"home", fn:"doHomeUp"}
    ]
  },

  /* ---------- 广场 ---------- */
  plaza:{
    name:"宗门广场", sub:"药王谷 · 中枢", icon:"landmark", region:"guangchang", safe:true,
    desc:"青石铺的大坪，中间立着一座石碑，碑上刻着十六字谷训。",
    npcs:["N_PLZ_01"],
    actions:[
      {label:"看谷训碑", icon:"landmark", fn:"doPlaza"},
      {label:"演武场", icon:"swords", fn:"moveToNode", args:["yanwu"]},
      {label:"山门阶", icon:"stairs", fn:"moveToNode", args:["shanjie"]},
      {label:"弟子居", icon:"bed-double", fn:"moveToNode", args:["diziju"]},
      {label:"长老院", icon:"crown", fn:"moveToNode", args:["zhanglao"]},
      {label:"谷主殿", icon:"landmark", fn:"moveToNode", args:["guzhu"]},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"查看面板", icon:"layout-dashboard", fn:"openPanelPage"}
    ]
  },

  yanwu:{
    name:"演武场", sub:"宗门 · 操演", icon:"swords", region:"guangchang", safe:true,
    desc:"一片夯土的场子，场边插着木桩，桩上缠着麻绳。",
    npcs:["N_YW_01"],
    actions:[
      {label:"操演", icon:"swords", fn:"doYanwu"},
      {label:"看人比试", icon:"eye", fn:"doYanwuWatch"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回广场", icon:"arrow-left", fn:"moveToNode", args:["plaza"]}
    ]
  },

  shanjie:{
    name:"山门阶", sub:"宗门 · 石阶", icon:"stairs", region:"guangchang", safe:true,
    desc:"三百六十级石阶，从山门一直铺到广场。",
    npcs:["N_SJ_01"],
    actions:[
      {label:"上广场", icon:"arrow-up", fn:"moveToNode", args:["plaza"]},
      {label:"下镇守堂", icon:"arrow-down", fn:"moveToNode", args:["shanzhen"]},
      {label:"问话", icon:"message-circle", fn:"doAskHere"}
    ]
  },

  diziju:{
    name:"弟子居", sub:"宗门 · 宿舍", icon:"bed-double", region:"guangchang", safe:true,
    desc:"一排石屋，屋前晾着衣服。",
    npcs:["N_DZ_01"],
    actions:[
      {label:"歇脚", icon:"bed-double", fn:"doRest"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回广场", icon:"arrow-left", fn:"moveToNode", args:["plaza"]}
    ]
  },

  zhanglao:{
    name:"长老院", sub:"宗门 · 内院", icon:"crown", region:"guangchang", safe:true,
    desc:"一座独立的院子，院门关着。门上有铜环，环上有一层薄锈。",
    npcs:["N_ZL_01"],
    actions:[
      {label:"叩门", icon:"crown", fn:"doZhanglaoKnock"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回广场", icon:"arrow-left", fn:"moveToNode", args:["plaza"]}
    ]
  },

  guzhu:{
    name:"谷主殿", sub:"宗门 · 主殿", icon:"landmark", region:"guangchang", safe:true,
    desc:"殿很高，殿门开着。殿里很暗，只有几盏灯。",
    npcs:["N_GZ_01"],
    actions:[
      {label:"入殿", icon:"landmark", fn:"doGuzhuEnter"},
      {label:"看案上册子", icon:"book", fn:"doGuzhuDesk"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回广场", icon:"arrow-left", fn:"moveToNode", args:["plaza"]}
    ]
  },

  /* ---------- 功勋堂 ---------- */
  gongxun:{
    name:"功勋堂", sub:"宗门 · 任务", icon:"award", region:"gongxun", safe:true,
    desc:"任务司、贡献殿、兑换处，墙上挂满了木牌。",
    npcs:["N_GX_01","N_GX_02"],
    actions:[
      {label:"任务司", icon:"clipboard-list", fn:"doGongxunTask"},
      {label:"贡献殿", icon:"award", fn:"doGongxunRecord"},
      {label:"兑换处", icon:"gift", fn:"doGongxunExchange"},
      {label:"考课堂", icon:"file-check", fn:"moveToNode", args:["kaoke"]},
      {label:"传功堂", icon:"book-open", fn:"moveToNode", args:["chuanggong"]},
      {label:"藏经阁", icon:"library", fn:"moveToNode", args:["cangjing"]},
      {label:"情报堂", icon:"eye", fn:"moveToNode", args:["qingbao"]},
      {label:"问话", icon:"message-circle", fn:"doAskHere"}
    ]
  },

  kaoke:{
    name:"考课堂", sub:"宗门 · 考核", icon:"file-check", region:"gongxun", safe:true,
    desc:"月课司与考核司并排，门口贴着一张补考名单。",
    npcs:["N_KK_01"],
    actions:[
      {label:"月课司", icon:"file-check", fn:"doKaokeSubmit"},
      {label:"考核司", icon:"award", fn:"doKaokeExam"},
      {label:"补考", icon:"rotate-ccw", fn:"doKaokeRetake"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回功勋堂", icon:"arrow-left", fn:"moveToNode", args:["gongxun"]}
    ]
  },

  chuanggong:{
    name:"传功堂", sub:"宗门 · 讲授", icon:"book-open", region:"gongxun", safe:true,
    desc:"讲经阁里坐满了人，月课出题司的门关着。",
    npcs:["N_CG_01","N_CG_02"],
    actions:[
      {label:"讲经阁", icon:"book-open", fn:"doChuanggongListen"},
      {label:"月课出题司", icon:"file-question", fn:"doChuanggongTopics"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回功勋堂", icon:"arrow-left", fn:"moveToNode", args:["gongxun"]}
    ]
  },

  cangjing:{
    name:"藏经阁", sub:"宗门 · 典籍", icon:"library", region:"gongxun", safe:true,
    desc:"借阅处排着队，拓印室的门帘掀着，里面有机括声。",
    npcs:["N_CJ_01"],
    actions:[
      {label:"借阅处", icon:"library", fn:"doCangjingBorrow"},
      {label:"拓印室", icon:"copy", fn:"doCangjingCopy"},
      {label:"保密等级", icon:"lock", fn:"doCangjingLevels"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回功勋堂", icon:"arrow-left", fn:"moveToNode", args:["gongxun"]}
    ]
  },

  qingbao:{
    name:"情报堂", sub:"宗门 · 消息", icon:"eye", region:"gongxun", safe:true,
    desc:"情报阁的帘子很厚，悬赏墙上贴满了纸。",
    npcs:["N_QB_01"],
    actions:[
      {label:"情报阁", icon:"eye", fn:"doQingbaoBuy"},
      {label:"悬赏墙", icon:"file-text", fn:"doQingbaoBounty"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回功勋堂", icon:"arrow-left", fn:"moveToNode", args:["gongxun"]}
    ]
  },

  /* ---------- 灵植堂 ---------- */
  lingzhi:{
    name:"灵植堂", sub:"宗门 · 灵田", icon:"leaf", region:"lingzhi", safe:true,
    desc:"灵田司的册子摊在桌上，药圃里有人在弯腰。",
    npcs:["N_LZ_01"],
    actions:[
      {label:"灵田司", icon:"wheat", fn:"doLingzhiOffice"},
      {label:"药圃", icon:"flower-2", fn:"moveToNode", args:["yaopu"]},
      {label:"后山", icon:"mountain", fn:"moveToNode", args:["houshan"]},
      {label:"御兽堂", icon:"paw-print", fn:"moveToNode", args:["yushou"]},
      {label:"采收", icon:"scissors", fn:"doYaopuPick"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"}
    ]
  },

  yaopu:{
    name:"药圃", sub:"宗门 · 种植", icon:"flower-2", region:"lingzhi", safe:true,
    desc:"一垄一垄的灵草，垄间有细渠，水从渠里慢慢流。",
    npcs:["N_YP_01"],
    actions:[
      {label:"采灵草", icon:"flower-2", fn:"doYaopuPick"},
      {label:"看垄", icon:"eye", fn:"doYaopuView"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回灵植堂", icon:"arrow-left", fn:"moveToNode", args:["lingzhi"]}
    ]
  },

  houshan:{
    name:"后山", sub:"宗门 · 野地", icon:"mountain", region:"lingzhi", safe:true,
    desc:"坡很陡，树很密。林下有踩出来的小路。",
    npcs:["N_HS_01"],
    actions:[
      {label:"进林子", icon:"mountain", fn:"doHoushan"},
      {label:"找灵露草", icon:"leaf", fn:"doHoushanHerb"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回灵植堂", icon:"arrow-left", fn:"moveToNode", args:["lingzhi"]}
    ],
    events:[
      {id:"houshan_beast", chance:0.12, text:"林子里有东西动了一下。", hook:"rollAssault"}
    ]
  },

  yushou:{
    name:"御兽堂", sub:"宗门 · 灵兽", icon:"paw-print", region:"lingzhi", safe:true,
    desc:"兽栏里传出低吼，驯兽场围着一圈木栅。",
    npcs:["N_YS_01"],
    actions:[
      {label:"兽栏", icon:"paw-print", fn:"doBeastPanel"},
      {label:"驯兽场", icon:"target", fn:"doYushouTrain"},
      {label:"兽契", icon:"file-signature", fn:"doYushouContract"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回灵植堂", icon:"arrow-left", fn:"moveToNode", args:["lingzhi"]}
    ]
  },

  shoulan:{
    name:"兽栏外场", sub:"宗门 · 驯兽", icon:"paw-print", region:"lingzhi", safe:true,
    desc:"一圈木栅，栅里有草堆。草堆上趴着几只小兽。",
    npcs:["N_SHL_01"],
    actions:[
      {label:"看兽", icon:"paw-print", fn:"doShoulanView"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回御兽堂", icon:"arrow-left", fn:"moveToNode", args:["yushou"]}
    ]
  },

  /* ---------- 丹堂 ---------- */
  dan:{
    name:"丹堂", sub:"宗门 · 炼丹", icon:"flame", region:"dan", safe:true,
    desc:"丹房的门一直开着，药气从里面涌出来。",
    npcs:["N_DAN_01","N_DAN_02"],
    actions:[
      {label:"丹房", icon:"flame", fn:"doAlchemy", cls:"primary"},
      {label:"鉴丹室", icon:"search", fn:"doDanAppraise"},
      {label:"丹方阁", icon:"book", fn:"doDanRecipes"},
      {label:"丹药兑换", icon:"gift", fn:"doDanExchange"},
      {label:"藏丹洞", icon:"archive", fn:"moveToNode", args:["cangdan"]},
      {label:"器堂", icon:"hammer", fn:"moveToNode", args:["qi"]},
      {label:"符堂", icon:"scroll", fn:"moveToNode", args:["fu"]},
      {label:"阵堂", icon:"hexagon", fn:"moveToNode", args:["zhen"]},
      {label:"问话", icon:"message-circle", fn:"doAskHere"}
    ]
  },

  cangdan:{
    name:"藏丹洞", sub:"宗门 · 库藏", icon:"archive", region:"dan", safe:true,
    desc:"洞口用石门封着，门上有一道铜锁。",
    npcs:["N_CD_01"],
    actions:[
      {label:"看锁", icon:"archive", fn:"doCangdanLock"},
      {label:"开锁", icon:"key", fn:"doCangdanOpen"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回丹堂", icon:"arrow-left", fn:"moveToNode", args:["dan"]}
    ]
  },

  qi:{
    name:"器堂", sub:"宗门 · 炼器", icon:"hammer", region:"dan", safe:true,
    desc:"炼器房的炉火没熄，修坊里堆着断剑。",
    npcs:["N_QI_01"],
    actions:[
      {label:"炼器房", icon:"hammer", fn:"doQiForge"},
      {label:"修坊", icon:"wrench", fn:"doQiRepair"},
      {label:"鉴定", icon:"search", fn:"doQiAppraise"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回丹堂", icon:"arrow-left", fn:"moveToNode", args:["dan"]}
    ]
  },

  fu:{
    name:"符堂", sub:"宗门 · 符箓", icon:"scroll", region:"dan", safe:true,
    desc:"符房的门帘是黄的，符箓窗口前排着三个人。",
    npcs:["N_FU_01"],
    actions:[
      {label:"符房", icon:"scroll", fn:"doFuDraw"},
      {label:"符箓窗口", icon:"shopping-bag", fn:"doFuSell"},
      {label:"鉴定", icon:"search", fn:"doFuAppraise"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回丹堂", icon:"arrow-left", fn:"moveToNode", args:["dan"]}
    ]
  },

  zhen:{
    name:"阵堂", sub:"宗门 · 阵法", icon:"hexagon", region:"dan", safe:true,
    desc:"阵枢司里摆着一座小型的护山阵模型，阵材库锁着。",
    npcs:["N_ZH_01"],
    actions:[
      {label:"阵枢司", icon:"hexagon", fn:"doZhenView"},
      {label:"阵材库", icon:"package", fn:"doZhenMaterial"},
      {label:"布阵", icon:"grid-3x3", fn:"doZhenSet"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回丹堂", icon:"arrow-left", fn:"moveToNode", args:["dan"]}
    ]
  },

  /* ---------- 戒律堂 ---------- */
  jielv:{
    name:"戒律堂", sub:"宗门 · 刑罚", icon:"gavel", region:"jielv", safe:true,
    desc:"刑堂的门是铁的，巡查司的人进进出出，不说话。",
    npcs:["N_JL_01"],
    actions:[
      {label:"刑堂", icon:"gavel", fn:"doJielvRules"},
      {label:"巡查司", icon:"shield-alert", fn:"doJielvPatrol"},
      {label:"禁地", icon:"lock", fn:"moveToNode", args:["jindi"]},
      {label:"镇守堂", icon:"shield", fn:"moveToNode", args:["shanzhen"]},
      {label:"历练堂", icon:"compass", fn:"moveToNode", args:["lishi"]},
      {label:"问话", icon:"message-circle", fn:"doAskHere"}
    ]
  },

  jindi:{
    name:"禁地", sub:"宗门 · 封锁", icon:"lock", region:"jielv", safe:true,
    desc:"一道石墙，墙上有阵纹，纹路是暗的。墙前立着一块碑。",
    npcs:["N_JD_01"],
    actions:[
      {label:"看碑", icon:"lock", fn:"doJindiStele"},
      {label:"入禁地", icon:"door-open", fn:"doJindiEnter"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回戒律堂", icon:"arrow-left", fn:"moveToNode", args:["jielv"]}
    ]
  },

  shanzhen:{
    name:"镇守堂", sub:"宗门 · 山门", icon:"shield", region:"jielv", safe:true,
    desc:"山门司的人站在门口，巡逻队刚出去一队。",
    npcs:["N_SZ_01"],
    actions:[
      {label:"山门司", icon:"shield", fn:"doShanzhenGate"},
      {label:"巡逻队", icon:"footprints", fn:"doShanzhenPatrol"},
      {label:"出山门去镇子", icon:"arrow-down", fn:"moveToNode", args:["town"], cls:"primary"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回戒律堂", icon:"arrow-left", fn:"moveToNode", args:["jielv"]}
    ]
  },

  lishi:{
    name:"历练堂", sub:"宗门 · 试炼", icon:"compass", region:"jielv", safe:true,
    desc:"秘境司的门上贴着一张告示，试炼场在山后。",
    npcs:["N_LS_01"],
    actions:[
      {label:"秘境司", icon:"compass", fn:"doLishiTake"},
      {label:"试炼场", icon:"target", fn:"moveToNode", args:["shilian"]},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回戒律堂", icon:"arrow-left", fn:"moveToNode", args:["jielv"]}
    ]
  },

  shilian:{
    name:"试炼场", sub:"宗门 · 秘境", icon:"target", region:"jielv", safe:true,
    desc:"一片围起来的空地，地上画着阵纹。阵纹是暗红的。",
    npcs:["N_SL_01"],
    actions:[
      {label:"踩阵", icon:"target", fn:"doShilian"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回历练堂", icon:"arrow-left", fn:"moveToNode", args:["lishi"]}
    ]
  },

  /* ---------- 医堂 ---------- */
  yi:{
    name:"医堂", sub:"宗门 · 疗伤", icon:"heart-pulse", region:"yi", safe:true,
    desc:"诊室的门开着，药浴房的水汽从门缝里冒出来。",
    npcs:["N_YI_01"],
    actions:[
      {label:"诊室", icon:"heart-pulse", fn:"doYiDiagnose"},
      {label:"药浴房", icon:"droplets", fn:"doYiBath"},
      {label:"解毒", icon:"shield-plus", fn:"doYiDetox"},
      {label:"外事堂", icon:"globe", fn:"moveToNode", args:["waishi"]},
      {label:"膳堂", icon:"utensils", fn:"moveToNode", args:["shantang"]},
      {label:"问话", icon:"message-circle", fn:"doAskHere"}
    ]
  },

  waishi:{
    name:"外事堂", sub:"宗门 · 外交", icon:"globe", region:"yi", safe:true,
    desc:"商队司的人正在点货，外客接待的厅里坐着两个生面孔。",
    npcs:["N_WS_01"],
    actions:[
      {label:"商队司", icon:"globe", fn:"doWaishiTrade"},
      {label:"外客接待", icon:"users", fn:"doWaishiGuest"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回医堂", icon:"arrow-left", fn:"moveToNode", args:["yi"]}
    ]
  },

  shantang:{
    name:"膳堂外院", sub:"宗门 · 饭食", icon:"utensils", region:"yi", safe:true,
    desc:"几张长桌，桌上摆着粗瓷碗。灶间在里头。",
    npcs:["N_ST_01"],
    actions:[
      {label:"用饭", icon:"utensils", fn:"doEat"},
      {label:"问话", icon:"message-circle", fn:"doAskHere"},
      {label:"回医堂", icon:"arrow-left", fn:"moveToNode", args:["yi"]}
    ]
  },

  /* ---------- 庶务堂 ---------- */
  shuzheng:{
    name:"庶务堂", sub:"宗门 · 后勤", icon:"clipboard-list", region:"shuzheng", safe:true,
    desc:"月俸房、库房、膳堂、杂役司四道窗口排成一排
