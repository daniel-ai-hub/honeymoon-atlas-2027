(() => {
"use strict";
const $=id=>document.getElementById(id);
const all=window.HONEYMOON_ROUTES_20261215;
if(!Array.isArray(all)||all.length!==91||!window.HONEYMOON_FIELD){$("detail").textContent="暫時讀不到行程，請重新整理這一頁。";return;}
const field=window.HONEYMOON_FIELD;
const byId=new Map(all.map(x=>[x.id,x])), esc=v=>String(v??"").replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]));
const nk=v=>String(v).toLocaleLowerCase("zh-TW").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const b=x=>!x.low?"future":x.alt?"other":"club", bLabel={future:"公告／整修",other:"其他全包飯店",club:"Club Med"};
const baseIncluded="Club Med 主線住宿方案通常含客房、三餐、指定酒水／點心、排程內團體運動及表演。";
const skiIncluded="冬季選明列滑雪的方案才按入住日含雪票及團體課。法國常見 7 晚方案為週一到週六雪票、週一到週五團課；短住、課程程度與開始日重新核對。";
const baseExtra="機票、機場車／船、未列酒品、SPA 療程、私人課、裝備租借、水肺及村外自費團不自動含。官網另可售住宿＋接送或含機票套裝；與住宿單訂分開核對。";
const init=$("detail").innerHTML, btns=[...document.querySelectorAll("[data-continent]")];
const search=new Map(all.map(x=>[x.id,nk([x.name,x.nation,x.continent,x.kind,x.near,x.access,x.play,x.inc[0],bLabel[b(x)],x.daysN+"天",x.out].join(" "))]));
const money=x=>"NT$"+x.toLocaleString("zh-TW");const state={continent:"全部",nation:"",chosen:null,phase:"全部",filter:all};
const opt=(name,value=name)=>"<option value=\""+esc(value)+"\">"+esc(name)+"</option>";
const link=(title,u)=>/^https:\/\//.test(u||"")?"<a href=\""+esc(u)+"\" target=\"_blank\" rel=\"noopener noreferrer\">"+esc(title)+"</a>":"";
const no=()=>{const empty=state.continent==="大洋洲"||state.continent==="南極洲";$("detail").innerHTML=empty?"<h2>"+esc(state.continent)+"目前沒有條目</h2><p>這次沒有查到可列入本指南的飯店。可用洲別按鈕回其他區域。</p>":state.filter.length?init:"<h2>找不到符合條件的飯店</h2><p>試著把品牌改為全部，或清掉搜尋關鍵字。</p>";};
function htmlDays(x,phase){return x.days.map(([a,c,n,d],i)=>{
 if(phase==="村內"&&d!=="村內")return "";
 return "<article class=\"day day-jump\" id=\"r"+x.id+"-d"+(i+1)+"\"><time>第 "+(i+1)+" 天</time><div><strong>"+esc(a)+"</strong>"+(phase!=="住哪裡"?field.render(x,i,[a,c,n,d],link,esc):"")+"</div><div class=\"sleep\">"+esc(n)+"<br><span class=\"badge\">"+esc(d)+"</span></div></article>";
}).join("");}
function render(){
 const x=byId.get(state.chosen);
 if(!x){no();return;}
 const exact=x.inc, isLocal=x.group==="中國短假支線", usual=!x.alt&&!isLocal&&Boolean(x.low);
 const isOpen=Boolean(x.low), outside=x.days.filter(y=>!["台灣","機上／轉機飯店"].includes(y[2])).length-x.core;
 const vv=x.sample?"<p class=\"muted\">"+esc(x.sample)+"</p>":"";
 const note=x.ski?"<p class=\"callout\">這套用冬季滑雪來排。"+(x.summer?"若夏季開村，可把滑雪日換成健行、山村與園區活動，雪票團課不適用。":"夏季開村與活動另查，不假設全年營運。")+"</p>":"";
 const inactive=isOpen?"":"<p class=\"callout\">這間不先當可訂飯店。每天仍有行程，度假村段先住附近正常營業的住宿，等官方開放再換。下方未承諾館內福利和價格。</p>";
 const dists=x.id===52?"<p class=\"callout\">Columbus Isle 有指定航段／入退房週的訂位條件，先取得可訂整套，再依實際航班前後挪邁阿密住宿；不用硬卡每晚。</p>":"";
 const bundle=x.id===63?"<p class=\"callout\"><strong>整組報價，不可拆訂。</strong> 範例是 4 晚海岸＋2 晚 Vikela；先拿到包含住宿、遊獵及跨段接駁的雙人整組報價，再訂機票。海岸單訂不含 Vikela。</p>":"";
 const cost=x.id===63?"<strong class=\"price\">需取得整組報價</strong>":isOpen?"<strong class=\"price\">"+money(x.low*1000)+"–"+money(x.high*1000).replace("NT$","")+"／雙人晚</strong> <span class=\"small\">規劃估算，不是訂房報價</span>":"<strong class=\"price\">未列可訂房價</strong>";
 $("detail").innerHTML="<header id=\"r"+x.id+"\"><p class=\"kicker\">"+esc(x.continent+" / "+x.nation+" / "+bLabel[b(x)])+"</p><h2 tabindex=\"-1\" id=\"resortTitle\">"+esc(x.name)+"</h2><div class=\"tags\"><span>"+x.daysN+" 天</span><span>"+(isOpen?("全包段 "+x.core+" 晚"):"附近替代住宿")+"</span><span>"+esc(x.out)+"</span></div><p>"+cost+"</p>"+vv+"<p>"+esc(x.pick)+"</p>"+inactive+dists+note+bundle+"</header>"+
 "<div class=\"boxrow\"><div class=\"box\"><h3>怎麼到</h3><p>"+esc(x.access)+"</p></div><div class=\"box\"><h3>附近去哪</h3><p>"+esc(x.near)+"</p></div></div>"+
 "<h3>飯店包了什麼</h3><div class=\"boxrow\"><div class=\"box\"><h3>"+(isOpen?"通常／所列方案包含":"目前狀態")+"</h3><p>"+esc((usual?baseIncluded+(x.ski?skiIncluded:"")+" ":"")+exact[0])+"</p></div><div class=\"box\"><h3>"+(isOpen?"另付或必須確認":"未開放如何安排")+"</h3><p>"+esc(exact[1]+(usual?" "+baseExtra:""))+"</p></div></div>"+
 "<p class=\"summary\">"+[link("官方含項／開放條款",exact[2]),link("飯店官網／價格入口",x.link),link("Google 地圖",x.map),link("當地官方旅遊資訊",x.tour)].filter(Boolean).join(" · ")+"</p>"+
 field.reading(x,link)+"<h3>每天去哪、住哪</h3><div class=\"tabs screen\" aria-label=\"行程顯示方式\">"+["全部","住哪裡","村內"].map(p=>"<button type=\"button\" data-phase=\""+p+"\" "+(!isOpen&&p==="村內"?"disabled ":"")+"aria-pressed=\""+(state.phase===p)+"\">"+p+"</button>").join("")+"</div><div id=\"daily\">"+htmlDays(x,state.phase)+"</div>"+
 "<div class=\"tabs screen\" style=\"margin-top:1rem\">"+(isOpen&&x.id!==63?"<button class=\"btn primary\" type=\"button\" data-calc=\""+x.id+"\" data-other=\""+outside+"\">用這間飯店試算</button>":"")+"<button type=\"button\" data-print>列印這套行程</button><a class=\"btn\" href=\"#pick\">回到選單</a></div>";
}
function choices(){
 const continent=state.continent, full=all.filter(x=>continent==="全部"||x.continent===continent);
 const countries=[...new Set(full.map(x=>x.nation))].sort((a,d)=>a.localeCompare(d,"zh-TW"));
 if(!countries.includes(state.nation))state.nation="";
 $("country").innerHTML=opt("所有國家","")+countries.map(x=>opt(x)).join("");$("country").value=state.nation;
 const query=nk($("query").value.trim()).split(/\s+/).filter(Boolean), brand=$("brand").value;
 state.filter=full.filter(x=>(!state.nation||x.nation===state.nation)&&(!brand||brand===b(x))&&(!$("outside").value||$("outside").value===x.out)&&(!$("limit").value||(x.low&&x.low<=Number($("limit").value)))&&query.every(q=>search.get(x.id).includes(q)));
 if(state.chosen&&!state.filter.some(x=>x.id===state.chosen)){state.chosen=null;state.phase="全部";if(/^#r\d+$/.test(location.hash))history.replaceState(null,"","#pick");}
 $("resort").innerHTML=opt("請挑一間","")+state.filter.map(x=>opt((state.nation?"":x.nation+"｜")+x.name+"（"+x.daysN+" 天）",x.id)).join("");
 $("resort").value=state.chosen?String(state.chosen):"";$("resort").disabled=!state.filter.length;
 for(const e of btns)e.setAttribute("aria-pressed",String(e.dataset.continent===continent));
 $("matches").textContent=state.filter.length?"符合 "+state.filter.length+" 筆｜挑一間即開啟行程":"此篩選沒有飯店";
 render();
}
function openResort(id,fromHash=false,focus=true){
 const x=byId.get(+id);if(!x)return;
 if(fromHash){state.continent=x.continent;state.nation=x.nation;$("brand").value="";$("query").value="";$("limit").value="";$("outside").value="";}
 state.chosen=x.id;state.phase="全部";choices();
 if(!fromHash)history.replaceState(null,"","#r"+x.id);
 if(focus)requestAnimationFrame(()=>{$("resortTitle")?.focus({preventScroll:true});$("panel").scrollIntoView({block:"start"});});
}
$("continents").addEventListener("click",e=>{
 const q=e.target.closest("[data-continent]");if(!q)return;
 state.continent=q.dataset.continent;state.nation="";state.phase="全部";
 state.chosen=null;$("query").value="";$("brand").value="";
 if(/^#r\d+$/.test(location.hash))history.replaceState(null,"","#pick");
 choices();
});
$("country").addEventListener("change",()=>{state.nation=$("country").value;choices();});
$("brand").addEventListener("change",choices);
$("outside").addEventListener("change",choices);
$("limit").addEventListener("change",choices);
$("query").addEventListener("input",choices);
$("resort").addEventListener("change",()=>{if(!$("resort").value){state.chosen=null;state.phase="全部";history.replaceState(null,"","#pick");render();}else openResort($("resort").value);});
function hash(){const m=location.hash.match(/^#r(\d+)$/);if(m)openResort(+m[1],true); }
window.addEventListener("hashchange",hash);
$("panel").addEventListener("click",e=>{
 const t=e.target.closest("button");if(!t)return;
 const x=byId.get(state.chosen);if(!x)return;
 if(t.dataset.phase){
 state.phase=t.dataset.phase;
 for(const p of $("panel").querySelectorAll("[data-phase]"))p.setAttribute("aria-pressed",String(p.dataset.phase===state.phase));
 $("daily").innerHTML=htmlDays(x,state.phase);return;
 }
 if(t.matches("[data-print]")){state.phase="全部";$("daily").innerHTML=htmlDays(x,"全部");for(const p of $("panel").querySelectorAll("[data-phase]"))p.setAttribute("aria-pressed",String(p.dataset.phase==="全部"));window.print();return;}
 if(t.dataset.calc){$("chosen").textContent=x.name;$("stayN").value=x.core;$("lo").value=x.low*1000;$("hi").value=x.high*1000;$("nonN").value=t.dataset.other;
 calc();location.hash="budget";}
});
const nn=(k,max=9999999)=>Math.max(0,Math.min(max,Math.round(Number($(k).value)||0)));
function calc(){const nights=nn("stayN",40),[low,high]=[nn("lo"),nn("hi")].sort((a,c)=>a-c),o=nn("nonN",40)*nn("nonRate")+2*nn("f")+nn("p");
 $("estimate").textContent=money(nights*low+o)+"–"+money(nights*high+o).replace("NT$","");
 const missing=[!$("nonRate").value&&nn("nonN")?"一般住宿":null,!$("f").value?"機票":null,!$("p").value?"額外支出":null].filter(Boolean);
 $("unfilled").textContent=missing.length?"未填不會計入："+missing.join("、")+(missing.length?"（已含或不用可填 0）。":""):"已計入雙人住宿、來回機票與填入的額外支出。";
}
$("sum").addEventListener("submit",e=>e.preventDefault());$("sum").addEventListener("input",calc);
choices();hash();calc();
})();