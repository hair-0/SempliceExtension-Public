// SPDX-License-Identifier: GPL-3.0-only
const local=(i,zh,en)=>i.lang==="en"?en:zh;
const action=(title,method,data)=>({title,method,data});
const number=v=>Math.max(0,Number(v)||0);
const money=v=>"$"+Number(v).toFixed(4);
async function home(i) {
  const {days=30,mode="model"}=i.data||{};
  const data=await semplice.statistics.ai({days});
  const totals=new Map();
  let spent=0,unknown=0,calls=0,failures=0;
  for (const r of data) {
    const name=r[mode]||"–",n=number(r.calls)||1;
    const bucket=totals.get(name)||{name,n:0,tokens:0,ms:0,cost:0,unknown:0,failed:0};
    bucket.n+=n;calls+=n;
    bucket.tokens+=number(r.tokens);
    bucket.ms+=number(r.durationMs);
    const bad=r.success===false?n:number(r.failures);
    bucket.failed+=bad;failures+=bad;
    if (r.cost==null || Number(r.cost)<0) {unknown+=n;bucket.unknown+=n;}
    else {spent+=number(r.cost);bucket.cost+=number(r.cost);}
    totals.set(name,bucket);
  }
  const rows=[...totals.values()].sort((a,b)=>b.n-a.n).map(t=>({
    title:t.name,bar:t.n/Math.max(calls,1),
    subtitle:[t.n+local(i," 次"," calls"),t.failed+local(i," 次失败"," failed"),t.tokens+" tokens",
      (t.ms/1000).toFixed(1)+"s",money(t.cost)+(t.unknown?" + ?":"")].join(" · ")
  }));
  const periods=[[7,local(i,"近 7 天","7 days")],[30,local(i,"近 30 天","30 days")],[0,local(i,"全部","All")]];
  const actions=periods.map(([d,name])=>action((days===d?"✓ ":"")+name,"home",{days:d,mode}));
  actions.push(action(mode==="model"?local(i,"按功能","Group by task"):local(i,"按模型","Group by model"),"home",{days,mode:mode==="model"?"task":"model"}),
    action(local(i,"预算与单价","Budget & rates"),"settings"),action(local(i,"修改记录","History"),"history"));
  let message=calls+local(i," 次调用 · 失败 "," calls · Failed ")+failures+local(i," · 已知费用估算 "," · Estimated known cost ")+money(spent);
  if (unknown) message+=local(i," · 费用未知 "," · Cost unknown for ")+unknown;
  return {title:local(i,"AI 统计","AI statistics"),rows,actions,message};
}
async function settings(i) {
  const prefs=await semplice.statistics.configure({});
  return {title:local(i,"预算与单价","Budget & rates"),fields:[
    {key:"budget",label:local(i,"每月预算 USD · 0 关闭","Monthly budget USD · 0 disables"),value:String(prefs.budget||0)},
    {key:"prices",label:local(i,"每百万 tokens 的单价 JSON","Prices per million tokens · JSON"),value:prefs.prices||"{}"}
  ],actions:[action(local(i,"保存","Save"),"save")],rows:[]};
}
async function save(i) {
  const budget=Number(i.fields?.budget),prices=i.fields?.prices||"{}";
  const list=JSON.parse(prices);
  if (!Number.isFinite(budget) || budget<0 || typeof list!=="object" || !list || Array.isArray(list)) throw Error("INVALID");
  await semplice.statistics.configure({budget,prices});
  return home(i);
}
async function history(i) {
  const entries=await semplice.statistics.history({});
  const rows=entries.map(r=>({title:r.title,subtitle:[r.detail,r.time?new Date(r.time).toISOString().slice(0,16).replace("T"," "):""].filter(Boolean).join(" · "),
    actions:[action(local(i,"查看与撤销","Review & undo"),"confirm",r)]}));
  return {title:local(i,"修改记录","History"),rows};
}
function confirm(i) {
  return {title:local(i,"撤销这次修改？","Undo this change?"),rows:[{title:i.data.title,subtitle:i.data.detail}],
    actions:[action(local(i,"撤销","Undo"),"undo",{id:i.data.id}),action(local(i,"取消","Cancel"),"history")]};
}
definePlugin({home,settings,save,history,confirm,async undo(i){await semplice.statistics.undo({id:i.data.id});return history(i);}});
