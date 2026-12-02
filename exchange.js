'use strict';
const tripCurrencies={bali:'IDR',maldives:'MVR',punta:'DOP',mauritius:'MUR',greece:'EUR',italy:'EUR',nz:'NZD',iceland:'ISK',argentina:'ARS','south-africa':'ZAR'};
const currencyNames={IDR:'印尼盾',MVR:'馬爾地夫盧菲亞',DOP:'多明尼加披索',MUR:'模里西斯盧比',EUR:'歐元',NZD:'紐西蘭元',ISK:'冰島克朗',ARS:'阿根廷披索',ZAR:'南非蘭特',USD:'美元'};
const quoteUnits={IDR:1000,ARS:100,ISK:100};
const quoteSource={open:['Rates By Exchange Rate API','https://www.exchangerate-api.com'],snapshot:['Currency API（備用快照）','https://github.com/fawazahmed0/exchange-api']};
// CC0 備用快照。原始方向為 1 TWD 可換多少外幣。
const snapshotRates={IDR:557.86892949,MVR:0.4686631,DOP:1.84762851,MUR:1.43331116,EUR:0.027952491,NZD:0.055963563,ISK:3.82932991,ARS:49.11026969,ZAR:0.52979628,USD:0.030358681};
let exchangeQuote={date:'2026/12/01',source:'snapshot',rates:Object.fromEntries(Object.entries(snapshotRates).map(([code,value])=>[code,1/value]))};
const fxFmt=new Intl.NumberFormat('zh-TW',{maximumFractionDigits:3});
const fxTwd=new Intl.NumberFormat('zh-TW',{maximumFractionDigits:0});
function localToTwd(amount,code){return amount*exchangeQuote.rates[code];}
function exchangeLine(code){
  const n=quoteUnits[code]??1;
  return fxFmt.format(n)+' '+code+' ≈ NT$ '+fxFmt.format(localToTwd(n,code))+'；NT$ 1 ≈ '+fxFmt.format(1/exchangeQuote.rates[code])+' '+code;
}
function ticketConversions(code,amounts){
  return '約 '+amounts.map(value=>'NT$ '+fxTwd.format(localToTwd(value,code))).join('／');
}
function exchangeMarkup(code){
  return '<section class="fx-box" aria-labelledby="fx-heading"><h3 id="fx-heading">當地幣與台幣換算</h3><div class="fx-lines" id="fx-lines"></div><div class="fx-controls"><label for="fx-amount">輸入金額<input id="fx-amount" type="number" inputmode="decimal" min="0" step="any" value="'+(quoteUnits[code]??1)+'"></label><label for="fx-currency">幣別<select id="fx-currency"><option value="'+code+'">'+currencyNames[code]+'（'+code+'）</option><option value="USD">美元（USD）</option><option value="TWD">新台幣（TWD）</option></select></label><output id="fx-result" aria-live="polite" for="fx-amount fx-currency"></output></div><p class="note" id="fx-source"></p></section>';
}
function bindExchange(tripId){
  const local=tripCurrencies[tripId], amount=$('fx-amount'),select=$('fx-currency');
  const repaint=()=>{
    const n=amount.valueAsNumber, from=select.value;
    if(!Number.isFinite(n)||n<0){$('fx-result').textContent='輸入有效金額即可換算';return;}
    $('fx-result').textContent=from==='TWD'?'約 '+fxFmt.format(n/exchangeQuote.rates[local])+' '+local:'約 NT$ '+fxTwd.format(localToTwd(n,from));
  };
  amount.addEventListener('input',repaint);select.addEventListener('change',repaint);
  paintExchange(tripId);repaint();
}
function paintExchange(tripId){
  const local=tripCurrencies[tripId], lines=$('fx-lines'), source=$('fx-source'), amount=$('fx-amount'), select=$('fx-currency');
  if(lines&&source){
    lines.innerHTML='<p><strong>'+currencyNames[local]+'</strong> '+exchangeLine(local)+'</p><p><strong>美元報價參考</strong> '+exchangeLine('USD')+'</p>';
    const [who,url]=quoteSource[exchangeQuote.source];
    source.innerHTML='匯率日期 '+exchangeQuote.date+' · <a href="'+url+'" target="_blank" rel="noopener noreferrer">'+who+'</a>。只供預算估算，不是現鈔或刷卡成交價，不含手續費。';
  }
  if(amount&&select&&Number.isFinite(amount.valueAsNumber)&&amount.valueAsNumber>=0){
    const n=amount.valueAsNumber,from=select.value;
    $('fx-result').textContent=from==='TWD'?'約 '+fxFmt.format(n/exchangeQuote.rates[local])+' '+local:'約 NT$ '+fxTwd.format(localToTwd(n,from));
  }
  document.querySelectorAll('[data-fx-quote]').forEach(el=>{el.textContent=exchangeLine(el.dataset.fxQuote).split('；')[0];});
  document.querySelectorAll('[data-fx-code]').forEach(el=>{
    el.textContent=ticketConversions(el.dataset.fxCode,el.dataset.fxAmounts.split(',').map(Number));
  });
}
async function loadExchange(){
  const key='together.exchange.v1', url='https://open.er-api.com/v6/latest/USD';
  const numbers=x=>Object.keys(currencyNames).every(code=>Number.isFinite(x?.[code])&&x[code]>0&&x[code]<1000);
  const use=x=>{
    if(x?.source==='open'&&Number.isFinite(x.until)&&/^\d{4}\/\d{2}\/\d{2}$/.test(x.date)&&numbers(x.rates)){
      exchangeQuote=x;paintExchange(current.id);return true;
    }
    return false;
  };
  let cached;try{cached=JSON.parse(localStorage.getItem(key));}catch{}
  if(cached?.until>Date.now()&&use(cached))return;
  try{
    const response=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8500)});
    if(!response.ok)return;
    const data=await response.json();
    if(data.result!=='success'||data.base_code!=='USD'||!Number.isFinite(data.rates?.TWD)||!Number.isFinite(data.time_last_update_unix)||!Number.isFinite(data.time_next_update_unix))return;
    const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(data.time_last_update_unix*1000));
    const p=k=>date.find(x=>x.type===k)?.value;
    const next={date:[p('year'),p('month'),p('day')].join('/'),source:'open',until:data.time_next_update_unix*1000,rates:Object.fromEntries(Object.keys(currencyNames).map(code=>[code,data.rates.TWD/data.rates[code]]))};
    if(use(next))try{localStorage.setItem(key,JSON.stringify(next));}catch{}
  }catch{}
}
