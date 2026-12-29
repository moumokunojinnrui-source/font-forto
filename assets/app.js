
const SETS={MaikoFont:new Set(' 23★♥✉、。あいうおがくけこごしじすそたてでとどなにねのはひふへまみめもゃよりるれろわをんカキクケゴジスゼトプマメラリレンー何作子家対思日行見？'),HahaTegami:new Set(' 148。いえかがきくさしすただてでまりをイラン令伝保元先具前和寒年憲敬日書月様気治略続証身返送')};
document.querySelectorAll('[data-demo]').forEach(box=>{const input=box.querySelector('textarea');const out=box.querySelector('.preview');const note=box.querySelector('.missing-note');let font='MaikoFont';
const update=()=>{const text=input.value||input.placeholder;let miss=0;out.style.fontFamily=font+',sans-serif';out.innerHTML=[...text].map(ch=>{if(ch==='\n')return '<br>';if(SETS[font].has(ch))return ch.replace(/&/g,'&amp;').replace(/</g,'&lt;');miss++;return '<span class="missing" title="見本にありません">'+ch.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</span>'}).join('');
if(note)note.textContent=miss?('この字は見本にありません（'+miss+'字）。捏造せず、枠で示しています。'):'';};
input.addEventListener('input',update);
box.querySelectorAll('[data-font]').forEach(b=>b.addEventListener('click',()=>{font=b.dataset.font;input.placeholder=b.dataset.sample;update();}));
box.querySelectorAll('[data-size]').forEach(b=>b.addEventListener('click',()=>out.classList.toggle('large',b.dataset.size==='large')));update();});

// GA4: set the measurement ID here at launch (one place). Empty = never loads.
const GA_MEASUREMENT_ID='';
(function(){let consent=localStorage.getItem('analytics-consent');
function load(){if(!GA_MEASUREMENT_ID||consent!=='yes')return;const sc=document.createElement('script');sc.async=true;sc.src='https://www.googletagmanager.com/gtag/js?id='+GA_MEASUREMENT_ID;document.head.appendChild(sc);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA_MEASUREMENT_ID,{anonymize_ip:true});}
window.trackEvent=function(name){if(window.gtag)gtag('event',name);};
if(GA_MEASUREMENT_ID&&!consent){const bar=document.createElement('div');bar.className='consent';bar.innerHTML='<p>アクセス解析（Google Analytics）でCookieを使います。デモに入力した言葉は送信されません。</p><button type="button" data-yes>同意する</button><button type="button" data-no>同意しない</button>';document.body.appendChild(bar);
bar.querySelector('[data-yes]').onclick=()=>{consent='yes';localStorage.setItem('analytics-consent','yes');bar.remove();load();};
bar.querySelector('[data-no]').onclick=()=>{consent='no';localStorage.setItem('analytics-consent','no');bar.remove();};}
load();
document.querySelectorAll('.btn').forEach(a=>a.addEventListener('click',()=>window.trackEvent('cta_click')));
let demoUsed=false;document.querySelectorAll('[data-demo] textarea').forEach(t=>t.addEventListener('input',()=>{if(!demoUsed){demoUsed=true;window.trackEvent('demo_used');}}));
})();
