/* NPC 生成池 · 固定 NPC / 随机池 / 答话表 · 修复版 v2
   修复清单：
   1. getLocNPCs 里 expire 统一设置，rollStoreNPCs 不再重复设
   2. rollStoreNPCs 里 S.totalMin 兜底
   3. getLocNPCs 里 S.locNPCs 结构校验
*/

const NPC_FIXED = {
  hall: [
    {id:"N_HALL_01", name:"墨团", sex:"unknown", role:"黑猫",
     traits:["话少","知道得多"],
     ask:["洞府怎么用","灵田怎么种","长老是谁","宗门有几堂"],
     refuse:"它把尾巴一甩，跳上石桌。"}
  ],
  cave: [
    {id:"N_CAVE_01", name:"墨团", sex:"unknown", role:"黑猫",
     traits:["懒","爱睡"],
     ask:["石床怎么铺","夜里冷不冷"],
     refuse:"它翻了个身，把肚皮露出来。"}
  ],
  spring: [
    {id:"N_SPR_01", name:"守泉的老仆", sex:"male", role:"杂役",
     traits:["耳背","话慢"],
     ask:["泉水能不能泡","泉眼通哪里","灵露草怎么采"],
     refuse:"他蹲下去，继续拨水面的落叶。"}
  ],
  soil: [
    {id:"N_SOIL_01", name:"管田的老农", sex:"male", role:"杂役",
     traits:["手上有泥","话直"],
     ask:["北块为什么种不好","灵露草怎么养","供田要多少"],
     refuse:"他把锄头往地上一杵，没抬头。"}
  ],
  store: [
    {id:"N_STO_01", name:"管仓的执事", sex:"male", role:"执事",
     traits:["记账细","不赊"],
     ask:["丹药怎么存","火种在哪","丹炉能不能借"],
     refuse:"他把册子合上了。"}
  ],
  gate: [
    {id:"N_GATE_01", name:"守谷口的弟子", sex:"male", role:"守卫",
     traits:["年轻","警惕"],
     ask:["下山怎么走","山门在哪","夜里能不能出去"],
     refuse:"他往石缝那边挪了一步，挡住路。"}
  ],

  plaza: [
    {id:"N_PLZ_01", name:"扫碑的老杂役", sex:"male", role:"杂役",
     traits:["话多","爱讲古"],
     ask:["谷训是什么意思","十七堂怎么走","长老是谁","宗门有几堂"],
     refuse:"他继续扫，扫帚刮着青石。"}
  ],

  shuzheng: [
    {id:"N_SHZ_01", name:"月俸房的执事", sex:"male", role:"执事",
     traits:["公事公办","算得清"],
     ask:["月俸怎么领","杂役怎么派","膳堂在哪"],
     refuse:"他低头翻册子，没抬眼。"},
    {id:"N_SHZ_02", name:"膳堂的伙夫", sex:"male", role:"杂役",
     traits:["嗓门大","手快"],
     ask:["今天吃什么","能不能多打一勺"],
     refuse:"他把勺子在锅沿上磕了两下。"}
  ],
  gongxun: [
    {id:"N_GX_01", name:"任务司的执事", sex:"male", role:"执事",
     traits:["冷淡","只认木牌"],
     ask:["有什么委托","贡献点怎么算","兑换处在哪"],
     refuse:"他指了指墙上的木牌。"},
    {id:"N_GX_02", name:"交任务的散修", sex:"male", role:"修士",
     traits:["急","爱抱怨"],
     ask:["哪个委托好做","贡献点值不值"],
     refuse:"他往前挪了半步，插到别人前面去了。"}
  ],
  chuanggong: [
    {id:"N_CG_01", name:"讲经的老修士", sex:"male", role:"教习",
     traits:["慢","爱提问"],
     ask:["讲的是什么","月课怎么出题","功法怎么练"],
     refuse:"他闭上眼睛，继续讲。"},
    {id:"N_CG_02", name:"听讲的少年", sex:"male", role:"弟子",
     traits:["怯","记性好"],
     ask:["刚才那句什么意思","月课难不难"],
     refuse:"他把头埋得更低了。"}
  ],
  kaoke: [
    {id:"N_KK_01", name:"月课司的书吏", sex:"male", role:"书吏",
     traits:["认字不认人"],
     ask:["月课怎么交","补考什么时候","晋升要什么条件"],
     refuse:"他把笔搁下，看着你。"}
  ],
  jielv: [
    {id:"N_JL_01", name:"巡查司的执事", sex:"male", role:"执事",
     traits:["冷","眼睛毒"],
     ask:["门规有哪几条","夜禁是什么时候","私斗怎么罚"],
     refuse:"他看了你一眼，没说话。"}
  ],
  cangjing: [
    {id:"N_CJ_01", name:"借阅处的老修士", sex:"male", role:"管事",
     traits:["耳背","护书"],
     ask:["有什么书能借","拓印怎么算","保密等级怎么分"],
     refuse:"他把书往怀里收了收。"}
  ],
  dan: [
    {id:"N_DAN_01", name:"丹房的炼丹师", sex:"male", role:"炼丹师",
     traits:["手上有机油","话少"],
     ask:["火候怎么控","丹方阁有什么","鉴丹怎么算"],
     refuse:"他盯着炉子，没回头。"},
    {id:"N_DAN_02", name:"鉴丹室的老者", sex:"male", role:"鉴丹师",
     traits:["眼毒","不还价"],
     ask:["这丹纯不纯","丹药怎么兑换"],
     refuse:"他把丹推回来，摇了摇头。"}
  ],
  qi: [
    {id:"N_QI_01", name:"炼器房的匠人", sex:"male", role:"匠人",
     traits:["胳膊粗","话直"],
     ask:["灵器怎么修","灵纹怎么刻","材料在哪买"],
     refuse:"锤子没停。"}
  ],
  fu: [
    {id:"N_FU_01", name:"符房的画符人", sex:"female", role:"画符师",
     traits:["手稳","话轻"],
     ask:["符纸怎么用","护火符多少钱","符箓怎么鉴定"],
     refuse:"她把笔搁下，吹了吹纸上的墨。"}
  ],
  zhen: [
    {id:"N_ZH_01", name:"阵枢司的阵师", sex:"male", role:"阵师",
     traits:["算得快","不爱说话"],
     ask:["护山阵怎么布","阵材在哪领","阵眼在哪"],
     refuse:"他在盘上拨了一下铜针。"}
  ],
  lingzhi: [
    {id:"N_LZ_01", name:"灵田司的执事", sex:"female", role:"执事",
     traits:["细","记性好"],
     ask:["灵田怎么租","灵草怎么交","药圃在哪"],
     refuse:"她翻了一页册子。"}
  ],
  yushou: [
    {id:"N_YS_01", name:"兽栏的驯兽人", sex:"male", role:"驯兽师",
     traits:["身上有兽味","话粗"],
     ask:["灵兽怎么养","兽契怎么结","哪里能买幼崽"],
     refuse:"他往兽栏里扔了一块肉。"}
  ],
  yi: [
    {id:"N_YI_01", name:"诊室的老医修", sex:"male", role:"医修",
     traits:["慢","手稳"],
     ask:["诊金多少","药浴怎么泡","丹毒怎么解"],
     refuse:"他把三根手指搭在自己腕上，闭着眼。"}
  ],
  waishi: [
    {id:"N_WS_01", name:"商队司的管事", sex:"male", role:"管事",
     traits:["精明","算得细"],
     ask:["商队什么时候走","带货怎么抽成","外客住哪"],
     refuse:"他拨了拨算盘。"}
  ],
  qingbao: [
    {id:"N_QB_01", name:"情报阁的人", sex:"unknown", role:"情报贩",
     traits:["不露面","只认钱"],
     ask:["有什么消息","悬赏怎么接","谁在打听我"],
     refuse:"帘子后面没有声音。"}
  ],
  shanzhen: [
    {id:"N_SZ_01", name:"山门司的守卫", sex:"male", role:"守卫",
     traits:["板正","不徇私"],
     ask:["夜禁什么时候","出山门要什么","巡逻多久一趟"],
     refuse:"他把枪往地上一顿。"}
  ],
  lishi: [
    {id:"N_LS_01", name:"秘境司的执事", sex:"male", role:"执事",
     traits:["话少","看人准"],
     ask:["试炼场在哪","生死状怎么签","秘境什么时候开"],
     refuse:"他把告示按了按，纸角还是卷着。"}
  ],

  shanjie: [
    {id:"N_SJ_01", name:"扫阶的老杂役", sex:"male", role:"杂役",
     traits:["腰弯","话少"],
     ask:["石阶有多少级","山门在哪","长老院怎么走"],
     refuse:"他继续扫，扫帚一下一下刮着石面。"}
  ],
  shanjie2: [
    {id:"N_SJ2_01", name:"守阶的弟子", sex:"male", role:"守卫",
     traits:["板正","话短"],
     ask:["石阶有多少级","山门在哪"],
     refuse:"他往阶边一站，没有动。"}
  ],
  yanwu: [
    {id:"N_YW_01", name:"教拳的武师", sex:"male", role:"教习",
     traits:["嗓门大","手重"],
     ask:["怎么练体魄","比试有什么规矩","谁能进长老院"],
     refuse:"他往木桩上捶了一拳，桩子晃了晃。"}
  ],
  yaopu: [
    {id:"N_YP_01", name:"看圃的老妇", sex:"female", role:"杂役",
     traits:["手上有泥","话细"],
     ask:["灵露草怎么采","药圃归谁管","后山有什么"],
     refuse:"她蹲下去，继续拔垄间的草。"}
  ],
  houshan: [
    {id:"N_HS_01", name:"守林的老猎户", sex:"male", role:"猎户",
     traits:["眼尖","话糙"],
     ask:["林子里有什么","后山通哪里","禁地怎么走"],
     refuse:"他把弓往肩上一挂，往林子里走了。"}
  ],
  jindi: [
    {id:"N_JD_01", name:"守禁地的老修士", sex:"male", role:"守卫",
     traits:["不笑","话极短"],
     ask:["禁地里有什么","阵纹是谁画的","谁能进去"],
     refuse:"他站在碑边上，没有动。"}
  ],
  lingmai: [
    {id:"N_LM_01", name:"看井的弟子", sex:"male", role:"弟子",
     traits:["安静","爱打坐"],
     ask:["井里有什么","能不能下去","灵气为什么这么浓"],
     refuse:"他闭着眼，没有睁开。"}
  ],
  diziju: [
    {id:"N_DZ_01", name:"磨剑的弟子", sex:"male", role:"弟子",
     traits:["沉默","手稳"],
     ask:["弟子居怎么分","谁住这","夜里查不查房"],
     refuse:"他继续磨，磨石上有一层水。"}
  ],
  shantang: [
    {id:"N_ST_01", name:"打饭的伙夫", sex:"male", role:"杂役",
     traits:["手快","话粗"],
     ask:["今天吃什么","能不能多打一勺","膳堂几点开"],
     refuse:"他把勺子在锅沿上磕了两下。"}
  ],
  shantang2: [
    {id:"N_ST2_01", name:"窗口后的伙夫", sex:"male", role:"杂役",
     traits:["手快","不耐烦"],
     ask:["今天吃什么","能不能多打一勺"],
     refuse:"他把窗口的木板往下拉了一半。"}
  ],
  xijian: [
    {id:"N_XJ_01", name:"洗剑的弟子", sex:"male", role:"弟子",
     traits:["专注","不爱说话"],
     ask:["池水为什么是黑的","洗剑有什么用","器堂在哪"],
     refuse:"他把剑从水里提起来，看了看刃口。"}
  ],
  cangdan: [
    {id:"N_CD_01", name:"守洞的执事", sex:"male", role:"执事",
     traits:["板正","不徇私"],
     ask:["洞里存什么","锁怎么开","谁能进"],
     refuse:"他往门口一站，把门堵住了。"}
  ],
  shilian: [
    {id:"N_SL_01", name:"看阵的修士", sex:"male", role:"阵师",
     traits:["话少","看得准"],
     ask:["阵纹怎么走","试炼有什么规矩","过不了会怎样"],
     refuse:"他蹲下去，用手指在地上画了一道。"}
  ],
  shoulan: [
    {id:"N_SHL_01", name:"喂兽的少年", sex:"male", role:"杂役",
     traits:["怯","手轻"],
     ask:["这些兽哪来的","能不能摸","兽契怎么结"],
     refuse:"他往草堆那边挪了挪，挡在小兽前面。"}
  ],
  waimen: [
    {id:"N_WM_01", name:"摆摊的老妇", sex:"female", role:"摊主",
     traits:["爱讲价","眼尖"],
     ask:["这些东西哪来的","外门坊归谁管","能不能便宜"],
     refuse:"她把摊子上的布往中间拢了拢。"}
  ],
  zhanglao: [
    {id:"N_ZL_01", name:"守院的老仆", sex:"male", role:"仆从",
     traits:["老","话慢"],
     ask:["长老在不在","怎么才能见","院里有什么"],
     refuse:"他把铜环上的锈擦了擦，没有答。"}
  ],
  guzhu: [
    {id:"N_GZ_01", name:"殿前的执事", sex:"male", role:"执事",
     traits:["肃","话极短"],
     ask:["谷主在不在","殿里有什么","谁能进殿"],
     refuse:"他站在殿门边上，没有动。"}
  ],
  valley: [
    {id:"N_VL_01", name:"任务堂的执事", sex:"male", role:"执事",
     traits:["记账细","不赊"],
     ask:["有什么委托","贡献点怎么算","哪个委托好做"],
     refuse:"他把木牌翻过来，在背面写了个日期。"}
  ],

  town: [
    {id:"N_TOWN_01", name:"井边的老妇", sex:"female", role:"居民",
     traits:["爱看人","话多"],
     ask:["最近有什么怪事","山上的人常下来吗","镇上行情"],
     refuse:"她把水桶提起来，走了。"}
  ],
  herb: [
    {id:"N_HERB_01", name:"药铺老头", sex:"male", role:"店主",
     traits:["话少","爱还价"],
     ask:["药材行情","灵露草怎么养","谁在收丹","后山有什么"],
     refuse:"他把秤砣往桌上一搁，没抬头。"},
    {id:"N_HERB_02", name:"抓药的学徒", sex:"male", role:"伙计",
     traits:["嘴碎","怕事"],
     ask:["最近谁来过","掌柜的脾气","坊市里谁最有钱"],
     refuse:"他往柜台后面缩了缩。"}
  ],
  smith: [
    {id:"N_SMITH_01", name:"铁匠", sex:"male", role:"店主",
     traits:["直","力气大"],
     ask:["灵砂在哪买","打一把剑要多久","谁在收灵器","黑市怎么进"],
     refuse:"锤子没停。"}
  ],
  teahouse: [
    {id:"N_TH_01", name:"茶棚老板", sex:"male", role:"摊主",
     traits:["话密","耳朵长"],
     ask:["最近有什么怪事","镇上行情","坊市怎么走"],
     refuse:"他拎起茶壶，去给别桌添水了。"}
  ],
  well: [
    {id:"N_WL_01", name:"打水的妇人", sex:"female", role:"居民",
     traits:["爱看人","嘴快"],
     ask:["最近有什么怪事","山上的人常下来吗","井里有什么"],
     refuse:"她把桶提起来，水晃出来一点，洒在脚边。"}
  ],

  market: [
    {id:"N_MKT_01", name:"坊市管事", sex:"male", role:"管事",
     traits:["公事公办"],
     ask:["摆摊抽成多少","拍卖在哪","坊市里谁最有钱"],
     refuse:"他指了指墙上的木牌。"}
  ],
  herb2: [
    {id:"N_HERB2_01", name:"药坊老头", sex:"male", role:"店主",
     traits:["话少","爱还价"],
     ask:["药材行情","灵露草怎么养","谁在收丹"],
     refuse:"他把秤砣往桌上一搁，没抬头。"},
    {id:"N_HERB2_02", name:"抓药的学徒", sex:"male", role:"伙计",
     traits:["嘴碎","怕事"],
     ask:["最近谁来过","掌柜的脾气","坊市里谁最有钱"],
     refuse:"他往柜台后面缩了缩。"}
  ],
  smith2: [
    {id:"N_SMITH2_01", name:"铁匠", sex:"male", role:"店主",
     traits:["直","力气大"],
     ask:["灵砂在哪买","打一把剑要多久","谁在收灵器","黑市怎么进"],
     refuse:"锤子没停。"}
  ],
  treasure: [
    {id:"N_TRE_01", name:"灰袍中年人", sex:"male", role:"掌柜",
     traits:["冷淡","认钱"],
     ask:["四品以上有什么","能不能赊","谁在卖地心藤"],
     refuse:"他把帘子放下来了。"}
  ],
  auction: [
    {id:"N_AUC_01", name:"拍卖行的掌槌", sex:"male", role:"掌槌",
     traits:["慢","算得清"],
     ask:["拍卖在哪","什么时候开拍","抽成多少"],
     refuse:"他把木槌往台子上一放，没有敲。"}
  ],
  toys: [
    {id:"N_TOY_01", name:"合欢阁的掌柜", sex:"female", role:"掌柜",
     traits:["话轻","眼毒","不还价"],
     ask:["这些东西怎么用","有没有更贵的","润玉膏怎么卖","禁忌是什么"],
     refuse:"她把匣盖合上了，指尖在匣面上敲了两下。"}
  ],

  black: [
    {id:"N_BLK_01", name:"门后的人", sex:"unknown", role:"看门",
     traits:["不露面","只伸手"],
     ask:["今天有什么货","谁在管这里","货怎么来的"],
     refuse:"门缝合上了一半。"}
  ],
  brothel: [
    {id:"N_BRO_01", name:"掌事", sex:"male", role:"管事",
     traits:["慢","算得清"],
     ask:["怎么登记","抽成多少","升阶要考什么","楼里规矩"],
     refuse:"他翻了一页册子，没答。"}
  ],
  alley: [
    {id:"N_AL_01", name:"收夜香的老汉", sex:"male", role:"杂役",
     traits:["不抬眼","话短"],
     ask:["巷子里有人吗","往里走通哪"],
     refuse:"他挑着担子，从你身边走过去了。"}
  ]
};

const NPC_POOL = {
  hall: [
    {name:"来串门的药童", sex:"male", traits:["好奇"], ask:["宗门有几堂","长老是谁"]}
  ],
  cave: [
    {name:"送水的杂役", sex:"male", traits:["话少"], ask:["石床怎么铺"]}
  ],
  spring: [
    {name:"来取水的弟子", sex:"female", traits:["急"], ask:["泉水能不能泡"]}
  ],
  soil: [
    {name:"蹲在田埂上的老农", sex:"male", traits:["沉默"], ask:["北块为什么种不好"]}
  ],
  store: [
    {name:"来领丹药的弟子", sex:"male", traits:["小心"], ask:["丹药怎么存"]}
  ],
  gate: [
    {name:"等着下山的散修", sex:"male", traits:["不耐烦"], ask:["下山怎么走"]}
  ],
  plaza: [
    {name:"路过的弟子", sex:"male", traits:["赶时间"], ask:["十七堂怎么走"]},
    {name:"蹲在碑下的散修", sex:"male", traits:["闲"], ask:["谷训是什么意思"]}
  ],
  shuzheng: [
    {name:"排队领月俸的弟子", sex:"male", traits:["不耐烦"], ask:["月俸怎么领"]},
    {name:"搬货的杂役", sex:"male", traits:["累"], ask:["杂役怎么派"]}
  ],
  gongxun: [
    {name:"看木牌的散修", sex:"male", traits:["挑"], ask:["哪个委托好做"]},
    {name:"刚交完任务的弟子", sex:"female", traits:["松快"], ask:["贡献点怎么算"]}
  ],
  chuanggong: [
    {name:"坐在后排的弟子", sex:"male", traits:["困"], ask:["讲的是什么"]}
  ],
  kaoke: [
    {name:"来补考的弟子", sex:"male", traits:["苦脸"], ask:["补考什么时候"]}
  ],
  jielv: [
    {name:"被罚站的弟子", sex:"male", traits:["不服"], ask:["私斗怎么罚"]}
  ],
  cangjing: [
    {name:"抄书的弟子", sex:"male", traits:["眼红"], ask:["有什么书能借"]},
    {name:"找孤本的老修士", sex:"male", traits:["急"], ask:["保密等级怎么分"]}
  ],
  dan: [
    {name:"等丹的弟子", sex:"male", traits:["急"], ask:["鉴丹怎么算"]},
    {name:"来送药材的杂役", sex:"male", traits:["喘"], ask:["丹方阁有什么"]}
  ],
  qi: [
    {name:"等剑的散修", sex:"male", traits:["不耐烦"], ask:["灵器怎么修"]}
  ],
  fu: [
    {name:"买符的弟子", sex:"female", traits:["挑"], ask:["护火符多少钱"]}
  ],
  zhen: [
    {name:"来领阵材的弟子", sex:"male", traits:["守规矩"], ask:["阵材在哪领"]}
  ],
  lingzhi: [
    {name:"来交灵草的弟子", sex:"female", traits:["晒黑"], ask:["灵草怎么交"]},
    {name:"蹲在药圃边的老农", sex:"male", traits:["沉默"], ask:["灵田怎么租"]}
  ],
  yushou: [
    {name:"来领兽食的弟子", sex:"male", traits:["怕兽"], ask:["灵兽怎么养"]}
  ],
  yi: [
    {name:"等诊的弟子", sex:"male", traits:["脸色白"], ask:["诊金多少"]},
    {name:"刚泡完药浴的修士", sex:"male", traits:["松"], ask:["药浴怎么泡"]}
  ],
  waishi: [
    {name:"来谈生意的外客", sex:"male", traits:["客气"], ask:["商队什么时候走"]}
  ],
  qingbao: [
    {name:"蹲在悬赏墙下的人", sex:"unknown", traits:["不说话"], ask:["悬赏怎么接"]}
  ],
  shanzhen: [
    {name:"刚巡逻回来的弟子", sex:"male", traits:["疲"], ask:["巡逻多久一趟"]}
  ],
  lishi: [
    {name:"从试炼场出来的修士", sex:"male", traits:["身上有伤"], ask:["试炼场在哪"]}
  ],
  shanjie: [
    {name:"下山的弟子", sex:"male", traits:["急"], ask:["山门在哪"]}
  ],
  shanjie2: [
    {name:"上山的散修", sex:"male", traits:["喘"], ask:["石阶有多少级"]}
  ],
  yanwu: [
    {name:"练拳的弟子", sex:"male", traits:["汗"], ask:["怎么练体魄"]},
    {name:"看比试的散修", sex:"male", traits:["闲"], ask:["比试有什么规矩"]}
  ],
  yaopu: [
    {name:"采草的弟子", sex:"female", traits:["弯腰"], ask:["灵露草怎么采"]}
  ],
  houshan: [
    {name:"进山采药的散修", sex:"male", traits:["背篓"], ask:["林子里有什么"]}
  ],
  jindi: [
    {name:"远远看着禁地的弟子", sex:"male", traits:["好奇"], ask:["禁地里有什么"]}
  ],
  lingmai: [
    {name:"在井边打坐的弟子", sex:"male", traits:["静"], ask:["井里有什么"]}
  ],
  diziju: [
    {name:"晾衣服的弟子", sex:"female", traits:["松"], ask:["弟子居怎么分"]}
  ],
  shantang: [
    {name:"端着碗的弟子", sex:"male", traits:["饿"], ask:["今天吃什么"]}
  ],
  shantang2: [
    {name:"排在队尾的弟子", sex:"male", traits:["饿"], ask:["今天吃什么"]}
  ],
  xijian: [
    {name:"来洗剑的散修", sex:"male", traits:["专注"], ask:["洗剑有什么用"]}
  ],
  cangdan: [
    {name:"来交丹的弟子", sex:"male", traits:["小心"], ask:["洞里存什么"]}
  ],
  shilian: [
    {name:"排队等试炼的弟子", sex:"male", traits:["紧"], ask:["阵纹怎么走"]}
  ],
  shoulan: [
    {name:"来看兽的弟子", sex:"female", traits:["软"], ask:["能不能摸"]}
  ],
  waimen: [
    {name:"逛铺子的弟子", sex:"male", traits:["挑"], ask:["能不能便宜"]}
  ],
  zhanglao: [
    {name:"在院外等的人", sex:"male", traits:["拘谨"], ask:["长老在不在"]}
  ],
  guzhu: [
    {name:"殿外候着的执事", sex:"male", traits:["肃"], ask:["谷主在不在"]}
  ],
  valley: [
    {name:"来交任务的弟子", sex:"male", traits:["急"], ask:["有什么委托"]}
  ],
  town: [
    {name:"挑担的货郎", sex:"male", traits:["嗓门大"], ask:["镇上行情","谁家收药"]},
    {name:"井边打水的妇人", sex:"female", traits:["爱看人"], ask:["最近有什么怪事","山上的人常下来吗"]},
    {name:"茶棚里的行商", sex:"male", traits:["话密"], ask:["坊市怎么走","灵石怎么换"]}
  ],
  herb: [
    {name:"来抓药的妇人", sex:"female", traits:["急"], ask:["药材行情","谁家收药"]},
    {name:"蹲在门口的少年", sex:"male", traits:["怯"], ask:["后山有什么"]}
  ],
  smith: [
    {name:"等剑的散修", sex:"male", traits:["不耐烦"], ask:["打一把剑要多久","谁在收灵器"]}
  ],
  teahouse: [
    {name:"邻桌的行商", sex:"male", traits:["话密"], ask:["最近有什么怪事","坊市怎么走"]},
    {name:"靠墙坐的散修", sex:"male", traits:["懒"], ask:["镇上行情"]}
  ],
  well: [
    {name:"洗衣的妇人", sex:"female", traits:["嘴快"], ask:["最近有什么怪事"]},
    {name:"挑水的少年", sex:"male", traits:["怯"], ask:["井里有什么"]}
  ],
  market: [
    {name:"卖符纸的老头", sex:"male", traits:["耳背","爱讲价"], ask:["符纸怎么用","最近谁在收符"]},
    {name:"卖灵材的女修", sex:"female", traits:["眼尖","话直"], ask:["灵露草怎么辨真假","黑市怎么进"]},
    {name:"蹲在墙根的散修", sex:"male", traits:["懒","知道得多"], ask:["坊市里谁最有钱","哪里能买到不该买的东西"]},
    {name:"背药篓的少年", sex:"male", traits:["怯","跑得快"], ask:["后山有什么","哪里能采到灵露草"]}
  ],
  herb2: [
    {name:"来抓药的妇人", sex:"female", traits:["急"], ask:["药材行情","谁家收药"]},
    {name:"蹲在门口的少年", sex:"male", traits:["怯"], ask:["后山有什么"]}
  ],
  smith2: [
    {name:"等剑的散修", sex:"male", traits:["不耐烦"], ask:["打一把剑要多久","谁在收灵器"]}
  ],
  treasure: [
    {name:"看货的女修", sex:"female", traits:["冷淡"], ask:["四品以上有什么","谁在卖地心藤"]}
  ],
  auction: [
    {name:"来参拍的散修", sex:"male", traits:["沉"], ask:["什么时候开拍","抽成多少"]},
    {name:"坐在后排的老者", sex:"male", traits:["不抬眼"], ask:["拍卖在哪"]}
  ],
  toys: [
    {name:"挑货的女修", sex:"female", traits:["遮脸"], ask:["有没有更贵的"]},
    {name:"等掌柜的散修", sex:"male", traits:["不耐烦"], ask:["这些东西怎么用"]}
  ],
  black: [
    {name:"蹲在墙根的人", sex:"unknown", traits:["不说话"], ask:["今天有什么货"]}
  ],
  brothel: [
    {name:"弹琴的姑娘", sex:"female", traits:["话轻"], ask:["楼里规矩","谁常来"]},
    {name:"等客的散修", sex:"male", traits:["急"], ask:["多少钱","能不能便宜"]}
  ],
  alley: [
    {name:"醉醺醺的散修", sex:"male", traits:["手不干净"], ask:["一个人？","这么晚去哪"]},
    {name:"两个结伴的修士", sex:"male", traits:["起哄"], ask:["身上什么味","要不要一起走"]},
    {name:"戴斗笠的人", sex:"unknown", traits:["跟得紧"], ask:["……"]},
    {name:"收夜香的老汉", sex:"male", traits:["不抬眼"], ask:["巷子里有人吗"]}
  ]
};

const NPC_ANSWERS = {
  "洞府怎么用": {text:"往北住，往西取水，往东存东西，往南出谷。灵土区在西边再过去一点。", hook:"none"},
  "灵田怎么种": {text:"北块土黏，水排不出去，根会烂。南块最干，得天天浇。", hook:"plant"},
  "长老是谁": {text:"谷里管事的。不常露面。", hook:"none"},
  "宗门有几堂": {text:"十七堂。庶务、功勋、传功、考课、戒律、藏经、丹、器、符、阵、灵植、御兽、医、外事、情报、镇守、历练。", hook:"sect"},
  "石床怎么铺": {text:"褥子底下垫干草。冬天冷，夏天凉。", hook:"none"},
  "夜里冷不冷": {text:"石洞里冬暖夏凉。就是潮。", hook:"none"},
  "泉水能不能泡": {text:"不能久泡。灵泉水寒，泡久了经脉会滞。", hook:"none"},
  "泉眼通哪里": {text:"通地脉。泉眼枯了，三亩田就成三亩石头。", hook:"none"},
  "灵露草怎么采": {text:"清晨带露采。叶上露水未干时药性最全，晒则药性散。", hook:"plant"},
  "北块为什么种不好": {text:"土黏。上一任种灵露草，种了三年，根烂了。", hook:"plant"},
  "灵露草怎么养": {text:"喜湿忌涝。北块土黏，水排不出去，根会烂。", hook:"plant"},
  "供田要多少": {text:"中田升上田，每日四千灵点。", hook:"plant"},
  "丹药怎么存": {text:"玉匣。见风则凝，凝了就废了。", hook:"none"},
  "火种在哪": {text:"炉底。凡火二纹圆边，第三纹还没启。", hook:"fire"},
  "丹炉能不能借": {text:"能借。一炉次五个贡献点。", hook:"none"},
  "下山怎么走": {text:"出石缝，走两个时辰到镇上。", hook:"none"},
  "山门在哪": {text:"往南。镇守堂那边。", hook:"none"},
  "夜里能不能出去": {text:"夜禁后不行。巡查司会拦。", hook:"none"},

  "谷训是什么意思": {text:"药有本性，丹有灵性，人有品性，谷有规矩。十六个字，四句话。", hook:"sect"},
  "十七堂怎么走": {text:"广场四面都是。北边传功堂，东边功勋堂，西边庶务堂，南边镇守堂。", hook:"sect"},

  "月俸怎么领": {text:"月俸房。一月一次，五块下品。", hook:"none"},
  "杂役怎么派": {text:"杂役司。搬货、扫地、挑水，一天三十到六十文。", hook:"none"},
  "膳堂在哪": {text:"庶务堂南边，膳堂外院。", hook:"none"},
  "今天吃什么": {text:"杂粮饼，素面。有时候有肉。", hook:"none"},
  "能不能多打一勺": {text:"看人。", hook:"none"},
  "有什么委托": {text:"墙上挂着，自己看。", hook:"quest"},
  "贡献点怎么算": {text:"交任务给，接委托给。", hook:"quest"},
  "兑换处在哪": {text:"里头。灵草、丹药、灵石都能换。", hook:"none"},
  "哪个委托好做": {text:"灵露草苗那个。二十株，三日。", hook:"quest"},
  "贡献点值不值": {text:"换灵石一百点一块下品。你说值不值。", hook:"none"},
  "讲的是什么": {text:"经脉。灵气怎么走，走到哪里停。", hook:"none"},
  "月课怎么出题": {text:"每月初一出。题目在考课堂领。", hook:"none"},
  "功法怎么练": {text:"先背，再走。走不通就停，别硬冲。", hook:"none"},
  "刚才那句什么意思": {text:"……我也没听清。", hook:"none"},
  "月课难不难": {text:"不难。就是字多。", hook:"none"},
  "月课怎么交": {text:"月课司。交之前先交十个贡献点。", hook:"none"},
  "补考什么时候": {text:"下月初一。", hook:"none"},
  "晋升要什么条件": {text:"灵点够，考核过。考核司的人会验脉。", hook:"none"},
  "门规有哪几条": {text:"未登记不得入地火室；护鼎令不得转借；夜禁后不得走动；私斗罚一百贡献点；盗采灵田逐出宗门。", hook:"sect"},
  "夜禁是什么时候": {text:"戌时之后。山门内不许走动。", hook:"none"},
  "私斗怎么罚": {text:"一百贡献点。打伤人的加倍。", hook:"none"},
  "有什么书能借": {text:"《灵材辨名》《丹纹谱》《灵植栽培录》《火候要诀》。", hook:"none"},
  "拓印怎么算": {text:"二十贡献点一张。", hook:"none"},
  "保密等级怎么分": {text:"分四等。低阶随便看，高阶要长老批。", hook:"none"},
  "火候怎么控": {text:"赤而不焦。看炉壁的颜色，从暗红到亮红，再到边缘泛白，然后退回来一点。", hook:"fire"},
  "丹方阁有什么": {text:"一品到三品的方子都有。四品以上要贡献点。", hook:"none"},
  "鉴丹怎么算": {text:"一批同材一百到两百文。", hook:"none"},
  "这丹纯不纯": {text:"看丹面。有纹的是好丹，纹密的是上品。", hook:"none"},
  "丹药怎么兑换": {text:"贡献点。一品三十，二品两百，三品八百。", hook:"none"},
  "灵器怎么修": {text:"看断在哪。断在刃口好修，断在灵纹上就废了。", hook:"none"},
  "灵纹怎么刻": {text:"要灵砂。灵砂在坊市东头买。", hook:"none"},
  "材料在哪买": {text:"坊市。铁匠坊也卖。", hook:"none"},
  "符纸怎么用": {text:"贴上去，引灵力，就烧了。", hook:"none"},
  "护火符多少钱": {text:"三到八块下品。", hook:"none"},
  "符箓怎么鉴定": {text:"看纹。纹断一道，威力减半。", hook:"none"},
  "护山阵怎么布": {text:"阵眼在广场底下。阵材从阵材库领。", hook:"none"},
  "阵材在哪领": {text:"阵材库。要执事批。", hook:"none"},
  "阵眼在哪": {text:"广场底下。动不得。", hook:"none"},
  "灵田怎么租": {text:"灵田司。一亩一月十块下品。", hook:"none"},
  "灵草怎么交": {text:"灵田司。按品阶与年份算。", hook:"none"},
  "药圃在哪": {text:"灵植堂西边，广场西南。", hook:"none"},
  "灵兽怎么养": {text:"喂粗饲草。一天两顿。", hook:"none"},
  "兽契怎么结": {text:"滴血。契成之后灵兽认人，不换。", hook:"none"},
  "哪里能买幼崽": {text:"坊市。一阶灵兔幼崽一百八到三百五。", hook:"none"},
  "诊金多少": {text:"五十文。", hook:"none"},
  "药浴怎么泡": {text:"一刻钟。泡久了经脉会滞。", hook:"none"},
  "丹毒怎么解": {text:"净毒丹。二品以上才解三品以下丹毒。", hook:"none"},
  "商队什么时候走": {text:"每月初五、十五、廿五。", hook:"none"},
  "带货怎么抽成": {text:"一成。", hook:"none"},
  "外客住哪": {text:"外客接待的厅。", hook:"none"},
  "有什么消息": {text:"一百文一条。", hook:"none"},
  "悬赏怎么接": {text:"墙上揭。揭了就算接了。", hook:"none"},
  "谁在打听我": {text:"……这个贵。", hook:"none"},
  "夜禁什么时候": {text:"戌时之后。", hook:"none"},
  "出山门要什么": {text:"护鼎令。没有令的拦下。", hook:"none"},
  "巡逻多久一趟": {text:"两个时辰一趟。", hook:"none"},
  "试炼场在哪": {text:"历练堂南边。", hook:"none"},
  "生死状怎么签": {text:"秘境司。签了才能进。", hook:"none"},
  "秘境什么时候开": {text:"不定。开了会贴告示。", hook:"none"},

  "石阶有多少级": {text:"三百六十级。从山门到广场。", hook:"none"},
  "长老院怎么走": {text:"广场东北，演武场再往北。", hook:"none"},
  "怎么练体魄": {text:"打桩。一拳一拳打，打到手背发红。", hook:"none"},
  "比试有什么规矩": {text:"不许用灵器，不许打要害。输了认输。", hook:"none"},
  "谁能进长老院": {text:"长老叫的才进。", hook:"none"},
  "药圃归谁管": {text:"灵植堂。灵田司记帐。", hook:"none"},
  "后山有什么": {text:"有野生的灵露草，也有东西在吃它。", hook:"danger"},
  "林子里有什么": {text:"有野物。也有不说话的。", hook:"danger"},
  "后山通哪里": {text:"通禁地。别往那边走。", hook:"danger"},
  "禁地怎么走": {text:"后山往南。到了你就知道。", hook:"none"},
  "禁地里有什么": {text:"不知道。进去的没出来过。", hook:"danger"},
  "阵纹是谁画的": {text:"开谷的那位。", hook:"none"},
  "谁能进去": {text:"谷主。或者长老一起点头。", hook:"none"},
  "井里有什么": {text:"地脉。灵气从底下上来。", hook:"none"},
  "能不能下去": {text:"铁栅锁着。钥匙在阵堂。", hook:"none"},
  "灵气为什么这么浓": {text:"井口没盖严。灵气从缝里冒出来。", hook:"none"},
  "弟子居怎么分": {text:"两人一间。外门四人一间。", hook:"none"},
  "谁住这": {text:"外门弟子。内门的住洞府。", hook:"none"},
  "夜里查不查房": {text:"查。巡查司两个时辰一趟。", hook:"none"},
  "膳堂几点开": {text:"卯时、午时、酉时。", hook:"none"},
  "池水为什么是黑的": {text:"底下有铁。水泡着铁，就黑了。", hook:"none"},
  "洗剑有什么用": {text:"去锈。也去剑上的血气。", hook:"none"},
  "器堂在哪": {text:"洗剑池东边。", hook:"none"},
  "洞里存什么": {text:"存丹。高阶的丹都在这。", hook:"none"},
  "锁怎么开": {text:"执事批了才开。", hook:"none"},
  "阵纹怎么走": {text:"从左边进，走三步，停。再走两步。", hook:"none"},
  "试炼有什么规矩": {text:"不许带灵器。不许带丹药。", hook:"none"},
  "过不了会怎样": {text:"被阵弹出来。摔一下。", hook:"none"},
  "这些兽哪来的": {text:"御兽堂养的。也有从坊市买的。", hook:"none"},
  "能不能摸": {text:"小的能。大的别碰。", hook:"none"},
  "这些东西哪来的": {text:"自己做的。也有从镇上进的。", hook:"none"},
  "外门坊归谁管": {text:"庶务堂。", hook:"none"},
  "能不能便宜": {text:"不能。", hook:"none"},
  "长老在不在": {text:"不知道。门关着就是不在。", hook:"none"},
  "怎么才能见": {text:"叩门。叩三下。", hook:"none"},
  "院里有什么": {text:"不知道。没进去过。", hook:"none"},
  "谷主在不在": {text:"殿门开着就在。", hook:"none"},
  "殿里有什么": {text:"不知道。", hook:"none"},
  "谁能进殿": {text:"长老。或者谷主叫的。", hook:"none"},

  "药材行情": {text:"灵露草干叶，三百到五百二。这半个月涨了一成。", hook:"price"},
  "灵露草怎么辨真假": {text:"看叶。叶面有露孔，干了以后露孔还在，是细密的小坑。", hook:"plant"},
  "谁在收丹": {text:"谷里收，镇上药铺也收。谷里给贡献点，镇上给现钱。", hook:"quest"},
  "哪里能买到不该买的东西": {text:"巷子尽头，没挂招牌。", hook:"black_hint"},
  "黑市怎么进": {text:"有人带，或者你自己找得到门。门缝里会有光。", hook:"black_hint"},
  "今天有什么货": {text:"自己看。", hook:"black_stock"},
  "谁在管这里": {text:"没人管。", hook:"black_lore"},
  "货怎么来的": {text:"你别问。", hook:"black_lore"},
  "怎么登记": {text:"临时还是永久？临时刻牌两百，从下次所得里扣。", hook:"brothel"},
  "抽成多少": {text:"末等四成，往上递减。绝品两成半。", hook:"brothel"},
  "升阶要考什么": {text:"琴棋书画歌舞言谈，六项全过才升。", hook:"brothel"},
  "楼里规矩": {text:"玉牌不得转借、不得代持、不得抵押。推辞五次停牌三十日。", hook:"brothel"},
  "谁常来": {text:"穿灰袍的多，带斗笠的也有。", hook:"brothel"},
  "最近谁来过": {text:"人多。记不清。", hook:"none"},
  "掌柜的脾气": {text:"别还价太狠。", hook:"none"},
  "坊市里谁最有钱": {text:"藏宝阁那位。", hook:"none"},
  "灵砂在哪买": {text:"坊市东头，卖灵材的女修那里有。", hook:"smith"},
  "打一把剑要多久": {text:"三天。工钱五十下品。", hook:"smith"},
  "谁在收灵器": {text:"藏宝阁收。压价压得狠。", hook:"none"},
  "四品以上有什么": {text:"看货议价。", hook:"none"},
  "能不能赊": {text:"不能。", hook:"none"},
  "谁在卖地心藤": {text:"不知道。", hook:"none"},
  "长老在哪": {text:"长老院。广场东北。", hook:"none"},
  "镇上行情": {text:"米六到九文一斤，面三文一碗。", hook:"price"},
  "谁家收药": {text:"药铺收，压价。", hook:"price"},
  "最近有什么怪事": {text:"夜里有人往山上走。", hook:"rumor"},
  "山上的人常下来吗": {text:"不常。下来了也不说话。", hook:"rumor"},
  "坊市怎么走": {text:"镇子东边，再走一个时辰。", hook:"none"},
  "灵石怎么换": {text:"一块下品换一千文。", hook:"price"},
  "摆摊抽成多少": {text:"五个点。拍卖十个到十五个。", hook:"price"},
  "拍卖在哪": {text:"坊市西头，每月十五开一次。", hook:"none"},
  "什么时候开拍": {text:"每月十五。开拍前会挂灯。", hook:"none"},
  "一个人？": {text:"……", hook:"assault_warn"},
  "这么晚去哪": {text:"……", hook:"assault_warn"},
  "身上什么味": {text:"……", hook:"assault_warn"},
  "要不要一起走": {text:"……", hook:"assault_warn"},
  "巷子里有人吗": {text:"有。", hook:"none"},
  "往里走通哪": {text:"通黑市。门没挂招牌。", hook:"black_hint"},
  "多少钱": {text:"看牌。", hook:"brothel"},
  "最近谁在收符": {text:"谷里收护火符。", hook:"quest"},
  "哪里能采到灵露草": {text:"泉眼边上。野生的，不入品，但能采。", hook:"plant"},
  "这些东西怎么用": {text:"匣子里有笺。看不懂就问，问了我也不一定答。", hook:"none"},
  "有没有更贵的": {text:"里间有。里间要熟人带。", hook:"none"},
  "润玉膏怎么卖": {text:"一百五十下品一盒。用前润透，用后洗净。", hook:"none"},
  "禁忌是什么": {text:"笺上都写着。不看的，出了事别来找我。", hook:"none"},
  "……": {text:"他没答。", hook:"none"}
};

const NPC_MOODS = ["平静","烦躁","好奇","醉","警惕"];

function pickMood(){
  return NPC_MOODS[Math.floor(Math.random()*NPC_MOODS.length)];
}

function rollStoreNPCs(locKey){
  const pool = NPC_POOL[locKey] || [];
  if(pool.length === 0) return [];
  const n = Math.floor(Math.random() * (pool.length + 1));
  const picked = [...pool].sort(() => Math.random() - 0.5).slice(0, n);
  const now = (typeof S !== "undefined" && typeof S.totalMin === "number") ? S.totalMin : 0;
  return picked.map((p, i) => ({
    id: "N_" + locKey + "_" + now + "_" + i,
    name: p.name,
    sex: p.sex,
    traits: p.traits,
    ask: p.ask,
    mood: pickMood(),
    expire: now + 1440
  }));
}

function getFixedNPCs(locKey){
  return (NPC_FIXED[locKey] || []).map(n => ({...n, mood: pickMood()}));
}

function getLocNPCs(locKey){
  if(!S.locNPCs) S.locNPCs = {};
  const now = (typeof S.totalMin === "number") ? S.totalMin : 0;
  const entry = S.locNPCs[locKey];
  if(!entry || !Array.isArray(entry.list) || typeof entry.expire !== "number" || entry.expire <= now){
    S.locNPCs[locKey] = {list: rollStoreNPCs(locKey), expire: now + 1440};
  }
  return S.locNPCs[locKey].list;
}

function answerOf(topic){
  return NPC_ANSWERS[topic] || {text:"他没答。", hook:"none"};
}
