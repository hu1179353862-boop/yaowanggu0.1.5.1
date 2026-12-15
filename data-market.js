/* 市场数据 · 坊市、药坊、铁匠坊、藏宝阁、黑市、青楼 */

/* 药坊 · 基础药材与药苗 */
const SHOP_HERB={
  name:"药坊",
  desc:"木柜台，柜后一排药屉，抽屉上贴着旧纸签。",
  goods:[
    {name:"凡药种（一包10粒）",price:[12,20],unit:"wen",cat:"种子"},
    {name:"凡苗（一株壮苗）",price:[3,16],unit:"wen",cat:"药苗"},
    {name:"凡植干料（一斤）",price:[35,65],unit:"wen",cat:"药材"},
    {name:"凡植鲜料（一斤）",price:[20,40],unit:"wen",cat:"药材"},
    {name:"灵露草（一品，鲜叶一斤）",price:[180,320],unit:"wen",cat:"药材"},
    {name:"灵露草（一品，干叶一斤）",price:[300,520],unit:"wen",cat:"药材"},
    {name:"十年灵参（一品，整株）",price:[1,3],unit:"xia",cat:"药材"},
    {name:"一品灵露草苗（一株壮苗）",price:[4,8],unit:"xia",cat:"药苗"},
    {name:"一品十年灵参苗（一株壮苗）",price:[8,16],unit:"xia",cat:"药苗"},
    {name:"二品百年赤芝苗（一株壮苗）",price:[20,40],unit:"xia",cat:"药苗"},
    {name:"二品百年灵参苗（一株壮苗）",price:[24,48],unit:"xia",cat:"药苗"},
    {name:"三品赤焰花苗（一株壮苗）",price:[80,160],unit:"xia",cat:"药苗"},
    {name:"三品玄冰莲苗（一株壮苗）",price:[80,160],unit:"xia",cat:"药苗"},
    {name:"基础灵土（一袋10斤）",price:[1,2],unit:"xia",cat:"材料"},
    {name:"护苗灵膜（一丈）",price:[300,500],unit:"wen",cat:"材料"},
    {name:"聚温符（一张）",price:[160,260],unit:"wen",cat:"符纸"},
    {name:"聚灵符（一张）",price:[2,5],unit:"xia",cat:"符纸"},
    {name:"护火符（一张）",price:[3,8],unit:"xia",cat:"符纸"},
    {name:"空白符纸（10张）",price:[2,4],unit:"gong",cat:"符纸"}
  ]
};

/* 铁匠坊 · 基础灵器与工具 */
const SHOP_SMITH={
  name:"铁匠坊",
  desc:"炉火没熄，铁砧上搁着半截没打完的剑坯。",
  goods:[
    {name:"粗铁剑",price:[80,120],unit:"xia",cat:"法器"},
    {name:"桃木剑",price:[60,100],unit:"xia",cat:"法器"},
    {name:"铜铃",price:[70,110],unit:"xia",cat:"法器"},
    {name:"罗盘",price:[90,130],unit:"xia",cat:"法器"},
    {name:"粗铁锄",price:[90,140],unit:"wen",cat:"工具"},
    {name:"矿镐",price:[140,220],unit:"wen",cat:"工具"},
    {name:"灵铁剑",price:[400,600],unit:"xia",cat:"法器"},
    {name:"灵木杖",price:[380,560],unit:"xia",cat:"法器"},
    {name:"灵纹符",price:[350,520],unit:"xia",cat:"法器"},
    {name:"灵纹铃",price:[400,580],unit:"xia",cat:"法器"},
    {name:"灵纹罗盘",price:[450,650],unit:"xia",cat:"法器"},
    {name:"灵纹锄",price:[420,620],unit:"xia",cat:"工具"},
    {name:"灵铁长剑",price:[1600,2400],unit:"xia",cat:"法器"},
    {name:"灵木法杖",price:[1500,2200],unit:"xia",cat:"法器"},
    {name:"灵纹宝符",price:[1400,2100],unit:"xia",cat:"法器"},
    {name:"灵纹宝铃",price:[1600,2300],unit:"xia",cat:"法器"},
    {name:"灵纹宝罗盘",price:[1800,2600],unit:"xia",cat:"法器"},
    {name:"灵纹宝锄",price:[1700,2500],unit:"xia",cat:"工具"},
    {name:"旧凡炉（一座）",price:[5,12],unit:"xia",cat:"丹炉"},
    {name:"新凡炉（一座）",price:[15,30],unit:"xia",cat:"丹炉"},
    {name:"灵炉（一座）",price:[80,180],unit:"xia",cat:"丹炉"},
    {name:"凡火种（一缕）",price:[10,30],unit:"wen",cat:"火种"},
    {name:"灵火种（一缕）",price:[1,3],unit:"xia",cat:"火种"},
    {name:"粗麻袋（一条）",price:[8,12],unit:"wen",cat:"容器"},
    {name:"藤筐（一只）",price:[18,30],unit:"wen",cat:"容器"},
    {name:"封口陶瓮（一只）",price:[35,60],unit:"wen",cat:"容器"},
    {name:"储蜜瓷盏（一只）",price:[15,25],unit:"wen",cat:"容器"},
    {name:"玉匣（一只）",price:[1,3],unit:"xia",cat:"容器"},
    {name:"玉瓶（一只）",price:[80,160],unit:"wen",cat:"容器"}
  ]
};

/* 藏宝阁 · 高级药材与物品，不卖顶级 */
const SHOP_TREASURE={
  name:"藏宝阁",
  desc:"三层木楼，柜台后挂着帘子，帘后是锁着的柜。",
  goods:[
    {name:"四品地心藤（藤髓一钱玉封）",price:[30,60],unit:"xia",cat:"药材"},
    {name:"四品石髓参（整株）",price:[40,90],unit:"xia",cat:"药材"},
    {name:"四品四百年灵参（整株）",price:[120,350],unit:"xia",cat:"药材"},
    {name:"四品四百年赤芝（整株）",price:[100,280],unit:"xia",cat:"药材"},
    {name:"五品天雷竹（一节）",price:[150,300],unit:"xia",cat:"药材"},
    {name:"五品九节灵草（整株）",price:[200,400],unit:"xia",cat:"药材"},
    {name:"五品五百年灵参（整株）",price:[300,800],unit:"xia",cat:"药材"},
    {name:"五品五百年赤芝（整株）",price:[250,650],unit:"xia",cat:"药材"},
    {name:"六品宝光参（整株）",price:[1,3],unit:"shang",cat:"药材"},
    {name:"六品火髓莲（莲髓一钱玉封）",price:[1,2],unit:"shang",cat:"药材"},
    {name:"六品六百年灵参（整株）",price:[1,3],unit:"shang",cat:"药材"},
    {name:"七品道纹茶树（嫩叶九片）",price:[1,2],unit:"shang",cat:"药材"},
    {name:"七品阴阳藤（中段一钱）",price:[1,2],unit:"shang",cat:"药材"},
    {name:"七品千年灵参（整株）",price:[3,8],unit:"shang",cat:"药材"},
    {name:"下品灵器（一件）",price:[8000,12000],unit:"xia",cat:"灵器"},
    {name:"中品灵器（一件）",price:[40000,60000],unit:"xia",cat:"灵器"},
    {name:"上品灵器（一件）",price:[160000,240000],unit:"xia",cat:"灵器"},
    {name:"下品宝器（一件）",price:[80000,120000],unit:"xia",cat:"灵器"},
    {name:"中品宝器（一件）",price:[240000,360000],unit:"xia",cat:"灵器"},
    {name:"下品储物袋",price:[20,35],unit:"xia",cat:"储物"},
    {name:"中品储物袋",price:[80,120],unit:"xia",cat:"储物"},
    {name:"上品储物袋",price:[400,600],unit:"xia",cat:"储物"},
    {name:"下品储物戒",price:[8000,12000],unit:"xia",cat:"储物"},
    {name:"中品聚灵阵（一套）",price:[45,80],unit:"xia",cat:"阵法"},
    {name:"上品聚灵阵（一套）",price:[1,3],unit:"shang",cat:"阵法"},
    {name:"锁阳玉（一枚）",price:[10,25],unit:"xia",cat:"器物"},
    {name:"灵气回流阵（一套）",price:[20,45],unit:"xia",cat:"阵法"},
    {name:"封灵盒（一只）",price:[3,8],unit:"xia",cat:"容器"}
  ]
};

/* 黑市 · 随机刷新，比市价低两成，只卖顶级 */
const SHOP_BLACK={
  name:"黑市",
  desc:"巷子尽头，没挂招牌。门开一条缝，里面的人不说话，只伸手。",
  discount:0.8,
  goods:[
    {name:"八品圣血芝（整株）",price:[5,12],unit:"shang",cat:"顶级药材"},
    {name:"八品涅槃花（一朵）",price:[8,20],unit:"shang",cat:"顶级药材"},
    {name:"八品三千年灵参（整株）",price:[10,25],unit:"shang",cat:"顶级药材"},
    {name:"八品三千年赤芝（整株）",price:[8,20],unit:"shang",cat:"顶级药材"},
    {name:"九品仙灵九叶草（一叶）",price:[1,3],unit:"ji",cat:"顶级药材"},
    {name:"九品太初莲（一枚莲子）",price:[2,5],unit:"ji",cat:"顶级药材"},
    {name:"仙品混沌神藤（一段）",price:[1,5],unit:"ling",cat:"神植"},
    {name:"仙品鸿蒙道树（一叶）",price:[1,3],unit:"ling",cat:"神植"},
    {name:"极品灵器（一件）",price:[80000,120000],unit:"xia",cat:"顶级灵器"},
    {name:"极品宝器（一件）",price:[800000,1200000],unit:"xia",cat:"顶级灵器"},
    {name:"下品道器（一件）",price:[80,120],unit:"shang",cat:"顶级灵器"},
    {name:"中品道器（一件）",price:[400,600],unit:"shang",cat:"顶级灵器"},
    {name:"下品仙器（一件）",price:[800,1200],unit:"shang",cat:"顶级灵器"},
    {name:"珍火种（一缕）",price:[20,50],unit:"xia",cat:"火种"},
    {name:"仙火种（一缕）",price:[1,3],unit:"shang",cat:"火种"},
    {name:"神火种（一缕）",price:[10,30],unit:"shang",cat:"火种"},
    {name:"极品储物袋",price:[1600,2400],unit:"xia",cat:"储物"},
    {name:"极品储物戒",price:[80000,120000],unit:"xia",cat:"储物"}
  ]
};

/* 青楼 · 临时卖身者登记 */
const BROTHEL={
  name:"青楼",
  desc:"楼前挂着红灯笼，门内是软帘，帘后有人弹琴。",
  ranks:[
    {name:"末等",min:100,max:200,cut:0.4},
    {name:"下等",min:200,max:400,cut:0.4},
    {name:"中下",min:400,max:800,cut:0.4},
    {name:"中等",min:800,max:1600,cut:0.35},
    {name:"中上",min:1600,max:3200,cut:0.35},
    {name:"上等",min:3200,max:6400,cut:0.3},
    {name:"上上",min:6400,max:12800,cut:0.3},
    {name:"极品",min:12800,max:25600,cut:0.3},
    {name:"绝品",min:25600,max:51200,cut:0.25}
  ],
  upgradeNeed:[3000,15000,70000,320000,1400000,6000000,25000000,100000000],
  quota:{末等:99,下等:99,中下:20,中等:12,中上:8,上等:5,上上:3,极品:1,绝品:1},
  services:["陪酒","侍寝","随行","代人赴约","试药","护行","赴宴","引路"],
  jadeFee:200,
  loseFee:500,
  penaltyRate:0.3,
  declineLimit:5,
  missLimit:3
};
