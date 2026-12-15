const YWG_AI=(function(){

  const K_API="ywg_api";
  const K_LORE="ywg_lore";
  const K_PROMPT="ywg_prompt";
  const K_STORY="ywg_story";

  function readJson(k,fallback){
    try{
      const raw=localStorage.getItem(k);
      if(!raw)return fallback;
      const d=JSON.parse(raw);
      return d===null?fallback:d;
    }catch(e){return fallback}
  }

  function getCfg(){return readJson(K_API,{})}

  function isReady(){
    const c=getCfg();
    return !!(c.base&&c.key&&c.model);
  }

  function pickLore(text){
    const all=readJson(K_LORE,[]);
    if(!Array.isArray(all)||all.length===0)return [];
    const hit=[];
    all.forEach(it=>{
      const keys=String(it.keys||"").split(/[,，\s]+/).filter(Boolean);
      if(keys.length===0){hit.push(it);return;}
      for(let i=0;i<keys.length;i++){
        if(text.indexOf(keys[i])>=0){hit.push(it);return;}
      }
    });
    return hit;
  }

  function buildSystem(userText){
    const prompts=readJson(K_PROMPT,[]);
    const lore=pickLore(userText);
    const parts=[];

    if(Array.isArray(prompts)&&prompts.length){
      parts.push("【行为口令】");
      prompts.forEach(p=>{if(p&&p.content)parts.push(p.content)});
    }

    if(lore.length){
      parts.push("【世界设定】");
      lore.forEach(it=>{parts.push("· "+(it.name||"条目")+"："+(it.content||""))});
    }

    parts.push("【输出要求】直接交付正文，不要解释，不要复述设定，不要写大纲。");

    return parts.join("\n\n");
  }

  function styleRef(tag){
    const arr=readJson(K_STORY,[]);
    if(!Array.isArray(arr)||arr.length===0)return "";
    const same=arr.filter(x=>x&&x.tag===tag);
    const pick=(same.length?same:arr)[0];
    return pick&&pick.content?pick.content:"";
  }

  function buildMessages(opts){
    const userText=String(opts.user||"");
    const context=String(opts.context||"");
    const tag=opts.tag||"";
    const messages=[{role:"system",content:buildSystem(userText+context)}];
    if(context)messages.push({role:"user",content:"【当前情境】\n"+context});
    const ref=styleRef(tag);
    if(ref)messages.push({role:"user",content:"【笔法参考，只学写法，不要照抄内容】\n"+ref});
    messages.push({role:"user",content:userText});
    return messages;
  }

  async function chat(opts){
    const cfg=getCfg();
    if(!cfg.base||!cfg.key||!cfg.model){
      throw new Error("接口未配置，请到设置页填写地址、密钥与模型名");
    }
    const res=await fetch(cfg.base.replace(/\/+$/,"")+"/chat/completions",{
      method:"POST",
      headers:{"Content-Type":"application/json","Authorization":"Bearer "+cfg.key},
      body:JSON.stringify({
        model:cfg.model,
        messages:buildMessages(opts),
        temperature:cfg.temp!==undefined?cfg.temp:0.9,
        max_tokens:cfg.maxtok||2048
      })
    });
    const txt=await res.text();
    if(!res.ok){
      let msg="HTTP "+res.status;
      try{const e=JSON.parse(txt);if(e.error&&e.error.message)msg+="："+e.error.message}catch(err){}
      throw new Error(msg);
    }
    let data={};
    try{data=JSON.parse(txt)}catch(e){throw new Error("返回不是合法 JSON")}
    const choice=data.choices&&data.choices[0];
    if(!choice||!choice.message)throw new Error("返回结构异常");
    return choice.message.content||"";
  }

  async function chatStream(opts,onDelta){
    const cfg=getCfg();
    if(!cfg.base||!cfg.key||!cfg.model)throw new Error("接口未配置");

    const res=await fetch(cfg.base.replace(/\/+$/,"")+"/chat/completions",{
      method:"POST",
      headers:{"Content-Type":"application/json","Authorization":"Bearer "+cfg.key},
      body:JSON.stringify({
        model:cfg.model,
        messages:buildMessages(opts),
        temperature:cfg.temp!==undefined?cfg.temp:0.9,
        max_tokens:cfg.maxtok||2048,
        stream:true
      })
    });

    if(!res.ok){
      const t=await res.text();
      throw new Error("HTTP "+res.status+"："+t.slice(0,200));
    }

    const reader=res.body.getReader();
    const decoder=new TextDecoder("utf-8");
    let buf="";
    let full="";

    while(true){
      const {done,value}=await reader.read();
      if(done)break;
      buf+=decoder.decode(value,{stream:true});
      const lines=buf.split("\n");
      buf=lines.pop();
      for(const line of lines){
        const s=line.trim();
        if(!s||!s.startsWith("data:"))continue;
        const payload=s.slice(5).trim();
        if(payload==="[DONE]")continue;
        try{
          const j=JSON.parse(payload);
          const d=j.choices&&j.choices[0]&&j.choices[0].delta;
          if(d&&d.content){
            full+=d.content;
            if(onDelta)onDelta(d.content,full);
          }
        }catch(e){}
      }
    }
    return full;
  }

  function countHan(text){
    const m=String(text||"").match(/[\u4e00-\u9fa5]/g);
    return m?m.length:0;
  }

  async function chatWithMin(opts,minChars,onDelta){
    let full=await chatStream(opts,onDelta);
    let guard=0;
    while(countHan(full)<minChars&&guard<3){
      guard++;
      const need=minChars-countHan(full);
      const more=await chatStream({
        tag:opts.tag,
        context:opts.context,
        user:"上一段只写了"+countHan(full)+"字，还差"+need+"字。从断掉的地方往后接着写，不要重写已经写过的内容，不要重复同一句换说法，只往后推进。"
      },(d,f)=>{
        if(onDelta)onDelta(d,full+"\n"+f);
      });
      full=full+"\n"+more;
    }
    return full;
  }

  return {isReady,chat,chatStream,chatWithMin,buildSystem,buildMessages,pickLore,styleRef,getCfg,countHan};
})();
