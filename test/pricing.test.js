const {test} = require('node:test');
const assert = require('node:assert/strict');
const {compare,rate,pattern} = require('../pricing');
global.window = {};
require('../data');
const lines = window.DRINK_CALCULATOR_DATA.cruiseLines;
function run(line,key,drinks={}, changes={}) {
  const l=lines[line], p=l.packages[key], days=changes.days ?? 1;
  return compare(p,{days,mix:[[days,1]],counts:{wine:0,...drinks},prices:l.prices,
    menuFee:l.menuFee,cap:p.cap,quantity:1,price:rate(p,days),baseCoverage:lines.ncl.packages.free.covers,...changes});
}
function near(actual,expected){assert.ok(Math.abs(actual-expected)<0.00001,actual+' vs '+expected);}
test('all 25 options have a usable eligible scenario',()=>{
  let n=0;
  for(const [line,l] of Object.entries(lines)) for(const [key,p] of Object.entries(l.packages)){
    assert.ok(Number.isFinite(run(line,key,{}, {days:7,price:rate(p,7)??42,menuFee:l.menuFee??0,eligible:true}).total)); n++;
  }
  assert.equal(n,25);
});
test('quote-required and starting products wait for positive valid actual quotes',()=>{
  for(const [l,k] of [['royal','deluxe'],['celebrity','classic'],['carnival','cheers'],['msc','premium']]){
    for(const price of [null,'','  ','oops',0,-1,Infinity]) assert.equal(run(l,k,{}, {price,menuFee:0}).total,undefined);
    assert.ok(run(l,k,{}, {price:60,menuFee:0}).total>0);
  }
});
test('Royal fees once and Celebrity caps plus overage gratuity',()=>{
  near(run('royal','deluxe',{cocktails:1},{price:60}).total,70.8);
  const r=run('celebrity','classic',{cocktails:1},{price:60,prices:{cocktails:15,wine:0}});
  near(r.cash,18);near(r.total,75.6);
});
test('Carnival standard bottles per purchase, excess wine and non-wine',()=>{
  for(const [key,count,base] of [['wine3',3,81],['wine5',5,126]]){
    const r=run('carnival',key,{wine:count*5*2+1,beer:1},{quantity:2});
    near(r.total,(2*base+13.25+8.25)*1.2);
  }
});
test('Norwegian retail, eligible fare charges and Plus incremental comparison',()=>{
  near(run('ncl','open').total,54);
  assert.equal(run('ncl','free').total,undefined);
  near(run('ncl','free',{beer:1,coffee:1},{eligible:true,days:3}).total,3*(32+6));
  near(run('ncl','free',{beer:1,coffee:1},{eligible:true,days:7,fare:true}).total,42);
  for(const days of [3,7]){
    const r=run('ncl','plus',{beer:1,coffee:1},{days,eligible:true});
    near(r.total,49.99*days);near(r.cash,6*days);
  }
  near(rate(lines.ncl.packages.plus,7,true),34.99);
});
test('Virgin prepaid principal, unused credit, free soda and optional bonus',()=>{
  const calc=(price,bonus)=>run('virgin','tab200',{soda:4,cocktails:1},{prices:{soda:lines.virgin.prices.soda,cocktails:price},bonus});
  near(calc(150,false).cash,150);near(calc(150,false).difference,-50);
  near(calc(260,false).total,260);near(calc(260,true).total,235);
});
test('daily limits evaluated separately on sea days',()=>{
  const mix=pattern(2,1,1,12,1.25);
  for(const [l,k] of [['carnival','cheers'],['msc','premium']])
    assert.match(run(l,k,{beer:13},{mix,days:2,price:70,menuFee:0}).message,/daily limit/);
});
