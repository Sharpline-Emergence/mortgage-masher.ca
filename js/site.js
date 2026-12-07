/* MortgageMasher.ca — shared script */
(function(){
  // Mobile menu
  var t=document.querySelector('.nav-toggle'),n=document.querySelector('.main-nav');
  if(t&&n)t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o);});
  // Footer year
  document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear();});
})();

/* ---------- Lender cards ---------- */
(function(){
  var grid=document.getElementById('lenderGrid');
  if(!grid||!window.LENDERS)return;
  var LABELS={'buying':'Buying','renewing':'Renewing','refinancing':'Refinancing','self-employed':'Self-employed','first-time':'First-time buyers'};
  function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function card(l){
    var hasUrl=l.url&&l.url.trim()!=='';
    var btn=hasUrl
      ?'<a class="btn" href="'+esc(l.url)+'" target="_blank" rel="sponsored noopener">'+esc(l.cta||'Check rates')+' →</a><p class="fine">Opens '+esc(l.name)+"'s site · affiliate link</p>"
      :'<span class="btn" aria-disabled="true">Coming soon</span>';
    return '<article class="lender'+(l.placeholder?' placeholder':'')+'" data-best="'+esc((l.bestFor||[]).join(' '))+'">'+
      '<div class="lender-top"><h3>'+esc(l.name)+'</h3><span class="type">'+esc(l.type)+'</span></div>'+
      '<div class="tags">'+(l.bestFor||[]).map(function(b){return '<span class="tag">'+esc(LABELS[b]||b)+'</span>';}).join('')+'</div>'+
      '<ul>'+(l.highlights||[]).map(function(h){return '<li>'+esc(h)+'</li>';}).join('')+'</ul>'+
      (l.note?'<p class="note">“'+esc(l.note)+'”</p>':'')+btn+'</article>';
  }
  var LIVE=window.LENDERS.filter(function(l){return !l.hidden;});
  // Hide filter chips that have no visible lenders
  document.querySelectorAll('.chip').forEach(function(c){
    var f=c.dataset.filter;
    if(f!=='all'&&!LIVE.some(function(l){return (l.bestFor||[]).indexOf(f)>-1;}))c.hidden=true;
  });
  function render(f){
    var list=LIVE.filter(function(l){return f==='all'||(l.bestFor||[]).indexOf(f)>-1;});
    grid.innerHTML=list.length?list.map(card).join(''):'<p>No lenders listed for this yet.</p>';
  }
  document.querySelectorAll('.chip').forEach(function(c){
    c.addEventListener('click',function(){
      document.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed','false');});
      c.setAttribute('aria-pressed','true');render(c.dataset.filter);
    });
  });
  render('all');
})();

/* ---------- Canadian mortgage calculator ---------- */
(function(){
  var form=document.getElementById('calcForm');
  if(!form)return;
  function v(id){return parseFloat(document.getElementById(id).value)||0;}
  function money(n,c){return '$'+n.toLocaleString('en-CA',{minimumFractionDigits:c?2:0,maximumFractionDigits:c?2:0});}
  function minDown(p){if(p>=1500000)return p*0.20;if(p<=500000)return p*0.05;return 25000+(p-500000)*0.10;}
  function cmhcRate(pct){if(pct>=20)return 0;if(pct>=15)return 0.028;if(pct>=10)return 0.031;return 0.04;}
  var PER={'monthly':12,'semi-monthly':24,'bi-weekly':26,'acc-bi-weekly':26,'weekly':52};
  var LBL={'monthly':'Monthly','semi-monthly':'Semi-monthly','bi-weekly':'Bi-weekly','acc-bi-weekly':'Accelerated bi-weekly','weekly':'Weekly'};

  function syncPct(){var p=v('price');if(p>0)document.getElementById('downPct').value=(v('down')/p*100).toFixed(1);}
  function syncAmt(){document.getElementById('down').value=Math.round(v('price')*v('downPct')/100);}
  document.getElementById('down').addEventListener('input',function(){syncPct();calc();});
  document.getElementById('downPct').addEventListener('input',function(){syncAmt();calc();});
  document.getElementById('price').addEventListener('input',function(){syncAmt();calc();});
  ['rate','amort','freq'].forEach(function(id){document.getElementById(id).addEventListener('input',calc);});
  form.addEventListener('submit',function(e){e.preventDefault();calc();});

  function calc(){
    var price=v('price'),down=v('down'),rate=v('rate'),years=parseInt(document.getElementById('amort').value,10),freq=document.getElementById('freq').value;
    var note=document.getElementById('calcNote');
    note.className='calc-note';
    if(price<=0||down>=price){show(null);note.textContent='Enter a home price and a down payment smaller than the price.';note.className='calc-note warn';return;}
    var pct=down/price*100,need=minDown(price);
    if(down<need-0.5){show(null);note.innerHTML='The minimum down payment on a '+money(price)+' home is <strong>'+money(need)+'</strong> ('+(need/price*100).toFixed(1)+'%).';note.className='calc-note warn';return;}
    var insured=pct<20;
    var premRate=insured?cmhcRate(pct)+(years>25?0.002:0):0;
    var loan=price-down,prem=loan*premRate,principal=loan+prem;
    var j=rate/100/2,mEff=Math.pow(1+j,1/6)-1; // semi-annual compounding (Interest Act)
    var monthly=rate===0?principal/(years*12):principal*mEff/(1-Math.pow(1+mEff,-years*12));
    var n=PER[freq],pay,totalInt,payoffYears=years;
    if(freq==='acc-bi-weekly'){
      pay=monthly/2;
      var r=Math.pow(1+mEff,12/26)-1,bal=principal,k=0,paid=0;
      while(bal>0.005&&k<26*years){var i=bal*r;var p=Math.min(pay,bal+i);bal=bal+i-p;paid+=p;k++;}
      totalInt=paid-principal;payoffYears=k/26;
    }else{
      var rp=Math.pow(1+mEff,12/n)-1;
      pay=rate===0?principal/(years*n):principal*rp/(1-Math.pow(1+rp,-years*n));
      totalInt=pay*years*n-principal;
    }
    show({pay:pay,label:LBL[freq],down:down,downPct:pct,loan:loan,prem:prem,principal:principal,totalInt:totalInt,payoffYears:payoffYears});
    var msg;
    if(insured&&years>25)msg='30-year amortization on an insured mortgage is only available to first-time buyers and buyers of newly built homes. Includes the 0.20% premium surcharge.';
    else if(insured)msg='Under 20% down, mortgage default insurance applies. The '+(premRate*100).toFixed(2)+'% premium ('+money(prem)+') is added to your mortgage.';
    else if(price>=1500000)msg='Homes $1.5 million and up need at least 20% down and can\'t be insured.';
    else msg='20%+ down: no mortgage default insurance. Lenders may still price uninsured mortgages a little higher.';
    if(freq==='acc-bi-weekly')msg+=' Accelerated bi-weekly pays it off in about '+payoffYears.toFixed(1)+' years.';
    note.textContent=msg;
  }
  function show(r){
    document.getElementById('outPay').textContent=r?money(r.pay,true):'—';
    document.getElementById('outLabel').textContent=r?r.label+' payment':'Payment';
    document.getElementById('outDown').textContent=r?money(r.down)+' ('+r.downPct.toFixed(1).replace(/\.0$/,'')+'%)':'—';
    document.getElementById('outLoan').textContent=r?money(r.loan):'—';
    document.getElementById('outPrem').textContent=r?money(r.prem):'—';
    document.getElementById('outPrincipal').textContent=r?money(r.principal):'—';
    document.getElementById('outInt').textContent=r?money(r.totalInt):'—';
  }
  calc();
})();
