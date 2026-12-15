// SPDX-License-Identifier: GPL-3.0-only
const local=(i,zh,en)=>i.lang==="en"?en:zh;
const sum=(rows,key)=>rows.reduce((n,r)=>n+Math.max(0,Number(r[key])||0),0);
function duration(i,ms) {
  const h=Math.floor(ms/3600000),m=Math.floor(ms/60000)%60,s=Math.floor(ms/1000)%60;
  return h>0 ? h+local(i," 小时 ","h ")+m+local(i," 分","m") : m+local(i," 分 ","m ")+s+local(i," 秒","s");
}
const day=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
const formats=i=>({
  date:local(i,"趋势","Timeline"),title:local(i,"曲目","Tracks"),artist:local(i,"艺人","Artists"),album:local(i,"专辑","Albums")
});
function group(data,mode,days,by,now=new Date()) {
  const groups=new Map();
  function add(key,label,r={}) {
    const entry=groups.get(key)||{key,label,durationMs:0,plays:0};
    entry.durationMs+=Math.max(0,Number(r.durationMs)||0);
    entry.plays+=Math.max(0,Number(r.plays)||0);
    if (!entry.track && r.id) entry.track=r;
    groups.set(key,entry);
  }
  if (mode==="date" && days) {
    for(let n=days-1;n>=0;n--) {
      const d=new Date(now); d.setDate(now.getDate()-n);
      const label=day(d);add(label,label);
    }
  }
  for (const r of data) {
    let label=String(r[mode]||"–");
    if (mode==="date") {
      if (days && !groups.has(label)) continue;
      if (!days) label=label.slice(0,7);
    }
    const key=mode==="title" ? r.id||label : label;
    add(key,label,r);
  }
  return Array.from(groups.values()).sort((a,b)=>mode==="date" ? b.key.localeCompare(a.key) : b[by]-a[by]);
}

async function home(i) {
  const {mode="title",days=7,by="durationMs",offset=0}=i.data||{};
  const data=await semplice.statistics.listening({days});
  const periods=[[1,local(i,"今日","Today")],[7,local(i,"近 7 天","7 days")],[30,local(i,"近 30 天","30 days")],[0,local(i,"全部","All")]];
  const label=(name,selected)=>selected?"✓ "+name:name;
  const button=(title,change)=>({title,method:"home",data:{mode,days,by,...change}});
  const actions=periods.map(([n,v])=>button(label(v,days===n),{days:n}));
  actions.push(...Object.entries(formats(i)).map(([k,v])=>button(label(v,k===mode),{mode:k})));
  const plays=by==="plays";
  actions.push(button(plays?local(i,"按时长","By time"):local(i,"按次数","By plays"),{by:plays?"durationMs":"plays"}));
  const groups=group(data,mode,days,by);
  const max=groups.reduce((n,r)=>Math.max(r[by],n),1);
  const counts=rows=>duration(i,sum(rows,"durationMs"))+" · "+sum(rows,"plays")+local(i," 次"," plays");
  let showCovers=true;
  try {
    showCovers=(await semplice.storage.get({key:"covers"}))!==false;
    if (i.data?.toggleCovers) {
      showCovers=!showCovers;
      await semplice.storage.set({key:"covers",value:showCovers});
    }
    if (mode==="title") actions.push(button(showCovers?local(i,"隐藏封面","Hide covers"):local(i,"显示封面","Show covers"),{toggleCovers:true,offset}));
  } catch (_) {}
  const rows=groups.slice(offset,offset+50).map(r=>{
    const subtitle=[mode==="title" && r.track?.artist,counts([r])].filter(Boolean).join(" · ");
    const entry={title:r.label,subtitle,bar:r[by]/max};
    if (mode==="title" && r.track?.id) {
      entry.method="play";entry.data={id:r.track.id};
      if (showCovers) entry.image="track:"+r.track.id;
    }
    return entry;
  });
  if (offset+50<groups.length) rows.push(button(local(i,"下一页","Next page"),{offset:offset+50}));
  return {title:local(i,"听歌统计","Listening statistics"),actions,rows,
    message:data.length?counts(data):local(i,"启用后播放本地歌曲，收听记录会汇总到这里。","Play local tracks to see listening totals here.")};
}
definePlugin({home,async play(i){await semplice.player.play(i.data);return {message:local(i,"开始播放","Playing")};}});
