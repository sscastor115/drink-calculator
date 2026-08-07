
(() => {
  "use strict";

  const DATA = window.DRINK_CALCULATOR_DATA;
  const overrides = new Map();

  const $ = (id) => document.getElementById(id);

  const elements = {
    cruiseLine: $("cruiseLine"),
    packageOption: $("packageOption"),
    cruiseDays: $("cruiseDays"),
    seaDays: $("seaDays"),
    portDays: $("portDays"),
    hoursAshore: $("hoursAshore"),
    dayWarning: $("dayWarning"),
    soda: $("soda"),
    cocktails: $("cocktails"),
    beer: $("beer"),
    spirits: $("spirits"),
    wine: $("wine"),
    coffee: $("coffee"),
    specialty: $("specialty"),
    packagePrice: $("packagePrice"),
    serviceCharge: $("serviceCharge"),
    calculateButton: $("calculateButton"),
    resetPricingButton: $("resetPricingButton"),
    resetAllButton: $("resetAllButton"),
    summaryDays: $("summaryDays"),
    alacarteTotal: $("alacarteTotal"),
    alacarteDaily: $("alacarteDaily"),
    packageMetricLabel: $("packageMetricLabel"),
    packageTotal: $("packageTotal"),
    packageDaily: $("packageDaily"),
    differenceTotal: $("differenceTotal"),
    differenceText: $("differenceText"),
    recommendation: $("recommendation"),
    recommendationText: $("recommendationText"),
    tableDays: $("tableDays"),
    comparisonBody: $("comparisonBody"),
    dayPatternNote: $("dayPatternNote"),
    detailCruiseLine: $("detailCruiseLine"),
    detailPackageName: $("detailPackageName"),
    inclusions: $("inclusions"),
    defaultPrice: $("defaultPrice"),
    currentPackageValue: $("currentPackageValue"),
    packageNote: $("packageNote"),
    cruiseLineComparison: $("cruiseLineComparison")
  };

  const currency = (value) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD"
    }).format(Number(value || 0));

  const number = (input, fallback = 0) => {
    const parsed = Number(input.value);
    return Number.isFinite(parsed) ? parsed : fallback;
  };

  const selectedLineKey = () => elements.cruiseLine.value;
  const selectedPackageKey = () => elements.packageOption.value;
  const selectedLine = () => DATA.cruiseLines[selectedLineKey()];
  const selectedPackage = () => selectedLine().packages[selectedPackageKey()];
  const overrideKey = () => `${selectedLineKey()}::${selectedPackageKey()}`;

  function packageWithOverride() {
    const pkg = selectedPackage();
    const override = overrides.get(overrideKey()) || {};
    return {
      ...pkg,
      price: override.price ?? pkg.price,
      serviceCharge: override.serviceCharge ?? pkg.serviceCharge
    };
  }

  function populateCruiseLines() {
    elements.cruiseLine.innerHTML = Object.entries(DATA.cruiseLines)
      .map(([key, line]) => `<option value="${key}">${line.name}</option>`)
      .join("");
  }

  function populatePackages() {
    const line = selectedLine();
    elements.packageOption.innerHTML = Object.entries(line.packages)
      .map(([key, pkg]) => `<option value="${key}">${pkg.name}</option>`)
      .join("");
  }

  function syncEditablePricing() {
    const pkg = packageWithOverride();
    elements.packagePrice.value = Number(pkg.price || 0).toFixed(2);
    elements.serviceCharge.value = Number(pkg.serviceCharge || 0).toFixed(2);
  }

  function saveEditablePricing() {
    overrides.set(overrideKey(), {
      price: Math.max(0, number(elements.packagePrice)),
      serviceCharge: Math.max(0, number(elements.serviceCharge))
    });
  }

  function dayMix() {
    const days = Math.max(1, Math.floor(number(elements.cruiseDays, 7)));
    let sea = Math.max(0, Math.floor(number(elements.seaDays)));
    let port = Math.max(0, Math.floor(number(elements.portDays)));
    const hoursAshore = Math.min(24, Math.max(0, number(elements.hoursAshore)));

    const enteredTotal = sea + port;
    if (enteredTotal > days) {
      const scale = days / enteredTotal;
      sea = Math.round(sea * scale);
      port = Math.max(0, days - sea);
    }

    const standard = Math.max(0, days - sea - port);
    const portShipFraction = Math.max(0, Math.min(1, (24 - hoursAshore) / 24));

    if (enteredTotal !== days) {
      elements.dayWarning.hidden = false;
      elements.dayWarning.textContent =
        `Sea days plus port days equal ${enteredTotal}, while the cruise length is ${days}. ` +
        `${standard} day(s) will use the base daily average.`;
    } else {
      elements.dayWarning.hidden = true;
      elements.dayWarning.textContent = "";
    }

    return { days, sea, port, standard, hoursAshore, portShipFraction };
  }

  function quantities() {
    return {
      soda: Math.max(0, number(elements.soda)),
      cocktails: Math.max(0, number(elements.cocktails)),
      beer: Math.max(0, number(elements.beer)),
      spirits: Math.max(0, number(elements.spirits)),
      wine: Math.max(0, number(elements.wine)),
      coffee: Math.max(0, number(elements.coffee)),
      specialty: Math.max(0, number(elements.specialty))
    };
  }

  function tripDrinkTotal(baseDaily, mix) {
    return (
      baseDaily * DATA.seaDayMultiplier * mix.sea +
      baseDaily * mix.portShipFraction * mix.port +
      baseDaily * mix.standard
    );
  }

  function calculate() {
    saveEditablePricing();

    const line = selectedLine();
    const basePackage = selectedPackage();
    const pkg = packageWithOverride();
    const mix = dayMix();
    const qty = quantities();
    const totals = {};
    let alacarte = 0;

    for (const [drinkKey, baseDaily] of Object.entries(qty)) {
      const tripTotal = tripDrinkTotal(baseDaily, mix);
      const unitPrice = basePackage.prices[drinkKey] || 0;
      const itemTotal = tripTotal * unitPrice;
      totals[drinkKey] = { baseDaily, tripTotal, unitPrice, itemTotal };
      alacarte += itemTotal;
    }

    const packageResult = calculatePackagePath(basePackage, pkg, totals, alacarte, mix.days);
    renderSummary(alacarte, packageResult, mix.days);
    renderTable(basePackage, totals, alacarte, mix);
    renderPackageDetails(line, basePackage, pkg, packageResult, mix.days);
  }

  function calculatePackagePath(basePackage, pkg, totals, alacarte, days) {
    let value = 0;
    let comparisonBase = 0;
    let recommendation = "";
    let recommendationText = "";
    let metricLabel = "Package Path Total";
    let dailyText = "";

    if (basePackage.mode === "daily") {
      const packagePrice = pkg.price * days * (1 + pkg.serviceCharge / 100);
      const uncovered = Object.entries(totals).reduce((sum, [key, row]) => {
        return sum + (basePackage.covers[key] ? 0 : row.itemTotal);
      }, 0);

      value = packagePrice + uncovered;
      comparisonBase = value;
      dailyText = `${currency(value / days)} per day`;

      if (alacarte > comparisonBase) {
        recommendation = "Buy the Package";
        recommendationText = "The package path is estimated to cost less.";
      } else if (alacarte < comparisonBase) {
        recommendation = "Skip the Package";
        recommendationText = "À la carte is estimated to cost less.";
      } else {
        recommendation = "About Even";
        recommendationText = "Both options are near the same cost.";
      }
    }

    if (basePackage.mode === "included") {
      value = alacarte;
      comparisonBase = 0;
      metricLabel = "Estimated Included Value";
      dailyText = `${currency(value / days)} of estimated value per day`;
      recommendation = "Use the Included Benefit";
      recommendationText = "This estimates the drink value covered by the promotional package.";
    }

    if (basePackage.mode === "upgrade") {
      value = pkg.price;
      comparisonBase = value;
      metricLabel = "Upgrade Cost";
      dailyText = `${currency(value / days)} per cruise day`;

      const premiumOnlyValue = totals.coffee.itemTotal + totals.specialty.itemTotal;
      if (premiumOnlyValue >= value) {
        recommendation = "Upgrade May Be Worth It";
        recommendationText = "Your estimated premium beverage use approaches or exceeds the upgrade price.";
      } else {
        recommendation = "Review the Full Upgrade";
        recommendationText = "Wi-Fi, dining and premium beverages may provide value beyond drinks alone.";
      }
    }

    if (basePackage.mode === "barTab") {
      value = basePackage.credit;
      comparisonBase = value;
      metricLabel = "Total Bar Credit";
      dailyText = `${currency(pkg.price)} paid • ${currency(value)} total credit`;

      if (alacarte <= value) {
        recommendation = "Bar Tab Works";
        recommendationText = `Estimated spending fits inside the ${currency(value)} total credit.`;
      } else {
        recommendation = "Choose More Credit";
        recommendationText = `Estimated spending exceeds the ${currency(value)} total credit.`;
      }
    }

    if (basePackage.mode === "flatWine") {
      const includedWine = basePackage.wineGlasses || 0;
      const excessWine = Math.max(0, totals.wine.tripTotal - includedWine);
      const excessWineCost = excessWine * totals.wine.unitPrice;
      const nonWine = Object.entries(totals).reduce((sum, [key, row]) => {
        return sum + (key === "wine" ? 0 : row.itemTotal);
      }, 0);

      value = pkg.price + excessWineCost + nonWine;
      comparisonBase = value;
      dailyText = "Flat wine package plus uncovered drinks";

      if (alacarte > value) {
        recommendation = "Wine Package May Save";
        recommendationText = "The wine package path is estimated to cost less.";
      } else {
        recommendation = "Pay À La Carte";
        recommendationText = "The wine package path is not estimated to save money.";
      }
    }

    const difference = alacarte - comparisonBase;

    return {
      value,
      comparisonBase,
      difference,
      recommendation,
      recommendationText,
      metricLabel,
      dailyText
    };
  }

  function renderSummary(alacarte, result, days) {
    elements.summaryDays.textContent = days;
    elements.alacarteTotal.textContent = currency(alacarte);
    elements.alacarteDaily.textContent = `${currency(alacarte / days)} per day`;
    elements.packageMetricLabel.textContent = result.metricLabel;
    elements.packageTotal.textContent = currency(result.value);
    elements.packageDaily.textContent = result.dailyText;

    const difference = result.difference;
    elements.differenceTotal.textContent = currency(Math.abs(difference));

    if (result.comparisonBase === 0) {
      elements.differenceText.textContent = "Promotional value comparison";
    } else {
      const pct = alacarte > 0 ? (Math.abs(difference) / alacarte) * 100 : 0;
      elements.differenceText.textContent =
        difference >= 0
          ? `${pct.toFixed(1)}% less than à la carte`
          : `${pct.toFixed(1)}% more than à la carte`;
    }

    elements.recommendation.textContent = result.recommendation;
    elements.recommendationText.textContent = result.recommendationText;
  }

  function renderTable(basePackage, totals, alacarte, mix) {
    const rows = Object.entries(totals).map(([key, row]) => {
      const included = basePackage.covers[key]
        ? '<span class="included" aria-label="Included">✓</span>'
        : "—";

      return `
        <tr>
          <td>${DATA.drinkLabels[key]}</td>
          <td>${row.baseDaily.toFixed(1)}</td>
          <td>${row.tripTotal.toFixed(1)}</td>
          <td>${currency(row.unitPrice)}</td>
          <td class="money">${currency(row.itemTotal)}</td>
          <td>${included}</td>
        </tr>
      `;
    });

    const totalBase = Object.values(totals).reduce((sum, row) => sum + row.baseDaily, 0);
    const totalDrinks = Object.values(totals).reduce((sum, row) => sum + row.tripTotal, 0);

    rows.push(`
      <tr>
        <td>Total</td>
        <td>${totalBase.toFixed(1)}</td>
        <td>${totalDrinks.toFixed(1)}</td>
        <td>—</td>
        <td class="money">${currency(alacarte)}</td>
        <td>—</td>
      </tr>
    `);

    elements.tableDays.textContent = mix.days;
    elements.comparisonBody.innerHTML = rows.join("");
    elements.dayPatternNote.textContent =
      `Sea days: ${mix.sea} at ${DATA.seaDayMultiplier.toFixed(2)}× the base average. ` +
      `Port days: ${mix.port} using ${(mix.portShipFraction * 100).toFixed(0)}% of the base average ` +
      `after ${mix.hoursAshore.toFixed(1)} average hours ashore. Base-average days: ${mix.standard}.`;
  }

  function renderPackageDetails(line, basePackage, pkg, result, days) {
    elements.detailCruiseLine.textContent = line.name;
    elements.detailPackageName.textContent = basePackage.name;
    elements.inclusions.innerHTML = basePackage.includes
      .map((item) => `<li>${item}</li>`)
      .join("");

    if (basePackage.mode === "daily") {
      elements.defaultPrice.textContent = `${currency(basePackage.price)} per day`;
    } else if (basePackage.mode === "barTab") {
      elements.defaultPrice.textContent =
        `Pay ${currency(basePackage.price)} • Receive ${currency(basePackage.credit)}`;
    } else if (basePackage.mode === "included") {
      elements.defaultPrice.textContent = "Promotional inclusion";
    } else {
      elements.defaultPrice.textContent = `${currency(basePackage.price)} flat`;
    }

    elements.currentPackageValue.textContent = currency(result.value);

    let note = basePackage.note;
    if (basePackage.mode === "daily" && pkg.serviceCharge > 0) {
      note += ` Current calculation includes a ${pkg.serviceCharge.toFixed(2)}% service charge.`;
    }
    if (basePackage.mode === "barTab") {
      note += ` The ${currency(basePackage.bonus)} bonus is included in the displayed credit.`;
    }

    elements.packageNote.textContent = note;
  }

  function renderCruiseLineComparison() {
    const cards = Object.entries(DATA.cruiseLines).map(([lineKey, line]) => {
      const firstPackage = Object.values(line.packages)[0];
      let priceText = "";
      let tripText = "";
      let note = "";

      if (firstPackage.mode === "daily") {
        priceText = `${currency(firstPackage.price)} /day`;
        tripText = `${currency(firstPackage.price * 7)} before service charges`;
        note = "Daily package";
      } else if (firstPackage.mode === "included") {
        priceText = "Promotional inclusion";
        tripText = "No stand-alone comparison price";
        note = "Included package value";
      } else if (firstPackage.mode === "barTab") {
        priceText = `${currency(firstPackage.price)} paid`;
        tripText = `${currency(firstPackage.credit)} total credit`;
        note = "Prepaid Bar Tab";
      } else {
        priceText = `${currency(firstPackage.price)} flat`;
        tripText = "Flat-price option";
        note = firstPackage.mode === "upgrade" ? "Upgrade" : "Package";
      }

      return `
        <article class="cruise-card">
          <div class="cruise-card__line">${line.name}</div>
          <div class="cruise-card__package">${firstPackage.name}</div>
          <div class="cruise-card__price">${priceText}</div>
          <div class="cruise-card__trip">${tripText}</div>
          <div class="cruise-card__note">${note}</div>
        </article>
      `;
    });

    elements.cruiseLineComparison.innerHTML = cards.join("");
  }

  function resetPricing() {
    overrides.delete(overrideKey());
    syncEditablePricing();
    calculate();
  }

  function resetAll() {
    elements.cruiseDays.value = 7;
    elements.seaDays.value = 3;
    elements.portDays.value = 4;
    elements.hoursAshore.value = 8;
    elements.soda.value = 2;
    elements.cocktails.value = 2;
    elements.beer.value = 1;
    elements.spirits.value = 0;
    elements.wine.value = 1;
    elements.coffee.value = 1;
    elements.specialty.value = 0;
    overrides.clear();
    syncEditablePricing();
    calculate();
  }

  function attachEvents() {
    elements.cruiseLine.addEventListener("change", () => {
      populatePackages();
      syncEditablePricing();
      calculate();
    });

    elements.packageOption.addEventListener("change", () => {
      syncEditablePricing();
      calculate();
    });

    elements.calculateButton.addEventListener("click", calculate);
    elements.resetPricingButton.addEventListener("click", resetPricing);
    elements.resetAllButton.addEventListener("click", resetAll);

    [
      elements.cruiseDays,
      elements.seaDays,
      elements.portDays,
      elements.hoursAshore,
      elements.soda,
      elements.cocktails,
      elements.beer,
      elements.spirits,
      elements.wine,
      elements.coffee,
      elements.specialty,
      elements.packagePrice,
      elements.serviceCharge
    ].forEach((input) => input.addEventListener("input", calculate));
  }

  function init() {
    populateCruiseLines();
    elements.cruiseLine.value = "royal";
    populatePackages();
    elements.packageOption.value = "deluxe";
    syncEditablePricing();
    renderCruiseLineComparison();
    attachEvents();
    calculate();
  }

  window.addEventListener("DOMContentLoaded", init);
})();
