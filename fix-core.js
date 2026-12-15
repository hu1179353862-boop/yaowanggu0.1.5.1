/* fix-core.js · 补丁函数提供者
   作用：只定义函数，不执行。由 game.html 内联脚本在末尾调用 applyCorePatch()
   修复清单：
   1. advance() 里 dayInHou 算错一天
   2. extractCount 跨日不重置导致采蜜上限无限增长
   3. 30 日月制改为 28 日月制
   4. pendingSys 累积到下一次 showPage
*/

(function(){
  'use strict';

  /* 这个函数由 game.html 内联脚本调用，传入内联作用域里的 S / pendingSys / clamp 等 */
  window.applyCorePatch = function(ctx){
    if(!ctx) return false;
    const S = ctx.S;
    const pendingSys = ctx.pendingSys;
    const clamp = ctx.clamp;
    const renderAll = ctx.renderAll;
    const showPage = ctx.showPage;
    const fieldSum = ctx.fieldSum;
    const realmName = ctx.realmName;
    const tierOf = ctx.tierOf;
    const fluidDecay = ctx.fluidDecay;

    if(typeof S === "undefined" || !S){
      console.warn('[fix-core] S 未传入，补丁跳过');
      return false;
    }
    if(!Array.isArray(pendingSys)){
      console.warn('[fix-core] pendingSys 未传入，补丁跳过');
      return false;
    }

    /* ========== 重写 advance ========== */
    ctx.setAdvance(function(hours){
      let remain = Math.round(hours * 60);
      if(remain <= 0){
        if(typeof renderAll === "function") renderAll();
        return;
      }

      const houMs = 5 * 1440;
      const weekMs = 7 * 1440;
      const monthDays = 28;
      const monthMs = monthDays * 1440;

      let lastHou = -1;
      let lastWeek = -1;

      while(remain > 0){
        const mod = S.hour * 60 + S.minute;
        const step = Math.min(
          remain,
          1440 - mod,
          houMs - S.houMin,
          weekMs - S.weekMin,
          monthMs - (S.day - 1) * 1440 - mod
        );
        const realStep = step > 0 ? step : Math.min(remain, 1);

        const nm2 = mod + realStep;
        S.totalMin += realStep;
        S.houMin += realStep;
        S.weekMin += realStep;
        remain -= realStep;

        if(nm2 >= 1440){
          S.hour = 0;
          S.minute = 0;
          S.day++;
          S.usedToday = 0;
          S.extractCount = 0;

          if(S.day > monthDays){
            S.day = 1;
            S.month++;
            if(S.month > 12){
              S.month = 1;
              S.year++;
            }
          }
        }else{
          S.hour = Math.floor(nm2 / 60);
          S.minute = nm2 % 60;
        }

        if(S.houMin >= houMs){
          S.houMin -= houMs;
          S.houIdx++;
          if(lastHou !== S.houIdx - 1){
            lastHou = S.houIdx - 1;
            const fs = (typeof fieldSum === "function") ? fieldSum() : "—";
            const rn = (typeof realmName === "function") ? realmName() : "—";
            pendingSys.push(
              "【第" + lastHou + "候结算】5日｜" + rn +
              "｜灵点 " + S.ling +
              "｜交合 " + S.unionCount +
              "｜灵田 " + fs
            );
          }
        }

        S.dayInHou = Math.min(5, Math.floor(S.houMin / 1440) + 1);

        if(S.weekMin >= weekMs){
          S.weekMin -= weekMs;
          S.weekIdx++;
          if(lastWeek !== S.weekIdx - 1){
            lastWeek = S.weekIdx - 1;
            const rn = (typeof realmName === "function") ? realmName() : "—";
            const tf = (typeof tierOf === "function") ? tierOf : function(){ return "—"; };
            const p0 = (S.plants && S.plants[0]) ? S.plants[0] : {name:"—", year:0};
            pendingSys.push(
              "【第" + lastWeek + "周简报】7日｜" + rn +
              "｜灵点 " + S.ling +
              "｜" + p0.name + " " + p0.year + "年 " + tf(p0.year)
            );
          }
        }
      }

      S.hunger = clamp(S.hunger - hours * 2.5, 0, 100);
      if(S.hunger <= 0) S.hp = clamp(S.hp - 5, 0, 100);
      if(typeof fluidDecay === "function") fluidDecay(hours);

      if(typeof renderAll === "function") renderAll();

      if(pendingSys.length > 0){
        const sysLines = pendingSys.slice();
        pendingSys.length = 0;
        const sysBox = document.getElementById('page-sys');
        if(sysBox){
          sysLines.forEach(function(l){
            const d = document.createElement('div');
            d.style.color = "#c8c45a";
            d.textContent = String(l).replace(/\{名\}/g, (S.hero && S.hero.name) || "姜沅");
            sysBox.appendChild(d);
          });
        }
      }
    });

    /* 校正 dayInHou */
    if(typeof S.houMin === "number"){
      S.dayInHou = Math.min(5, Math.floor(S.houMin / 1440) + 1);
    }

    console.log('[fix-core] 补丁已应用：advance / dayInHou / extractCount / 28日月制 / pendingSys');
    return true;
  };
})();
