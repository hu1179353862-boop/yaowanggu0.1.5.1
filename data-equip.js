/* 灵器图鉴 · 五阶四品
   字段：name 名称 / tier 阶位 / grade 品级 / type 用途 / element 属性
        atk 可斩灵兽阶 / dur 满纹 / price 基准价 / note 备注
*/
const EQUIP_TIERS=[
  {key:"fa",name:"法器",realm:"炼气期",dur:3,spirit:"无灵",bind:"滴血认主",feed:"下品灵石1块/日"},
  {key:"ling",name:"灵器",realm:"筑基期",dur:6,spirit:"灵胚",bind:"神识烙印",feed:"中品灵石1块/日"},
  {key:"bao",name:"宝器",realm:"金丹期",dur:9,spirit:"器灵初生",bind:"契约认主",feed:"上品灵石1块/日"},
  {key:"dao",name:"道器",realm:"元婴期以上",dur:12,spirit:"器灵人形",bind:"人主契",feed:"极品灵石1块/日"},
  {key:"xian",name:"仙器",realm:"化神期以上",dur:15,spirit:"器灵化形",bind:"人主契",feed:"灵晶1枚/日"}
];

const EQUIP_GRADES=["下品","中品","上品","极品"];

const EQUIPS=[
  /* ---------- 法器 ---------- */
  {name:"粗铁剑",tier:"fa",grade:"下品",type:"攻伐",element:"金",atk:0,dur:3,price:[80,120],unit:"xia",note:"凡铁打就，剑身无纹，刃口钝。注入灵力可斩凡物，遇灵兽则卷刃。"},
  {name:"桃木剑",tier:"fa",grade:"下品",type:"攻伐",element:"木",atk:0,dur:3,price:[60,100],unit:"xia",note:"桃木削成，剑身刻简单符纹。辟邪、斩阴物有奇效，斩实体则不如铁剑。"},
  {name:"符纸",tier:"fa",grade:"下品",type:"辅助",element:"无属",atk:0,dur:3,price:[2,4],unit:"gong",note:"黄纸朱砂，一次性。贴于物上可引一次小术，用后即焚。"},
  {name:"铜铃",tier:"fa",grade:"下品",type:"辅助",element:"金",atk:0,dur:3,price:[70,110],unit:"xia",note:"铜铸小铃，摇之可惊阴物、驱小兽。铃声范围三丈。"},
  {name:"罗盘",tier:"fa",grade:"下品",type:"辅助",element:"土",atk:0,dur:3,price:[90,130],unit:"xia",note:"木盘铜针，可指灵脉方位。精度粗，只辨大致方向。"},
  {name:"粗铁锄",tier:"fa",grade:"下品",type:"种植",element:"土",atk:0,dur:3,price:[90,140],unit:"wen",note:"凡铁打造，锄头钝。翻灵土须注入灵力，一日耗灵力一成。"},
  {name:"矿镐",tier:"fa",grade:"下品",type:"采集",element:"金",atk:0,dur:3,price:[140,220],unit:"wen",note:"凡铁镐头，可凿凡石。凿灵石矿则卷刃。"},
  {name:"灵铁剑",tier:"fa",grade:"中品",type:"攻伐",element:"金",atk:2,dur:3,price:[400,600],unit:"xia",note:"凡铁掺灵砂，剑身一道灵纹。可斩低阶灵兽。"},
  {name:"灵木杖",tier:"fa",grade:"中品",type:"辅助",element:"木",atk:0,dur:3,price:[380,560],unit:"xia",note:"灵木削成，杖头嵌一枚下品灵石。可引木属小术。"},
  {name:"灵纹符",tier:"fa",grade:"中品",type:"辅助",element:"无属",atk:0,dur:3,price:[350,520],unit:"xia",note:"符纸绘灵纹，可存一道小术，可反复使用三次。"},
  {name:"灵纹铃",tier:"fa",grade:"中品",type:"辅助",element:"金",atk:0,dur:3,price:[400,580],unit:"xia",note:"铜铃刻灵纹，摇之可惊退二阶以下灵兽。范围十丈。"},
  {name:"灵纹罗盘",tier:"fa",grade:"中品",type:"辅助",element:"土",atk:0,dur:3,price:[450,650],unit:"xia",note:"木盘嵌灵砂，可指灵脉方位与大致深浅。可辨十丈内灵脉。"},
  {name:"灵纹锄",tier:"fa",grade:"中品",type:"种植",element:"土",atk:0,dur:3,price:[420,620],unit:"xia",note:"锄头掺灵砂，翻灵土不耗灵力。一日可翻一亩。"},
  {name:"灵铁长剑",tier:"fa",grade:"上品",type:"攻伐",element:"金",atk:3,dur:3,price:[1600,2400],unit:"xia",note:"灵铁打造，剑身三道灵纹。可斩三阶灵兽，满纹时可发一道剑气。"},
  {name:"灵木法杖",tier:"fa",grade:"上品",type:"辅助",element:"木",atk:0,dur:3,price:[1500,2200],unit:"xia",note:"灵木整枝削成，杖头嵌一枚中品灵石。可引木属中术。"},
  {name:"灵纹宝符",tier:"fa",grade:"上品",type:"辅助",element:"无属",atk:0,dur:3,price:[1400,2100],unit:"xia",note:"符纸绘三道灵纹，可存一道中术，可反复使用五次。"},
  {name:"灵纹宝铃",tier:"fa",grade:"上品",type:"辅助",element:"金",atk:0,dur:3,price:[1600,2300],unit:"xia",note:"铜铃刻三道灵纹，可惊退三阶以下灵兽。范围三十丈。"},
  {name:"灵纹宝罗盘",tier:"fa",grade:"上品",type:"辅助",element:"土",atk:0,dur:3,price:[1800,2600],unit:"xia",note:"木盘嵌三枚灵砂，可指灵脉方位、深浅与走向。可辨百丈内灵脉。"},
  {name:"灵纹宝锄",tier:"fa",grade:"上品",type:"种植",element:"土",atk:0,dur:3,price:[1700,2500],unit:"xia",note:"锄头三道灵纹，翻灵土不耗灵力，且能松土养脉。一日可翻三亩。"},
  {name:"灵铁宝剑",tier:"fa",grade:"极品",type:"攻伐",element:"金",atk:4,dur:3,price:[8000,12000],unit:"xia",note:"灵铁精炼九次，剑身三道灵纹圆满。可斩四阶灵兽，满纹时可发三道剑气。"},
  {name:"灵木宝杖",tier:"fa",grade:"极品",type:"辅助",element:"木",atk:0,dur:3,price:[7500,11000],unit:"xia",note:"灵木整枝以灵泉养三年，杖头嵌一枚上品灵石。可辨灵植年份。"},
  {name:"灵纹宝箓",tier:"fa",grade:"极品",type:"辅助",element:"无属",atk:0,dur:3,price:[7000,10500],unit:"xia",note:"符纸绘三道灵纹圆满，可存一道大术，可反复使用十次。"},
  {name:"灵纹宝铃",tier:"fa",grade:"极品",type:"辅助",element:"金",atk:0,dur:3,price:[8000,11500],unit:"xia",note:"铜铃刻三道灵纹圆满，可惊退四阶以下灵兽。范围五十丈。"},
  {name:"灵纹宝罗盘",tier:"fa",grade:"极品",type:"辅助",element:"土",atk:0,dur:3,price:[9000,13000],unit:"xia",note:"木盘嵌九枚灵砂，可辨三百丈内灵脉节点。"},
  {name:"灵纹宝锄",tier:"fa",grade:"极品",type:"种植",element:"土",atk:0,dur:3,price:[8500,12500],unit:"xia",note:"锄头三道灵纹圆满，翻灵土不耗灵力，能松土养脉、引灵入土。一日可翻五亩。"},

  /* ---------- 灵器 ---------- */
  {name:"灵铁灵剑",tier:"ling",grade:"下品",type:"攻伐",element:"金",atk:5,dur:6,price:[8000,12000],unit:"xia",note:"灵铁精炼，剑身二道灵纹。可斩五阶灵兽，满纹时可发五道剑气。"},
  {name:"灵木灵杖",tier:"ling",grade:"下品",type:"辅助",element:"木",atk:0,dur:6,price:[7500,11000],unit:"xia",note:"灵木整枝以灵泉养十年，杖头嵌一枚上品灵石。可辨灵植年份与品阶。"},
  {name:"灵玉灵符",tier:"ling",grade:"下品",type:"辅助",element:"无属",atk:0,dur:6,price:[7000,10500],unit:"xia",note:"灵玉为基，刻二道灵纹。可存一道大术，可反复使用二十次。"},
  {name:"灵兽骨灵杖",tier:"ling",grade:"下品",type:"辅助",element:"土",atk:0,dur:6,price:[8000,11500],unit:"xia",note:"灵兽骨为杖，骨上有天然灵纹。可引土属大术，护体、镇地、寻矿。"},
  {name:"灵铁灵锄",tier:"ling",grade:"下品",type:"种植",element:"土",atk:0,dur:6,price:[8500,12500],unit:"xia",note:"灵铁打造，锄头二道灵纹。翻灵土不耗灵力，能辨土质。一日可翻十亩。"},
  {name:"灵铁灵剑",tier:"ling",grade:"中品",type:"攻伐",element:"金",atk:6,dur:6,price:[40000,60000],unit:"xia",note:"灵铁精炼三次，剑身三道灵纹。可斩六阶灵兽，可发一道剑芒。"},
  {name:"灵木灵杖",tier:"ling",grade:"中品",type:"辅助",element:"木",atk:0,dur:6,price:[38000,56000],unit:"xia",note:"灵木整枝以灵泉养三十年，杖头嵌一枚极品灵石。可催生灵植开智。"},
  {name:"灵玉灵符",tier:"ling",grade:"中品",type:"辅助",element:"无属",atk:0,dur:6,price:[35000,52000],unit:"xia",note:"灵玉为基，刻三道灵纹。可存一道大术，可反复使用五十次。"},
  {name:"灵兽骨灵杖",tier:"ling",grade:"中品",type:"辅助",element:"土",atk:0,dur:6,price:[40000,58000],unit:"xia",note:"灵兽骨为杖，骨上三道天然灵纹。可辨地脉。"},
  {name:"灵铁灵锄",tier:"ling",grade:"中品",type:"种植",element:"土",atk:0,dur:6,price:[42000,62000],unit:"xia",note:"灵铁打造，锄头三道灵纹。能催灵植生长。一日可翻二十亩。"},
  {name:"灵铁灵剑",tier:"ling",grade:"上品",type:"攻伐",element:"金",atk:7,dur:6,price:[160000,240000],unit:"xia",note:"灵铁精炼六次，剑身四道灵纹。可斩七阶灵兽，可发三道剑芒。"},
  {name:"灵木灵杖",tier:"ling",grade:"上品",type:"辅助",element:"木",atk:0,dur:6,price:[150000,220000],unit:"xia",note:"灵木整枝以灵泉养六十年。可催生灵植分植。"},
  {name:"灵玉灵符",tier:"ling",grade:"上品",type:"辅助",element:"无属",atk:0,dur:6,price:[140000,210000],unit:"xia",note:"灵玉为基，刻四道灵纹。可反复使用一百次。"},
  {name:"灵兽骨灵杖",tier:"ling",grade:"上品",type:"辅助",element:"土",atk:0,dur:6,price:[160000,230000],unit:"xia",note:"灵兽骨为杖，骨上四道天然灵纹。可催灵田升级。"},
  {name:"灵铁灵锄",tier:"ling",grade:"上品",type:"种植",element:"土",atk:0,dur:6,price:[170000,250000],unit:"xia",note:"灵铁打造，锄头四道灵纹。能催灵植分植。一日可翻五十亩。"},
  {name:"灵铁灵剑",tier:"ling",grade:"极品",type:"攻伐",element:"金",atk:8,dur:6,price:[80000,120000],unit:"xia",note:"灵铁精炼九次，剑身六道灵纹圆满。可斩八阶灵兽，可发五道剑芒。"},
  {name:"灵木灵杖",tier:"ling",grade:"极品",type:"辅助",element:"木",atk:0,dur:6,price:[75000,110000],unit:"xia",note:"灵木整枝以灵泉养百年。可催生灵植升品。"},
  {name:"灵玉灵符",tier:"ling",grade:"极品",type:"辅助",element:"无属",atk:0,dur:6,price:[70000,105000],unit:"xia",note:"灵玉为基，刻六道灵纹圆满。可反复使用二百次。"},
  {name:"灵兽骨灵杖",tier:"ling",grade:"极品",type:"辅助",element:"土",atk:0,dur:6,price:[80000,115000],unit:"xia",note:"灵兽骨为杖，骨上六道天然灵纹圆满。可催灵田升阶。"},
  {name:"灵铁灵锄",tier:"ling",grade:"极品",type:"种植",element:"土",atk:0,dur:6,price:[85000,125000],unit:"xia",note:"灵铁打造，锄头六道灵纹圆满。能催灵植升品。一日可翻百亩。"},

  /* ---------- 宝器 ---------- */
  {name:"宝铁宝剑",tier:"bao",grade:"下品",type:"攻伐",element:"金",atk:9,dur:9,price:[80000,120000],unit:"xia",note:"宝铁打造，剑身三道宝纹。可斩九阶灵兽，可发一道宝芒。"},
  {name:"宝木宝杖",tier:"bao",grade:"下品",type:"辅助",element:"木",atk:0,dur:9,price:[75000,110000],unit:"xia",note:"宝木整枝以灵泉养三百年。可催生灵植结种。"},
  {name:"宝玉宝符",tier:"bao",grade:"下品",type:"辅助",element:"无属",atk:0,dur:9,price:[70000,105000],unit:"xia",note:"宝玉为基，刻三道宝纹。可反复使用五百次。"},
  {name:"宝骨宝杖",tier:"bao",grade:"下品",type:"辅助",element:"土",atk:0,dur:9,price:[80000,115000],unit:"xia",note:"宝兽骨为杖，骨上三道天然宝纹。可催灵田升级、升阶。"},
  {name:"宝铁宝锄",tier:"bao",grade:"下品",type:"种植",element:"土",atk:0,dur:9,price:[85000,125000],unit:"xia",note:"宝铁打造，锄头三道宝纹。能催灵植结种。一日可翻三百亩。"},
  {name:"宝铁宝剑",tier:"bao",grade:"中品",type:"攻伐",element:"金",atk:10,dur:9,price:[240000,360000],unit:"xia",note:"宝铁精炼三次，剑身五道宝纹。可斩十阶灵兽，可发三道宝芒。"},
  {name:"宝木宝杖",tier:"bao",grade:"中品",type:"辅助",element:"木",atk:0,dur:9,price:[225000,330000],unit:"xia",note:"宝木整枝以灵泉养五百年。可催生灵植化形。"},
  {name:"宝玉宝符",tier:"bao",grade:"中品",type:"辅助",element:"无属",atk:0,dur:9,price:[210000,315000],unit:"xia",note:"宝玉为基，刻五道宝纹。可反复使用一千次。"},
  {name:"宝骨宝杖",tier:"bao",grade:"中品",type:"辅助",element:"土",atk:0,dur:9,price:[240000,345000],unit:"xia",note:"宝兽骨为杖，骨上五道天然宝纹。可催灵田化洞天。"},
  {name:"宝铁宝锄",tier:"bao",grade:"中品",type:"种植",element:"土",atk:0,dur:9,price:[255000,375000],unit:"xia",note:"宝铁打造，锄头五道宝纹。能催灵植化形。一日可翻五百亩。"},
  {name:"宝铁宝剑",tier:"bao",grade:"上品",type:"攻伐",element:"金",atk:11,dur:9,price:[640000,960000],unit:"xia",note:"宝铁精炼六次，剑身七道宝纹。可斩十一阶灵兽，可发五道宝芒。"},
  {name:"宝木宝杖",tier:"bao",grade:"上品",type:"辅助",element:"木",atk:0,dur:9,price:[600000,880000],unit:"xia",note:"宝木整枝以灵泉养八百年。可催灵植开灵智。"},
  {name:"宝玉宝符",tier:"bao",grade:"上品",type:"辅助",element:"无属",atk:0,dur:9,price:[560000,840000],unit:"xia",note:"宝玉为基，刻七道宝纹。可反复使用二千次。"},
  {name:"宝骨宝杖",tier:"bao",grade:"上品",type:"辅助",element:"土",atk:0,dur:9,price:[640000,920000],unit:"xia",note:"宝兽骨为杖，骨上七道天然宝纹。可催灵田结灵脉。"},
  {name:"宝铁宝锄",tier:"bao",grade:"上品",type:"种植",element:"土",atk:0,dur:9,price:[680000,1000000],unit:"xia",note:"宝铁打造，锄头七道宝纹。能催灵植开灵智。一日可翻八百亩。"},
  {name:"宝铁宝剑",tier:"bao",grade:"极品",type:"攻伐",element:"金",atk:12,dur:9,price:[800000,1200000],unit:"xia",note:"宝铁精炼九次，剑身九道宝纹圆满。可斩十二阶灵兽，可发九道宝芒。"},
  {name:"宝木宝杖",tier:"bao",grade:"极品",type:"辅助",element:"木",atk:0,dur:9,price:[750000,1100000],unit:"xia",note:"宝木整枝以灵泉养一千年。可催灵植升仙品。"},
  {name:"宝玉宝符",tier:"bao",grade:"极品",type:"辅助",element:"无属",atk:0,dur:9,price:[700000,1050000],unit:"xia",note:"宝玉为基，刻九道宝纹圆满。可反复使用五千次。"},
  {name:"宝骨宝杖",tier:"bao",grade:"极品",type:"辅助",element:"土",atk:0,dur:9,price:[800000,1150000],unit:"xia",note:"宝兽骨为杖，骨上九道天然宝纹圆满。可催灵田化福地。"},
  {name:"宝铁宝锄",tier:"bao",grade:"极品",type:"种植",element:"土",atk:0,dur:9,price:[850000,1250000],unit:"xia",note:"宝铁打造，锄头九道宝纹圆满。能催灵植升仙品。一日可翻千亩。"},

  /* ---------- 道器 ---------- */
  {name:"道铁道剑",tier:"dao",grade:"下品",type:"攻伐",element:"金",atk:13,dur:12,price:[80,120],unit:"shang",note:"道铁打造，剑身三道道纹。可斩十三阶灵兽，可发一道道芒。"},
  {name:"道木道杖",tier:"dao",grade:"下品",type:"辅助",element:"木",atk:0,dur:12,price:[75,110],unit:"shang",note:"道木整枝以灵泉养三千年。可催灵植结道纹。"},
  {name:"道玉道符",tier:"dao",grade:"下品",type:"辅助",element:"无属",atk:0,dur:12,price:[70,105],unit:"shang",note:"道玉为基，刻三道道纹。可反复使用一万次。"},
  {name:"道骨道杖",tier:"dao",grade:"下品",type:"辅助",element:"土",atk:0,dur:12,price:[80,115],unit:"shang",note:"道兽骨为杖，骨上三道天然道纹。可催灵田结道纹。"},
  {name:"道铁道锄",tier:"dao",grade:"下品",type:"种植",element:"土",atk:0,dur:12,price:[85,125],unit:"shang",note:"道铁打造，锄头三道道纹。能催灵植结道纹。一日可翻三千亩。"},
  {name:"道铁道剑",tier:"dao",grade:"中品",type:"攻伐",element:"金",atk:14,dur:12,price:[400,600],unit:"shang",note:"道铁精炼三次，剑身六道道纹。可斩十四阶灵兽，可发三道道芒。"},
  {name:"道木道杖",tier:"dao",grade:"中品",type:"辅助",element:"木",atk:0,dur:12,price:[380,560],unit:"shang",note:"道木整枝以灵泉养六千年。可催灵植化神植。"},
  {name:"道玉道符",tier:"dao",grade:"中品",type:"辅助",element:"无属",atk:0,dur:12,price:[350,520],unit:"shang",note:"道玉为基，刻六道道纹。可反复使用五万次。"},
  {name:"道骨道杖",tier:"dao",grade:"中品",type:"辅助",element:"土",atk:0,dur:12,price:[400,580],unit:"shang",note:"道兽骨为杖，骨上六道天然道纹。可催灵田化神田。"},
  {name:"道铁道锄",tier:"dao",grade:"中品",type:"种植",element:"土",atk:0,dur:12,price:[420,620],unit:"shang",note:"道铁打造，锄头六道道纹。能催灵植化神植。一日可翻六千亩。"},
  {name:"道铁道剑",tier:"dao",grade:"上品",type:"攻伐",element:"金",atk:15,dur:12,price:[1600,2400],unit:"shang",note:"道铁精炼六次，剑身九道道纹。可斩十五阶灵兽，可发五道道芒。"},
  {name:"道木道杖",tier:"dao",grade:"上品",type:"辅助",element:"木",atk:0,dur:12,price:[1500,2200],unit:"shang",note:"道木整枝以灵泉养九千年。可催灵植开天。"},
  {name:"道玉道符",tier:"dao",grade:"上品",type:"辅助",element:"无属",atk:0,dur:12,price:[1400,2100],unit:"shang",note:"道玉为基，刻九道道纹。可反复使用十万次。"},
  {name:"道骨道杖",tier:"dao",grade:"上品",type:"辅助",element:"土",atk:0,dur:12,price:[1600,2300],unit:"shang",note:"道兽骨为杖，骨上九道天然道纹。可催灵田开天。"},
  {name:"道铁道锄",tier:"dao",grade:"上品",type:"种植",element:"土",atk:0,dur:12,price:[1700,2500],unit:"shang",note:"道铁打造，锄头九道道纹。能催灵植开天。一日可翻万亩。"},
  {name:"道铁道剑",tier:"dao",grade:"极品",type:"攻伐",element:"金",atk:16,dur:12,price:[800,1200],unit:"shang",note:"道铁精炼九次，剑身十二道道纹圆满。可斩十六阶灵兽，可发九道道芒。"},
  {name:"道木道杖",tier:"dao",grade:"极品",type:"辅助",element:"木",atk:0,dur:12,price:[750,1100],unit:"shang",note:"道木整枝以灵泉养一万年。可催灵植改界。"},
  {name:"道玉道符",tier:"dao",grade:"极品",type:"辅助",element:"无属",atk:0,dur:12,price:[700,1050],unit:"shang",note:"道玉为基，刻十二道道纹圆满。可反复使用五十万次。"},
  {name:"道骨道杖",tier:"dao",grade:"极品",type:"辅助",element:"土",atk:0,dur:12,price:[800,1150],unit:"shang",note:"道兽骨为杖，骨上十二道天然道纹圆满。可催灵田改界。"},
  {name:"道铁道锄",tier:"dao",grade:"极品",type:"种植",element:"土",atk:0,dur:12,price:[850,1250],unit:"shang",note:"道铁打造，锄头十二道道纹圆满。能催灵植改界。一日可翻三万亩。"},

  /* ---------- 仙器 ---------- */
  {name:"仙铁仙剑",tier:"xian",grade:"下品",type:"攻伐",element:"金",atk:17,dur:15,price:[800,1200],unit:"shang",note:"仙铁打造，剑身三道仙纹。可斩十七阶灵兽，可发一道仙芒。"},
  {name:"仙木仙杖",tier:"xian",grade:"下品",type:"辅助",element:"木",atk:0,dur:15,price:[750,1100],unit:"shang",note:"仙木整枝以仙泉养三万年。可催灵植镇界。"},
  {name:"仙玉仙符",tier:"xian",grade:"下品",type:"辅助",element:"无属",atk:0,dur:15,price:[700,1050],unit:"shang",note:"仙玉为基，刻三道仙纹。可反复使用百万次。"},
  {name:"仙骨仙杖",tier:"xian",grade:"下品",type:"辅助",element:"土",atk:0,dur:15,price:[800,1150],unit:"shang",note:"仙兽骨为杖，骨上三道天然仙纹。可催灵田镇界。"},
  {name:"仙铁仙锄",tier:"xian",grade:"下品",type:"种植",element:"土",atk:0,dur:15,price:[850,1250],unit:"shang",note:"仙铁打造，锄头三道仙纹。能催灵植镇界。一日可翻十万亩。"},
  {name:"仙铁仙剑",tier:"xian",grade:"中品",type:"攻伐",element:"金",atk:18,dur:15,price:[4000,6000],unit:"shang",note:"仙铁精炼三次，剑身六道仙纹。可斩十八阶灵兽，可发三道仙芒。"},
  {name:"仙木仙杖",tier:"xian",grade:"中品",type:"辅助",element:"木",atk:0,dur:15,price:[3800,5600],unit:"shang",note:"仙木整枝以仙泉养六万年。可催灵植生界。"},
  {name:"仙玉仙符",tier:"xian",grade:"中品",type:"辅助",element:"无属",atk:0,dur:15,price:[3500,5200],unit:"shang",note:"仙玉为基，刻六道仙纹。可反复使用五百万次。"},
  {name:"仙骨仙杖",tier:"xian",grade:"中品",type:"辅助",element:"土",atk:0,dur:15,price:[4000,5800],unit:"shang",note:"仙兽骨为杖，骨上六道天然仙纹。可催灵田生界。"},
  {name:"仙铁仙锄",tier:"xian",grade:"中品",type:"种植",element:"土",atk:0,dur:15,price:[4200,6200],unit:"shang",note:"仙铁打造，锄头六道仙纹。能催灵植生界。一日可翻五十万亩。"},
  {name:"仙铁仙剑",tier:"xian",grade:"上品",type:"攻伐",element:"金",atk:19,dur:15,price:[16000,24000],unit:"shang",note:"仙铁精炼六次，剑身九道仙纹。可斩十九阶灵兽，可发五道仙芒。"},
  {name:"仙木仙杖",tier:"xian",grade:"上品",type:"辅助",element:"木",atk:0,dur:15,price:[15000,22000],unit:"shang",note:"仙木整枝以仙泉养九万年。可催灵植灭界。"},
  {name:"仙玉仙符",tier:"xian",grade:"上品",type:"辅助",element:"无属",atk:0,dur:15,price:[14000,21000],unit:"shang",note:"仙玉为基，刻九道仙纹。可反复使用千万次。"},
  {name:"仙骨仙杖",tier:"xian",grade:"上品",type:"辅助",element:"土",atk:0,dur:15,price:[16000,23000],unit:"shang",note:"仙兽骨为杖，骨上九道天然仙纹。可催灵田灭界。"},
  {name:"仙铁仙锄",tier:"xian",grade:"上品",type:"种植",element:"土",atk:0,dur:15,price:[17000,25000],unit:"shang",note:"仙铁打造，锄头九道仙纹。能催灵植灭界。一日可翻百万亩。"},
  {name:"仙铁仙剑",tier:"xian",grade:"极品",type:"攻伐",element:"金",atk:20,dur:15,price:[80000,120000],unit:"shang",note:"仙铁精炼九次，剑身十五道仙纹圆满。可斩二十阶灵兽，可发九道仙芒。"},
  {name:"仙木仙杖",tier:"xian",grade:"极品",type:"辅助",element:"木",atk:0,dur:15,price:[75000,110000],unit:"shang",note:"仙木整枝以仙泉养十万年。可催灵植创界。"},
  {name:"仙玉仙符",tier:"xian",grade:"极品",type:"辅助",element:"无属",atk:0,dur:15,price:[70000,105000],unit:"shang",note:"仙玉为基，刻十五道仙纹圆满。可反复使用亿次。"},
  {name:"仙骨仙杖",tier:"xian",grade:"极品",type:"辅助",element:"土",atk:0,dur:15,price:[80000,115000],unit:"shang",note:"仙兽骨为杖，骨上十五道天然仙纹圆满。可催灵田创界。"},
  {name:"仙铁仙锄",tier:"xian",grade:"极品",type:"种植",element:"土",atk:0,dur:15,price:[85000,125000],unit:"shang",note:"仙铁打造，锄头十五道仙纹圆满。能催灵植创界。一日可翻亿亩。"}
];

/* 储物灵器 */
const STORAGE_ITEMS=[
  {name:"下品储物袋",cap:"1立方丈",price:[20,35],unit:"xia"},
  {name:"中品储物袋",cap:"3立方丈",price:[80,120],unit:"xia"},
  {name:"上品储物袋",cap:"10立方丈",price:[400,600],unit:"xia"},
  {name:"极品储物袋",cap:"30立方丈",price:[1600,2400],unit:"xia"},
  {name:"下品储物戒",cap:"50立方丈",price:[8000,12000],unit:"xia"},
  {name:"中品储物戒",cap:"100立方丈",price:[24000,36000],unit:"xia"},
  {name:"上品储物戒",cap:"300立方丈",price:[64000,96000],unit:"xia"},
  {name:"极品储物戒",cap:"1000立方丈",price:[80000,120000],unit:"xia"},
  {name:"下品储物镯",cap:"3000立方丈",price:[80,120],unit:"shang"},
  {name:"中品储物镯",cap:"10000立方丈",price:[400,600],unit:"shang"},
  {name:"上品储物镯",cap:"30000立方丈",price:[1600,2400],unit:"shang"},
  {name:"极品储物镯",cap:"100000立方丈",price:[800,1200],unit:"shang"},
  {name:"下品储物匣",cap:"30万立方丈",price:[800,1200],unit:"shang"},
  {name:"中品储物匣",cap:"100万立方丈",price:[4000,6000],unit:"shang"},
  {name:"上品储物匣",cap:"300万立方丈",price:[16000,24000],unit:"shang"},
  {name:"极品储物匣",cap:"1000万立方丈",price:[80000,120000],unit:"shang"},
  {name:"下品储物洞天",cap:"3000万立方丈",price:[8000,12000],unit:"shang"},
  {name:"中品储物洞天",cap:"1亿立方丈",price:[40000,60000],unit:"shang"},
  {name:"上品储物洞天",cap:"3亿立方丈",price:[160000,240000],unit:"shang"},
  {name:"极品储物洞天",cap:"10亿立方丈",price:[800000,1200000],unit:"shang"}
];

/* 属性加价 */
const ELEMENT_PREMIUM={
  "金":0,"木":0,"水":0,"火":0,"土":0,
  "冰":[10,20],"风":[10,20],
  "雷":[20,50],"毒":[20,50],"空间":[20,50]
};

/* 认主加价 */
const BIND_PREMIUM={
  "滴血认主":0,
  "神识烙印":[5,10],
  "契约认主":[10,20],
  "人主契":[30,80]
};
