(() => {
  'use strict';
  const data = window.DRINK_CALCULATOR_DATA;
  const $ = id => document.getElementById(id);
  const money = value => value == null ? '—' : value.toLocaleString('en-US', {style:'currency', currency:'USD'});
  const lines = data.cruiseLines, keys = Object.keys(data.drinkLabels);
  const selection = {}, settings = {}, menus = {};
  const lineKey = () => $('cruiseLine').value;
  const selected = line => selection[line] || Object.keys(lines[line].packages)[0];
  const packageFor = line => lines[line].packages[selected(line)];
  const state = line => settings[line + '/' + selected(line)] ||= {};
  const menu = line => menus[line] ||= {...lines[line].prices, fee:lines[line].menuFee};
  const days = () => Pricing.numeric($('cruiseDays').value, 1);
  const unit = p => p.mode === 'flatWine' ? 'per bottle package' : p.mode === 'barTab' ? 'prepaid' : 'per person per day';
  const fareAllowed = (line, p) => (line === 'celebrity' && selected(line) !== 'zero') ||
    (line === 'msc' && selected(line) === 'premium') || p.mode === 'included';
  const sources = {
    royal:'https://www.royalcaribbean.com/booked/beverage-packages',
    celebrity:'https://www.celebritycruises.com/faqs/while-on-board',
    carnival:'https://www.carnival.com/drink-packages',
    ncl:'https://www.ncl.com/cruise-deals/free-at-sea',
    msc:'https://www.msccruisesusa.com/onboard/dining/drinks-packages',
    virgin:'https://www.virginvoyages.com/cruise-deals/bar-tab-offer'
  };
  function sync() {
    const line = lineKey(), p = packageFor(line), s = state(line), m = menu(line);
    $('packageOption').replaceChildren(...Object.entries(lines[line].packages).map(([id,v]) => new Option(v.name,id)));
    $('packageOption').value = selected(line);
    $('priceLabel').textContent = 'Regular price in USD, ' + unit(p);
    $('packagePrice').value = s.price ?? Pricing.rate(p,days(),s.prepaid) ?? '';
    $('packagePrice').disabled = ['included','upgrade','barTab'].includes(p.mode) || !!s.fare;
    $('serviceCharge').textContent = p.serviceCharge + '% added to the package purchase' +
      (line === 'msc' ? ' (gratuity included).' : '.');
    $('bonusField').hidden = !(p.bonus > 0);
    $('bonusField').lastChild.textContent = ' Include standard ' + money(p.bonus) + ' pre-purchase bonus';
    $('fareField').hidden = !fareAllowed(line,p);
    $('eligibleField').hidden = !['included','upgrade'].includes(p.mode);
    $('prepaidField').hidden = p.mode !== 'upgrade';
    $('quantityField').hidden = p.mode !== 'flatWine';
    $('capField').hidden = !p.cap;
    for (const key of ['fare','bonus','eligible','prepaid']) $(key).checked = !!s[key];
    $('quantity').value = s.quantity ?? 1;
    $('cap').value = s.cap ?? p.cap ?? '';
    $('menuFee').value = m.fee ?? '';
    for (const k of keys) {
      $('menu-'+k).value = m[k] ?? '';
      $('menu-'+k).disabled = line === 'virgin' && ['soda','juice'].includes(k);
    }
  }
  function result(line) {
    const p = packageFor(line), s = state(line), m = menu(line);
    const d = days(), sea = Pricing.numeric($('seaDays').value), port = Pricing.numeric($('portDays').value),
      hours = Pricing.numeric($('hoursAshore').value);
    const mix = sea !== null && port !== null && hours !== null && hours <= 24 ?
      Pricing.pattern(d,sea,port,hours,data.seaDayMultiplier) : null;
    return Pricing.compare(p,{days:d,mix,counts:Object.fromEntries(keys.map(k=>[k,$(k).value])),prices:m,menuFee:m.fee,
      baseCoverage:lines.ncl.packages.free.covers,price:s.price ?? Pricing.rate(p,d,s.prepaid),cap:s.cap ?? p.cap,quantity:s.quantity ?? 1,
      eligible:s.eligible,bonus:s.bonus,fare:fareAllowed(line,p) && s.fare});
  }
  function render() {
    const line = lineKey(), p = packageFor(line), r = result(line), d = days(), m = menu(line);
    $('summaryDays').textContent = $('tableDays').textContent = d ?? '—';
    $('alacarteTotal').textContent = money(r.cash);
    $('alacarteDaily').textContent = r.cash == null ? '' : money(r.cash/d)+' per day';
    $('packageTotal').textContent = money(r.total);
    $('packageDaily').textContent = r.total == null ? '' : money(r.total/d)+' per day';
    $('differenceTotal').textContent = r.total == null ? '—' : money(Math.abs(r.difference));
    $('differenceText').textContent = r.total == null ? '' : r.difference >= 0 ? 'Saved with package' : 'Extra cost with package';
    $('recommendation').textContent = r.message ? 'More information needed' : r.difference > 0 ? 'Package costs less' : r.difference < 0 ? 'À la carte costs less' : 'Same cash cost';
    $('recommendationText').textContent = r.message || 'Based on your beverage estimates.';
    $('detailCruiseLine').textContent = lines[line].name;
    $('detailPackageName').textContent = p.name;
    const base = Pricing.rate(p,d);
    $('defaultPrice').textContent = base != null ? money(base)+' '+unit(p) : p.from ? 'From '+money(p.from)+' pre-cruise' : 'Sailing quote required';
    $('currentPackageValue').textContent = money(r.purchase);
    $('inclusions').replaceChildren(...p.includes.map(item=>{const li=document.createElement('li');li.textContent=item;return li;}));
    const notes = {
      royal:'Use eligible café drinks only. Licensed Starbucks is excluded. Confirm any applicable ceiling.',
      celebrity:'Check fare inclusions and the serving ceiling for your departure region.',
      carnival:'Use eligible onboard venues and chargeable days. Select the regular sailing quote for your age and purchase channel.',
      ncl:'Use standard adult non-Hawaii terms. Exclude unverified premium-brand discounts. The $45 Open Bar rate is onboard only.',
      msc:'Use the qualifying menu and venues for your ship. Confirm a regular quote and any item-specific supplements before comparing.',
      virgin:'Ordinary soda and non-pressed juice are fare-included.'
    };
    $('packageNote').textContent = notes[line] + ' ' + (p.limit ? 'Daily alcohol limit: '+p.limit+'. ' : '') +
      (p.mode==='flatWine' ? 'Five estimated glasses per bottle. ' : '') +
      (p.mode==='upgrade' ? 'Increment over an existing Free at Sea booking. Compare only additional purchases; value Wi-Fi, dining and prepaid daily charges separately. ' : '') +
      (p.mode==='barTab' ? 'Unused prepaid and bonus credit expires. ' : '');
    const link=document.createElement('a'); link.href=sources[line]; link.textContent='Official package terms'; $('packageNote').append(link);
    $('comparisonBody').replaceChildren(...keys.map(k=>{
      const tr=document.createElement('tr');
      const row=r.rows?.[k];
      for(const value of [data.drinkLabels[k],$(k).value,row?.units.toFixed(1) ?? '—',money(Pricing.numeric(m[k])),money(row?.cost),p.mode==='barTab' && k!=='other'?'Credit':p.covers[k]?'Within terms':'—']){
        const td=document.createElement('td');td.textContent=value;tr.append(td);
      } return tr;
    }));
    const sum=Number($('seaDays').value)+Number($('portDays').value);
    $('dayWarning').hidden=sum===d;
    $('dayWarning').textContent=sum>d?'Day counts scaled proportionally to cruise length.':'Unassigned days use the base average.';
    $('dayPatternNote').textContent='Trip quantities reflect your sea days and hours ashore. Cash totals include the entered beverage gratuity.';
    $('cruiseLineComparison').replaceChildren(...Object.entries(lines).map(([id,l])=>{
      const card=document.createElement('article');card.className='cruise-card';
      const other=result(id);
      for(const [cls,label] of [['line',l.name],['package',packageFor(id).name],['price',money(other.total)],['trip',(d ?? '—')+' days · '+(other.message || 'estimated cash paid')]]){
        const el=document.createElement('div');el.className='cruise-card__'+cls;el.textContent=label;card.append(el);
      } return card;
    }));
  }
  for(const k of keys){
    const wrap=document.createElement('div');wrap.className='compact-input';
    const label=document.createElement('label'), field=document.createElement('input');
    field.id='menu-'+k;field.type='number';field.min='0';field.step='0.01';
    label.htmlFor=field.id;label.textContent=data.drinkLabels[k];wrap.append(label,field);$('menu').append(wrap);
  }
  $('cruiseLine').replaceChildren(...Object.entries(lines).map(([k,l])=>new Option(l.name,k)));
  document.querySelector('.controls').addEventListener('input',({target:t})=>{
    const line=lineKey(), s=state(line);
    if(t.id==='cruiseLine' || t.id==='packageOption'){
      if(t.id==='packageOption') selection[line]=t.value;
      sync();
    } else if(t.id==='packagePrice') s.price=t.value;
    else if(t.id==='menuFee') menu(line).fee=t.value;
    else if(t.id.startsWith('menu-')) menu(line)[t.id.slice(5)]=t.value;
    else if(['fare','eligible','bonus','prepaid'].includes(t.id)){s[t.id]=t.checked;sync();}
    else if(['quantity','cap'].includes(t.id)) s[t.id]=t.value;
    else if(t.id==='cruiseDays' && packageFor(line).mode==='included') sync();
    render();
  });
  $('calculateButton').onclick=render;
  $('resetPricingButton').onclick=()=>{delete settings[lineKey()+'/'+selected(lineKey())];sync();render();};
  $('resetAllButton').onclick=()=>{
    for(const obj of [selection,settings,menus]) for(const key of Object.keys(obj)) delete obj[key];
    for(const id of ['cruiseDays','seaDays','portDays','hoursAshore',...keys]) $(id).value=$(id).defaultValue;
    $('cruiseLine').selectedIndex=0;sync();render();
  };
  sync();render();
})();
