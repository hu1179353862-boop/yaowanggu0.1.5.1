/* 主线钩子 · 禁地 / 藏丹洞 / 谷主殿 三线串联 · 修复版 v2
   修复清单：
   1. advanceMainline 里 mainline 初值判定加注释
   2. currentQuest 里 idx 越界兜底
   3. questProgressText 里 quest 为空兜底
*/

const MAINLINE = [
  {
    id:"M0",
    name:"洞府苏醒",
    desc:"被草药味弄醒，护鼎令压在碗底。",
    done:true,
    hint:"去宗门广场看看。"
  },
  {
    id:"M1",
    name:"谷训碑",
    desc:"广场中央的石碑，十六字谷训刻得很深。",
    need:"到宗门广场看谷训碑",
    reward:"线索：长老院在广场东北",
    next:"M2"
  },
  {
    id:"M2",
    name:"长老院叩门",
    desc:"长老院的门关着，铜环上有一层薄锈。",
    need:"到长老院叩门，掷 1d20 ≥ 16",
    reward:"线索：禁地里有东西，谷主知道",
    next:"M3"
  },
  {
    id:"M3",
    name:"禁地石碑",
    desc:"石墙上阵纹是暗的，碑上只有两个字：禁入。",
    need:"到禁地看碑，且已从长老处得线索",
    reward:"线索：阵纹与藏丹洞的锁同源",
    next:"M4"
  },
  {
    id:"M4",
    name:"藏丹洞铜锁",
    desc:"锁孔只有针眼那么大，锁面刻着一个「丹」字。",
    need:"到藏丹洞看锁，且已看过禁地碑",
    reward:"线索：钥匙在谷主殿",
    next:"M5"
  },
  {
    id:"M5",
    name:"谷主殿案上",
    desc:"殿上无人，案上摊着一卷册子，册子是翻开的。",
    need:"到谷主殿入殿，且已知钥匙在殿内",
    reward:"得「禁地钥符」一枚",
    next:"M6"
  },
  {
    id:"M6",
    name:"开禁地",
    desc:"钥符贴上阵纹，纹路亮了。",
    need:"持钥符回禁地",
    reward:"禁地开放，可入内",
    next:"M7"
  },
  {
    id:"M7",
    name:"禁地之内",
    desc:"墙后是一条向下的石阶，阶上有水。",
    need:"进入禁地",
    reward:"待续",
    next:null
  }
];

function questById(id){
  return MAINLINE.find(q => q.id === id) || null;
}

function currentQuest(){
  if(!S.flags) S.flags = {};
  const idx = S.flags.mainline || 0;
  const safeIdx = Math.max(0, Math.min(idx, MAINLINE.length - 1));
  return MAINLINE[safeIdx];
}

function advanceMainline(toId){
  if(!S.flags) S.flags = {};
  const idx = MAINLINE.findIndex(q => q.id === toId);
  if(idx < 0) return false;
  if((S.flags.mainline || 0) >= idx) return false;
  S.flags.mainline = idx;
  return true;
}

function questProgressText(){
  const q = currentQuest();
  return q ? (q.id + " · " + q.name) : "无";
}
