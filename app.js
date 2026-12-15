'use strict';
const $=id=>document.getElementById(id);
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const amt=x=>'NT$ '+Math.round(x).toLocaleString('zh-TW');
const sourceExtras={
bali:[['印尼觀光局：寺廟與 Kecak','https://www.indonesia.travel/id/en/travel-ideas/heritage/6-must-visit-temples-in-bali-to-experience-bliss']],
punta:[['多明尼加觀光局：Saona','https://www.godominicanrepublic.com/things-to-do/isla-saona']],
greece:[['希臘觀光局：米洛斯','https://www.visitgreece.gr/en/islands/Cicladi/Milos'],['希臘觀光局：聖托里尼','https://www.visitgreece.gr/en/islands/cyclades/santorini']]
};
const models={
bali:[8,9,16000,4600,1300,14000,'接送、兩次包車、SPA 與景點'],
maldives:[6,0,26000,18000,0,25000,'含餐房價；接駁與額外活動另列，水飛可能更高'],
punta:[7,0,62000,13000,0,24000,'全包房價；外食、接駁、船遊與轉機住宿預留'],
mauritius:[7,7,54000,8000,1800,30000,'包車／租車、帆船、門票；空中遊覽按實際加'],
greece:[10,10,38000,5600,2300,36000,'國內線、渡輪、島內接駁與船遊'],
italy:[12,12,35000,6400,2600,45000,'火車、局部租車、停車、纜車與門票'],
nz:[12,12,40000,5300,2600,44000,'異地租還車、油費、遊船和觀星；直升機另加'],
iceland:[10,10,46000,7900,2850,49000,'租車、油費、溫泉與一般景點；冰川嚮導另看'],
argentina:[13,13,72000,4900,2100,65000,'國內段、巴士及冰川／海峽遊船；額外長程中轉另加'],
'south-africa':[11,7,45000,9950,1900,35000,'住宿均攤已含 3 晚 Safari Lodge；交通、航段與接送另列']
};
const icons={
hills:'<circle cx="154" cy="18" r="11" fill="#f5c78f"/><path d="M0 53 43 36 82 51 114 19 145 46 180 34 220 48V70H0Z" fill="#fff0cd" opacity=".48"/><path d="M0 56 58 47 94 62 135 40 177 58 220 51V70H0Z" fill="#fff0cd" opacity=".4"/>',
waves:'<circle cx="155" cy="22" r="12" fill="#f5c78f"/><path d="M0 44Q55 31 110 44T220 44V70H0Z" fill="#fff0cd" opacity=".40"/><path d="M0 60Q55 45 110 60T220 60V70H0Z" fill="#fff0cd" opacity=".65"/>',
palms:'<circle cx="153" cy="22" r="13" fill="#f5c78f"/><path d="M0 59Q95 38 220 58V70H0Z" fill="#fff0cd" opacity=".5"/><path d="M48 57q10-11 11-29m0 0q-15-14-28 0m28 0q7-17 22-9m-22 9q18-3 26 9" fill="none" stroke="#fff0cd" stroke-width="3"/>',
sun:'<circle cx="154" cy="22" r="15" fill="#f5c78f"/><path d="M0 53Q94 31 220 56V70H0Z" fill="#fff0cd" opacity=".45"/><path d="M55 56V34m-24 0q25-20 48 0z" fill="#fff0cd" stroke="#fff0cd" stroke-width="3"/>'
};
let type='全部', current=trips[0];
function renderCards(){
 $('cards').innerHTML=trips.filter(t=>type==='全部'||type===t.type).map(t=>'<button class="card" aria-controls="itinerary" aria-current="'+(t.id===current.id)+'" data-trip="'+t.id+'" style="--tone:'+t.color+'"><svg class="mini" viewBox="0 0 220 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+icons[t.icon]+'</svg><span class="card-body"><strong>'+esc(t.n)+'</strong><small>'+t.days+' 天 · '+t.cost+' 萬</small></span></button>').join('');
 for(const el of $('filters').querySelectorAll('button'))el.setAttribute('aria-pressed',String(el.textContent===type));
}
function ticketCards(items,short=false){
 return '<ul class="ticket-list'+(short?' ticket-inline':'')+'">'+items.map(([,name,price,tip,url,language,fx])=>'<li><strong>'+esc(name)+'</strong><span class="ticket-price">'+esc(price)+'</span>'+(fx?'<span class="ticket-twd" data-fx-code="'+esc(fx[0])+'" data-fx-amounts="'+esc(fx[1].join(','))+'">'+esc(ticketConversions(fx[0],fx[1]))+'</span>':'')+'<p>'+esc(tip)+'</p><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">官方來源（'+esc(language)+'）<span class="sr-only">：'+esc(name)+'</span></a></li>').join('')+'</ul>';
}
function show(id,focus=false){
 const t=trips.find(t=>t.id===id);if(!t)return;current=t;
 if(type!=='全部'&&type!==t.type)type='全部';renderCards();
 const facts=[['推薦月份',t.season],['雙人總預算',t.cost+' 萬'],['單人機票',amtText(t.flight)],['雙人住宿／晚',amtText(t.room)]];
 const fees=ticketGuide[t.id], local=tripCurrencies[t.id];
 const zhRefs=chineseSources[t.id]??[];
 const diaries=window.HONEYMOON_FIELD_GUIDE?.main[t.id]??[];
 const diaryLinks=diaries.length?'<h4>中文遊記與攻略</h4><ul>'+diaries.map(([label,url])=>'<li><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a></li>').join('')+'</ul><p class="note">遊記用來參考走法；實際營運、票價和接駁以官方為準。</p>':'';
 const readerLinks=zhRefs.length?'<h4>官方中文導覽</h4><ul>'+zhRefs.map(([label,url])=>'<li><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a></li>').join('')+'</ul>':'';
 const daily=t.plan.map((raw,i)=>{
   const [stay,title,copy]=raw.split('｜');
   const [fine,places,sources]=fieldNotes[t.id][i].split('|');
   const maps=places?places.split(';').map(place=>['地圖：'+(zhMaps[place]??place),'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(place)]):[];
   const refs=sources?sources.split(',').map(code=>official[code]):[];
   const nav=(rows=>rows.map(([label,url])=>'<a class="day-link" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>').join(''));
   const day='D'+(i+1);
   const dayFees=fees.filter(([days])=>days.includes(i+1));
   return '<div class="day" id="'+esc(t.id)+'-d'+(i+1)+'"><div class="tag">'+day+'</div><div><h4>'+esc(title)+'<small>住宿地／移動：'+esc(stay)+'</small></h4><p>'+esc(copy)+'</p>'+(maps.length?'<nav aria-label="'+day+' Google Maps" class="day-links">'+nav(maps)+'</nav>':'')+'<details class="day-more"><summary aria-label="'+day+' '+esc(title)+'：當天細節與連結">當天細節'+(nav?'與連結':'')+'</summary><p>'+esc(fine)+'</p>'+(refs.length?'<nav aria-label="'+day+' 官方連結" class="day-links">'+nav(refs)+'</nav>':'')+(dayFees.length?'<p class="local-ticket-title"><strong>票價與預約</strong></p>'+ticketCards(dayFees,true):'')+'</details></div></div>';
 }).join('');
 const links=[...t.links,...(sourceExtras[t.id]??[])].map(([label,url])=>'<li><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a></li>').join('');
 $('itinerary').innerHTML='<div class="route-head"><span class="eyebrow">'+esc(t.en)+' / '+esc(t.type)+'</span><h2>'+esc(t.n)+' · '+t.days+' 天</h2><p>'+esc(t.pitch)+'</p><p class="path">'+esc(t.route)+'</p><p><a href="#ticket-guide" class="ticket-jump">看這條路線的票價與預約</a></p><div class="fact-grid">'+facts.map(([a,b])=>'<div class="fact"><small>'+esc(a)+'</small><b>'+esc(b)+'</b></div>').join('')+'</div>'+exchangeMarkup(local)+'</div><div class="it-grid"><div class="daily"><div class="daily-top"><h3>每天怎麼走</h3><button type="button" class="toggle-days" id="toggleDays">展開全部</button></div><p class="daily-tip">地圖連結用來定位，票價、班次與開放時間以官方頁為準。</p>'+daily+'</div><aside class="sidebar"><h3>訂房與出發前</h3><h4>下訂前先確認</h4><p>'+esc(tripAudit[t.id])+'</p><h4>先訂什麼</h4><p>'+esc(t.book)+'</p><h4>住哪個區</h4><p>'+esc(t.stay)+'</p><h4>怎麼吃</h4><p>'+esc(t.eat)+' 雙人每日：'+esc(amtText(t.food))+'。</p><h4>交通、天候與備案</h4><p>'+esc(t.check)+'</p><section id="ticket-guide" class="ticket-guide"><h4>票價與預約（繁中）</h4><p class="note">查詢：'+ticketChecked+'。以當地幣別及一般成人為主；2027 實際票價、票種和開放狀態請以官方為準。這些費用供估算，不會自動加到下方試算。</p>'+ticketCards(fees)+readerLinks+'</section>'+diaryLinks+'<h4>其他官方查詢</h4><ul>'+links+'</ul><p><a href="#budget" id="jumpCalc">算這條路線的預算</a></p></aside></div>';
 bindExchange(t.id);
 $('jumpCalc').addEventListener('click',()=>setBudget(t.id));
 const toggler=$('toggleDays'), entries=[...$('itinerary').querySelectorAll('.day-more')];
 const sync=()=>{toggler.textContent=entries.every(el=>el.open)?'收合全部':'展開全部';};
 toggler.addEventListener('click',()=>{const open=!entries.every(el=>el.open); entries.forEach(el=>el.open=open); sync();});
 entries.forEach(el=>el.addEventListener('toggle',sync));
 if(focus){history.replaceState(null,'','#'+t.id);$('itinerary').focus({preventScroll:true});$('itinerary').scrollIntoView();}
}
function amtText(x){return /^\d/.test(x)?'NT$ '+x:x}
function setBudget(id){
 const m=models[id];if(!m)return;
 $('dest').value=id;
 ['nights','foodDays','flight','room','food','extra'].forEach((key,i)=>$(key).value=m[i]);
 $('calcNote').textContent='其他花費預留：'+m[6]+'。';calc();
}
function calc(){
 const v=id=>Math.max(0,$(id).valueAsNumber||0);
 const base=2*v('flight')+v('nights')*v('room')+v('foodDays')*v('food')+v('extra');
 const total=Math.round(base*($('buffer').checked?1.1:1));
 $('sum').textContent=amt(total);$('per').textContent='平均每人 '+amt(total/2);
}
$('filters').innerHTML=['全部','海島放空','歐洲慢遊','公路自駕','一生一次'].map(x=>'<button type="button" aria-pressed="false">'+x+'</button>').join('');
$('filters').addEventListener('click',e=>{if(e.target.matches('button')){type=e.target.textContent;renderCards();}});
$('cards').addEventListener('click',e=>{const b=e.target.closest('[data-trip]');if(b)show(b.dataset.trip,true)});
$('rows').innerHTML=trips.map(t=>'<tr><td><a href="#'+t.id+'" data-trip="'+t.id+'">'+esc(t.n)+'</a></td><td>'+t.days+' 天</td><td>'+esc(t.season)+'</td><td>'+esc(t.cost)+' 萬</td><td>'+esc(amtText(t.flight))+'</td><td>'+esc(amtText(t.room))+'</td><td>'+esc(amtText(t.food))+'</td><td data-fx-quote="'+esc(tripCurrencies[t.id])+'">'+esc(exchangeLine(tripCurrencies[t.id]).split('；')[0])+'</td></tr>').join('');
$('rows').addEventListener('click',e=>{const a=e.target.closest('[data-trip]');if(a){e.preventDefault();show(a.dataset.trip,true);}});
$('dest').innerHTML=trips.map(t=>'<option value="'+t.id+'">'+esc(t.n)+'</option>').join('');
$('dest').addEventListener('change',e=>setBudget(e.target.value));
$('calc').addEventListener('input',calc);
$('calc').addEventListener('submit',e=>e.preventDefault());
const deep=trips.find(t=>'#'+t.id===location.hash);
show(deep?.id??'bali',!!deep);setBudget(deep?.id??'bali');
window.addEventListener('hashchange',()=>{const match=trips.find(t=>'#'+t.id===location.hash);if(match)show(match.id,true);});

loadExchange();
