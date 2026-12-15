/* 情趣器物图鉴 · 合欢阁
   物价单位：wen 文 / xia 下品 / zhong 中品 / shang 上品
   文案占位符：{名} 在 showPage 时替换为主控姓名
   注意：TOY_EFFECTS 与 useToy / toySettlePanel 等结算函数
        统一放在 data-toys-effect.js，本文件只放商品与议价数据。
*/

const SHOP_TOYS = {
  name:"合欢阁",
  desc:"坊市西头一间两层小楼，门帘是暗红的，帘后没有招牌，只有一盏长明灯。柜台上摆着玉匣，匣盖半开，里面垫着软缎。",
  goods:[

    /* ---------- 入体类 ---------- */
    {name:"暖玉势",cat:"入体",price:[300,300],unit:"xia",
     form:"长七寸至一尺二寸，分三档，粗如儿臂，通体打磨圆润，末端收细成环，可系绳",
     mat:"温玉，内嵌一缕火属性灵丝",
     use:"以灵力温养片刻，玉自体生暖，温度随灌注灵力高低而变，最高可烫手。入体后暖意不散，可维持两个时辰",
     ban:"火灵根过盛者慎用，久用易燥"},

    {name:"寒髓柱",cat:"入体",price:[12,12],unit:"zhong",
     form:"长八寸，通体半透，内里可见一线银白髓丝游走",
     mat:"千年寒髓，外裹凝水膜",
     use:"入体后自散寒气，使内壁收紧，触之如冰。与暖玉势交替使用，冷热相激",
     ban:"体虚、有孕者禁用"},

    {name:"双头如意",cat:"入体",price:[30,30],unit:"zhong",
     form:"两端同粗，中间收细，长一尺四寸，可折成两段，折处有灵扣",
     mat:"沉水木，浸过三次百花蜜",
     use:"一端入体，一端可自持或由他人持。折开后可两人各持一端",
     ban:"折处灵扣若松脱，须及时修补，否则断在体内"},

    {name:"九节连环",cat:"入体",price:[45,45],unit:"zhong",
     form:"九枚鸽卵大的珠子以灵丝串成，每珠可单独取下，串起时长二尺余",
     mat:"蚌珠，内封微量水灵气",
     use:"逐珠推入，可自行控制深浅与数目。珠内水灵气遇体温即渗，久留则内壁湿润",
     ban:"灵丝若断，珠子难取，须以灵力吸出"},

    {name:"蛇形探",cat:"入体",price:[1,1],unit:"shang",
     form:"长一尺，前端作蛇首，蛇身分三十六节，可随内壁弯折转向",
     mat:"青蛇蜕，以灵胶层层粘合",
     use:"入体后蛇首可自行寻路，遇阻则转向，深处亦可探到。持者可灌灵力令其缓行或急行",
     ban:"蛇蜕忌火，近火即脆"},

    {name:"玉茎套",cat:"入体",price:[8,8],unit:"zhong",
     form:"分大中小三号，套身有细密纹路，末端留孔",
     mat:"软玉，掺入少量妖兽筋胶，故有韧性能张",
     use:"套于阳物之上，纹路可增摩擦。内壁可涂膏脂",
     ban:"纹路过深者初次使用易破皮，须先润透"},

    /* ---------- 束缚类 ---------- */
    {name:"缚灵索",cat:"束缚",price:[20,20],unit:"zhong",
     form:"长三丈，细如小指，通体银灰",
     mat:"缚灵蛛丝，掺银线",
     use:"缠上之后，被缚者灵力运转迟滞三成，越挣越紧，松则自解。可缚手足，亦可缚全身",
     ban:"不可久缚逾三个时辰，否则经脉滞涩"},

    {name:"软红绦",cat:"束缚",price:[800,800],unit:"xia",
     form:"宽两指，长一丈二尺，色作绯红，柔若无骨",
     mat:"蚕丝混入合欢花汁浸晒九次",
     use:"缚手足而不伤皮肉，越挣越松，故只宜轻缚，不宜强锁。缚时若有肌肤相贴，绦上花汁微渗，使人身软",
     ban:"花汁入眼则刺痛，须避"},

    {name:"锁灵环",cat:"束缚",price:[60,60],unit:"zhong",
     form:"一对，内径可调，环身刻细密符纹",
     mat:"玄铁，内嵌锁灵符",
     use:"扣于腕或踝，扣上即锁，非持环者以灵力解不开。锁后灵力不得外放，法术难施",
     ban:"锁逾一日，解后需静养半日方能恢复灵力运转"},

    {name:"悬梁架",cat:"束缚",price:[35,35],unit:"zhong",
     form:"木架一副，高七尺，横梁上悬两副皮扣，另有活轮可调高低",
     mat:"铁木，扣为牛皮",
     use:"缚腕悬起，足尖可及地或不及地，由活轮调。悬起后全身重量落于双腕，身不能自主",
     ban:"悬逾半个时辰，腕上须垫软物，否则勒痕难消"},

    {name:"分膝木",cat:"束缚",price:[200,200],unit:"xia",
     form:"一尺长的木杆，两端各有一副软扣",
     mat:"白蜡木，扣为软革",
     use:"扣于两膝内侧，撑开双膝，使人合不拢腿",
     ban:"木杆过长者久用伤筋"},

    /* ---------- 震动类 ---------- */
    {name:"鸣蝉子",cat:"震动",price:[18,18],unit:"zhong",
     form:"鸽卵大小，椭圆，表面有蝉翼状薄片",
     mat:"鸣石，内封一缕风灵气",
     use:"入体后以灵力一激，薄片振动作声，声细如蝉鸣，振动力由弱至强分五档。可留于体内自行振动，一个时辰后灵气自竭",
     ban:"振至第五档久用，内壁易麻"},

    {name:"蜂尾锥",cat:"震动",price:[25,25],unit:"zhong",
     form:"长六寸，前端尖细，尾端有旋钮",
     mat:"蜂王尾针，外裹软胶",
     use:"入体后旋动尾端，锥身高频轻颤，如蜂尾点刺。旋钮转得越深，颤得越急",
     ban:"尖端若胶层磨损，须停用"},

    {name:"雷纹珠",cat:"震动",price:[3,3],unit:"shang",
     form:"三枚一套，大小如龙眼",
     mat:"雷击木心，刻雷纹",
     use:"三枚同入，以灵力引动，三珠互相感应，一珠动则三珠齐动，颤法无规律，忽轻忽重",
     ban:"雷灵气躁，体弱者用后心悸"},

    /* ---------- 灵纹类 ---------- */
    {name:"合欢符",cat:"灵纹",price:[500,500],unit:"xia",
     form:"黄符一张，朱砂画纹，贴于小腹或后腰",
     mat:"符纸，朱砂，掺合欢花汁",
     use:"贴上后符纹微热，触觉放大，轻碰亦如重抚。符力维持一个时辰，符纸自燃尽",
     ban:"符燃时须避火，勿贴于伤处"},

    {name:"缠丝纹（请人画）",cat:"灵纹",price:[5,5],unit:"zhong",
     form:"非实物，以灵力在皮肤上画纹，可维持半日",
     mat:"灵墨",
     use:"以指蘸灵墨，在腰侧、腿根画缠丝纹，纹成后该处触觉敏于常处三倍。画纹者须通灵纹之术",
     ban:"画错则纹乱，须以灵墨洗去重画"},

    {name:"镜心铃",cat:"灵纹",price:[15,15],unit:"zhong",
     form:"一对银铃，铃身刻镜纹，系于足踝或腕上",
     mat:"银，内封一缕音灵气",
     use:"动作稍大即响，响则音灵气散出，闻者心神微荡，动作更乱，铃更响",
     ban:"铃音扰神，同室多人时慎用"},

    /* ---------- 妖兽类 ---------- */
    {name:"鹿茸胶柱",cat:"妖兽",price:[50,50],unit:"zhong",
     form:"长九寸，粗如腕，表面有细密绒毛，遇湿则立",
     mat:"百年鹿妖茸角，以灵胶凝成",
     use:"入体后遇湿，绒毛根根立起，如无数细刷。绒毛可随内壁收缩而伏倒，再立起",
     ban:"绒毛若脱落留于体内，须以灵力引出"},

    {name:"蛇信双股",cat:"妖兽",price:[2,2],unit:"shang",
     form:"前端分叉成两股，各长四寸，可各自弯折",
     mat:"蛇妖舌骨，外裹软膜",
     use:"入体后两股可分别探向两侧，一进一退，各行其道",
     ban:"分叉处易裂，须轻用"},

    {name:"蛛丝囊",cat:"妖兽",price:[40,40],unit:"zhong",
     form:"囊状，囊口可收放，囊身有细孔",
     mat:"缚灵蛛囊，内封蛛丝",
     use:"入体后囊口张开，囊内蛛丝缓缓吐出，缠于内壁，越缠越密，触之如网。收时以灵力一引，蛛丝自回囊中",
     ban:"蛛丝留于体内逾一日则干结难取"},

    {name:"蛟筋索",cat:"妖兽",price:[5,5],unit:"shang",
     form:"长两丈，粗如拇指，通体有鳞纹",
     mat:"蛟筋，柔韧异常，刀割不断",
     use:"缚人时越挣越紧，鳞纹刮于皮肉，痛痒交加。可缚可抽，抽之留红痕",
     ban:"鳞纹粗者易破皮，须垫软物"},

    /* ---------- 丹药膏脂类 ---------- */
    {name:"润玉膏",cat:"膏脂",price:[150,150],unit:"xia",
     form:"小瓷盒，膏体乳白，气微香",
     mat:"玉髓粉、蜂蜡、百花蜜",
     use:"涂于入口，可润可滑，使粗物易入。涂后半个时辰内不干",
     ban:"不可与寒髓柱同用，滑极难持"},

    {name:"暖情脂",cat:"膏脂",price:[6,6],unit:"zhong",
     form:"小银盒，脂体淡红，触之即化",
     mat:"合欢花脂、鹿血、灵酒",
     use:"涂于肌肤，所涂之处渐热，血行加快，触觉转敏。涂于腰侧、腿根最效",
     ban:"涂后勿近火，勿入口"},

    {name:"锁阳丹",cat:"膏脂",price:[10,10],unit:"zhong",
     form:"黄豆大的丹丸，色作赤金",
     mat:"锁阳草、淫羊藿、妖兽肾精",
     use:"服一枚，阳物坚挺两个时辰不衰，且不易泄。连服伤本",
     ban:"一日不可逾两枚"},

    {name:"止泄散",cat:"膏脂",price:[80,80],unit:"xia",
     form:"白粉一小包",
     mat:"五倍子、寒水石",
     use:"以水调涂，可缓泄意，延长时间。与锁阳丹相反，一刚一柔",
     ban:"久用则钝"},

    {name:"香肌丸",cat:"膏脂",price:[20,20],unit:"zhong",
     form:"小丸，色作浅粉，气极香",
     mat:"麝香、合欢花、灵蜜",
     use:"服一枚，周身肌肤透香，汗亦带香，三日不散。香气撩人，近者易乱",
     ban:"香气过浓，易招妖兽"}
  ],
  notes:[
    "凡器物入体者，用前须以润玉膏润透，用后须以温水洗净，灵材者另以灵力温养一遍，可延其寿。",
    "凡束缚类，缚时须留一活扣，以备急解。",
    "凡震动类，灵气竭后须静置一日方可再灌，否则易裂。",
    "凡妖兽材料所制者，忌火、忌盐、忌久置不洗。",
    "本阁物价为中品灵石，市面浮动不过三成。凡标「议」者，视材料稀罕与做工而定，不列定数。"
  ]
};

/* ========== 合欢阁议价 ========== */

function toysFavorTier(){
  const f=(S.toys&&S.toys.favor)||0;
  if(f>=80)return {key:"vip",name:"贵客",discount:0.8,credit:100,inner:true};
  if(f>=50)return {key:"regular",name:"常客",discount:0.85,credit:50,inner:true};
  if(f>=20)return {key:"familiar",name:"熟客",discount:0.9,credit:20,inner:false};
  return {key:"new",name:"生客",discount:1.0,credit:0,inner:false};
}

function toysPrice(g){
  const tier=toysFavorTier();
  return Math.max(1,Math.round(g.price[0]*tier.discount));
}

function toysBargain(g){
  const tier=toysFavorTier();
  const roll=rollD20();
  const need=tier.key==="vip"?8:tier.key==="regular"?10:tier.key==="familiar"?12:15;
  const pass=roll>=need;
  if(pass){
    const cut=Math.max(1,Math.round(g.price[0]*0.1));
    S.toys.favor=Math.max(0,(S.toys.favor||0)-3);
    return {pass:true,cut:cut,roll:roll,need:need,
      text:"掌柜看了{名}一眼，把匣盖往下压了压，报了个低些的价。"};
  }
  S.toys.favor=Math.max(0,(S.toys.favor||0)-1);
  return {pass:false,cut:0,roll:roll,need:need,
    text:"掌柜把匣盖合上了，说这个价，不还。"};
}

function toysCreditLimit(){return toysFavorTier().credit;}
function toysCreditUsed(){return (S.toys&&S.toys.credit)||0;}

function toysRepay(amount){
  if(!S.toys)return false;
  const used=S.toys.credit||0;
  if(used<=0)return false;
  const real=Math.min(used,amount);
  S.toys.credit=used-real;
  S.toys.favor=Math.min(100,(S.toys.favor||0)+8);
  return real;
}

const TOYS_INNER = [
  {name:"玉髓暖柱（上品）",desc:"暖玉势的上品版，玉髓整块雕成，内嵌三道火灵丝，暖意可维持四个时辰。",ask:"上品 3 起议"},
  {name:"九幽寒髓（上品）",desc:"寒髓柱的上品版，髓丝取自九幽寒潭，寒气可透三层肉壁。",ask:"上品 4 起议"},
  {name:"蛟龙双头（极品）",desc:"双头如意的极品版，蛟龙骨雕成，折处灵扣以蛟筋缠九道，断不了。",ask:"上品 12 起议"},
  {name:"百节蛇形（极品）",desc:"蛇形探的极品版，蛇身一百零八节，可探到子宫颈之后。",ask:"上品 15 起议"},
  {name:"雷纹九珠（极品）",desc:"雷纹珠的极品版，九珠同入，雷气可贯通整条通道。",ask:"上品 20 起议"},
  {name:"合欢真符（珍品）",desc:"合欢符的珍品版，符力维持三个时辰，触觉放大十倍。",ask:"中品 80 起议"}
];
