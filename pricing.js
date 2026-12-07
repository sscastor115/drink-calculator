/* Shared cash-flow model for the browser and Node regression suite. */
const Pricing = (() => {
  const alcohol = ['wine', 'cocktails', 'beer', 'spirits'];
  function numeric(value, minimum = 0) {
    if (value == null || String(value).trim() === '') return null;
    const n = Number(value);
    return Number.isFinite(n) && n >= minimum ? n : null;
  }
  function rate(pkg, days, prepaidService = false) {
    if (pkg.mode === 'upgrade' && prepaidService) return pkg.price - 15;
    if (pkg.mode === 'included') return days < 6 ? 32 : 28.5;
    return pkg.price;
  }
  function pattern(days, sea, port, hours, multiplier) {
    const scale = Math.min(1, days / (sea + port || 1));
    return [[sea * scale, multiplier], [port * scale, 1 - hours / 24],
      [Math.max(0, days - (sea + port) * scale), 1]];
  }
  function compare(pkg, input) {
    const {days, mix, counts, prices, fare, eligible, bonus} = input;
    const fail = message => ({message});
    if (!Number.isInteger(days) || days < 1 || !mix) return fail('Enter a valid trip length and day pattern.');
    const fee = numeric(input.menuFee);
    if (fee === null) return fail('Confirm the à la carte beverage gratuity, including zero if already included.');
    const factor = 1 + fee / 100;
    const weight = mix.reduce((sum, [n, scale]) => sum + n * scale, 0);
    const rows = {};
    let cash = 0, uncovered = 0, dailyAlcohol = 0;
    for (const [key, raw] of Object.entries(counts)) {
      const n = numeric(raw), price = numeric(prices[key]);
      if (n === null || (n > 0 && price === null)) return fail('Enter a valid quantity and menu estimate for each drink consumed.');
      const units = n * weight;
      // For Plus, both paths start with the same paid Free at Sea booking.
      const alreadyCovered = pkg.mode === 'upgrade' && input.baseCoverage?.[key];
      const cost = alreadyCovered ? 0 : units * (price || 0) * factor;
      rows[key] = {units, cost};
      cash += cost;
      if (alcohol.includes(key)) dailyAlcohol += n;
      if (!pkg.covers[key]) uncovered += cost;
      else if (alcohol.includes(key) && pkg.cap && n > 0) {
        const cap = numeric(input.cap, 0.01);
        if (cap === null) return fail('Enter the per-drink ceiling for this sailing.');
        if (price > cap) {
          if (pkg.limit === 15 && pkg.cap === 20 && ['beer','cocktails'].includes(key))
            return fail('Confirm above-ceiling beer or cocktail treatment before comparing.');
          uncovered += units * (pkg.limit === 15 ? price * 0.75 : price - cap) * factor;
        }
      }
    }
    const pending = message => ({cash, rows, message});
    if (pkg.limit && mix.some(([n, scale]) => n > 0 && dailyAlcohol * scale > pkg.limit))
      return pending('Estimated alcohol exceeds the daily limit of ' + pkg.limit + '. Adjust the day pattern or quantities.');
    if (['included','upgrade'].includes(pkg.mode) && (!eligible || days < 2))
      return pending('Confirm an eligible Free at Sea booking of at least two nights.');
    if (pkg.name === 'Unlimited Pop Package' && days <= 2) return pending('Standalone soda requires more than two days.');
    const price = fare ? 0 : numeric(input.price, 0.01);
    if (price === null) return pending('Enter the regular price quoted for your sailing.');
    let purchase, total;
    if (pkg.mode === 'barTab') {
      purchase = price;
      const excluded = rows.other?.cost || 0;
      total = price + excluded + Math.max(0, cash - excluded - price - (bonus ? pkg.bonus : 0));
    } else if (pkg.mode === 'flatWine') {
      const quantity = numeric(input.quantity, 1);
      if (!Number.isInteger(quantity)) return pending('Enter a whole number of wine packages.');
      purchase = price * quantity * (1 + pkg.serviceCharge / 100);
      total = purchase + uncovered + Math.max(0, rows.wine.units - pkg.wineGlasses * quantity) * (numeric(prices.wine) || 0) * factor;
    } else {
      purchase = price * days * (1 + pkg.serviceCharge / 100);
      total = purchase + uncovered;
    }
    return {rows, cash, purchase, total, difference: Math.round((cash - total) * 100) / 100};
  }
  return {numeric, rate, pattern, compare};
})();
if (typeof module !== 'undefined') module.exports = Pricing;
