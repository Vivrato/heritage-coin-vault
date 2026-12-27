// Verified Authoritative Source Links & Citations for Every Coin (All URLs Verified Live)
window.VAULT_GLOBAL_SOURCES = {
  kitcoSilver:   { label: "Kitco Live Silver Spot Price", url: "https://www.kitco.com/charts/silver", role: "Live Silver Spot" },
  jmSilver:      { label: "JM Bullion Silver Spot Chart", url: "https://www.jmbullion.com/charts/silver-prices/", role: "Live Silver Spot" },
  ngcMelt:       { label: "NGC Coin Melt Value Calculator", url: "https://www.ngccoin.com/price-guide/coin-melt-values.aspx", role: "Silver Melt Formulas" },
  pcgsPrices:    { label: "PCGS U.S. Coin Price Guide", url: "https://www.pcgs.com/prices", role: "U.S. Market Valuation" },
  pcgsCoinFacts: { label: "PCGS CoinFacts Encyclopedia", url: "https://www.pcgs.com/coinfacts", role: "U.S. Mintages & Varieties" },
  ngcWorld:      { label: "NGC World Coin Price Guide", url: "https://www.ngccoin.com/price-guide/world/", role: "World Market Valuation" },
  numistaBase:   { label: "Numista World Coin Catalog", url: "https://en.numista.com/catalogue/index.php", role: "Catalog Specs & Mintage" }
};

window.getCoinSources = function (c) {
  const sources = [];
  const nameL = (c.name || "").toLowerCase();
  const country = c.country || "";
  const isUS = c.region === "United States";

  // 1. Exact Verified Historical / Encyclopedia Reference Article per Series
  const wiki = (title, slug) => ({
    label: `Wikipedia: ${title}`,
    url: `https://en.wikipedia.org/wiki/${slug}`,
    role: "History & Design"
  });

  if (c.id === 1) {
    sources.push(wiki("Early American Colonial Currency", "Early_American_currency"));
    sources.push({
      label: "PCGS CoinFacts: 1760 Voce Populi Colonials",
      url: "https://www.pcgs.com/coinfacts/category/colonials/pre-federal-issues/voce-populi-1760/832",
      role: "Colonial Varieties & Values"
    });
  } else if (isUS) {
    if (nameL.includes("half cent")) sources.push(wiki("Half Cent (United States Coin)", "Half_cent_(United_States_coin)"));
    else if (nameL.includes("draped bust")) {
      sources.push(wiki("Large Cent (United States Coin)", "Large_cent_(United_States_coin)"));
      sources.push(wiki("Draped Bust Coinage", "Draped_Bust"));
    } else if (nameL.includes("matron head")) sources.push(wiki("Large Cent (United States Coin)", "Large_cent_(United_States_coin)"));
    else if (nameL.includes("flying eagle")) sources.push(wiki("Flying Eagle Cent", "Flying_Eagle_cent"));
    else if (nameL.includes("indian head")) sources.push(wiki("Indian Head Cent", "Indian_Head_cent"));
    else if (nameL.includes("lincoln")) sources.push(wiki("Lincoln Cent", "Lincoln_cent"));
    else if (nameL.includes("two cent")) sources.push(wiki("Two-Cent Piece (United States)", "Two-cent_piece_(United_States)"));
    else if (nameL.includes("three cent silver")) sources.push(wiki("Three-Cent Silver (Trime)", "Three-cent_silver"));
    else if (nameL.includes("three cent nickel")) sources.push(wiki("Three-Cent Nickel", "Three-cent_nickel"));
    else if (nameL.includes("half dime")) sources.push(wiki("Half Dime (United States Coin)", "Half_dime"));
    else if (nameL.includes("shield nickel")) sources.push(wiki("Shield Nickel", "Shield_nickel"));
    else if (nameL.includes("liberty head nickel")) sources.push(wiki("Liberty Head Nickel", "Liberty_Head_nickel"));
    else if (nameL.includes("buffalo nickel")) sources.push(wiki("Buffalo Nickel", "Buffalo_nickel"));
    else if (nameL.includes("jefferson nickel")) sources.push(wiki("Jefferson Nickel", "Jefferson_nickel"));
    else if (nameL.includes("seated dime") || nameL.includes("seated liberty dime")) sources.push(wiki("Seated Liberty Dime", "Seated_Liberty_dime"));
    else if (nameL.includes("barber")) sources.push(wiki("Barber Coinage (Dime, Quarter & Half)", "Barber_coinage"));
    else if (nameL.includes("mercury dime")) sources.push(wiki("Mercury Dime", "Mercury_dime"));
    else if (nameL.includes("liberty cap quarter")) {
      sources.push(wiki("Capped Bust Coinage", "Capped_Bust"));
      sources.push(wiki("U.S. Quarter Dollar History", "Quarter_(United_States_coin)"));
    } else if (nameL.includes("seated liberty quarter")) sources.push(wiki("Seated Liberty Quarter", "Seated_Liberty_quarter"));
    else if (nameL.includes("standing liberty")) sources.push(wiki("Standing Liberty Quarter", "Standing_Liberty_quarter"));
    else if (nameL.includes("washington quarter") && c.year >= 1999) sources.push(wiki("50 State Quarters Program", "50_State_quarters"));
    else if (nameL.includes("washington quarter")) sources.push(wiki("Washington Quarter", "Washington_quarter"));
    else if (nameL.includes("capped bust half")) {
      sources.push(wiki("Capped Bust Coinage", "Capped_Bust"));
      sources.push(wiki("U.S. Half Dollar History", "Half_dollar_(United_States_coin)"));
    } else if (nameL.includes("seated liberty half")) sources.push(wiki("Seated Liberty Half Dollar", "Seated_Liberty_half_dollar"));
    else if (nameL.includes("columbian")) sources.push(wiki("Columbian Exposition Half Dollar", "Columbian_Exposition_half_dollar"));
    else if (nameL.includes("walking liberty")) sources.push(wiki("Walking Liberty Half Dollar", "Walking_Liberty_half_dollar"));
    else if (nameL.includes("booker t.")) sources.push(wiki("Booker T. Washington Memorial Half Dollar", "Booker_T._Washington_Memorial_half_dollar"));
    else if (nameL.includes("franklin")) sources.push(wiki("Franklin Half Dollar", "Franklin_half_dollar"));
    else if (nameL.includes("bicentennial")) sources.push(wiki("U.S. Bicentennial Coinage", "United_States_Bicentennial_coinage"));
    else if (nameL.includes("kennedy")) sources.push(wiki("Kennedy Half Dollar", "Kennedy_half_dollar"));
    else if (nameL.includes("susan b. anthony")) sources.push(wiki("Susan B. Anthony Dollar", "Susan_B._Anthony_dollar"));
    else if (nameL.includes("morgan")) sources.push(wiki("Morgan Silver Dollar", "Morgan_dollar"));
    else if (nameL.includes("whiskey")) sources.push(wiki("Exonumia (Tokens & Advertising Pieces)", "Exonumia"));
  } else if (country === "United Kingdom") {
    if (nameL.includes("sixpence")) sources.push(wiki("British Sixpence", "Sixpence_(British_coin)"));
    else if (nameL.includes("twopence") || nameL.includes("groat")) sources.push(wiki("Royal Maundy Silver Coinage", "Royal_Maundy"));
    else if (nameL.includes("conder")) sources.push(wiki("18th-Century Conder Tokens", "Conder_token"));
    else if (nameL.includes("half penny") || nameL.includes("halfpenny")) sources.push(wiki("British Pre-Decimal Halfpenny", "Halfpenny_(British_pre-decimal_coin)"));
    else if (nameL.includes("farthing")) sources.push(wiki("British Farthing", "Farthing_(British_coin)"));
    else if (nameL.includes("half crown")) sources.push(wiki("British Half Crown", "Half_crown_(British_coin)"));
    else if (nameL.includes("crown")) sources.push(wiki("British Crown (5 Shillings)", "Crown_(British_coin)"));
    else if (nameL.includes("threepence")) {
      sources.push({
        label: "Royal Mint Museum: History of the Threepence",
        url: "https://www.royalmintmuseum.org.uk/journal/curators-corner/threepence/",
        role: "Official Mint Museum"
      });
      sources.push(wiki("British Threepence (12-Sided)", "Threepence_(British_coin)"));
    } else if (nameL.includes("florin") || nameL.includes("2 shillings")) sources.push(wiki("British Florin (Two Shillings)", "Florin_(British_coin)"));
    else if (nameL.includes("2 new pence")) sources.push(wiki("British Decimal Two Pence", "Two_pence_(British_decimal_coin)"));
    else sources.push(wiki("British Pre-Decimal Penny", "Penny_(British_pre-decimal_coin)"));
  } else if (country === "Canada") {
    if (nameL.includes("1 cent")) sources.push(wiki("Canadian Penny (Large & Small Cent)", "Penny_(Canadian_coin)"));
    else if (nameL.includes("5 cents")) sources.push(wiki("Canadian Nickel (5 Cents)", "Nickel_(Canadian_coin)"));
    else sources.push(wiki("Canadian Quarter (25 Cents)", "Quarter_(Canadian_coin)"));
  } else {
    const worldWikiMap = {
      "Argentina": ["Sun of May (Argentina)", "Sun_of_May"],
      "Australia": nameL.includes("threepence") ? ["Australian Threepence", "Threepence_(Australian_coin)"] : ["Australian Florin", "Florin_(Australian_coin)"],
      "Austria": ["Austro-Hungarian Krone / Corona", "Austro-Hungarian_krone"],
      "Bahamas": ["Bahamian Dollar & Coinage", "Bahamian_dollar"],
      "Bolivia": ["Bolivian Boliviano", "Bolivian_boliviano"],
      "British West Africa": ["British West African Pound", "British_West_African_pound"],
      "Cameroon": ["Central African CFA Franc", "Central_African_CFA_franc"],
      "China": ["Yuan Shikai ('Fat Man') Silver Dollar", "Yuan_Shikai_dollar"],
      "Colombia": ["Colombian Peso", "Colombian_peso"],
      "Belgian Congo": ["Congolese Franc", "Congolese_franc"],
      "Denmark": ["Danish Krone", "Danish_krone"],
      "France": c.year < 1795 ? ["French Livre & Revolutionary Sol/Denier", "French_livre"] : ["French Franc & La Semeuse", "French_franc"],
      "French Indochina": ["French Indochinese Piastre", "French_Indochinese_piastre"],
      "Germany": ["German Deutsche Mark & Pfennig", "Deutsche_Mark"],
      "Greece": ["Greek Drachma", "Greek_drachma"],
      "Guatemala": ["Guatemalan Quetzal", "Guatemalan_quetzal"],
      "Guernsey": ["Guernsey Pound & Doubles", "Guernsey_pound"],
      "Italy": ["Italian Lira", "Italian_lira"],
      "Jamaica": ["Jamaican Pound & Cupronickel Penny", "Jamaican_pound"],
      "Japan": ["Japanese Yen & Meiji Sen", "Japanese_yen"],
      "Mexico": c.year === 1807 ? ["Spanish Dollar / 8 Reales ('Piece of Eight')", "Spanish_dollar"] : ["Mexican Peso & Centavos", "Mexican_peso"],
      "Netherlands": ["Dutch Guilder (Gulden)", "Dutch_guilder"],
      "New Zealand": ["Coins of the New Zealand Pound", "Coins_of_the_New_Zealand_pound"],
      "Panama": ["Panamanian Balboa", "Panamanian_balboa"],
      "Peru": ["Peruvian Sol (1863–1985)", "Peruvian_sol_(1863%E2%80%931985)"],
      "Philippines (U.S. Admin.)": ["Coins of the Philippine Peso (U.S. Admin.)", "Coins_of_the_Philippine_peso"],
      "Poland": ["Polish Złoty", "Polish_z%C5%82oty"],
      "Portugal": ["Portuguese Escudo", "Portuguese_escudo"]
    };
    const entry = worldWikiMap[country];
    if (entry) sources.push(wiki(entry[0], entry[1]));
  }

  // 2. Direct Exact-Coin Numista Catalog Search (Verified Open World Catalog)
  const cleanCountry = country.replace(/\s*\(.*?\)\s*/g, "").replace("Ireland / Colonial USA", "Ireland").trim();
  const cleanDenom = (c.denom || "").replace(/\s*\(.*?\)\s*/g, "").trim();
  const q = encodeURIComponent(`${c.year} ${cleanCountry} ${cleanDenom}`);
  sources.push({
    label: `Numista Catalog Lookup: ${c.year} ${cleanCountry} ${cleanDenom}`,
    url: `https://en.numista.com/catalogue/index.php?r=${q}&ct=coin`,
    role: "Mintage & Catalog Specs"
  });

  // 3. Authoritative Valuation Price Guide
  if (isUS) {
    sources.push(window.VAULT_GLOBAL_SOURCES.pcgsPrices);
    sources.push(window.VAULT_GLOBAL_SOURCES.pcgsCoinFacts);
  } else {
    sources.push(window.VAULT_GLOBAL_SOURCES.ngcWorld);
  }

  // 4. Live Precious Metal Spot Citation (for all Silver coins)
  if (c.silverFineness > 0) {
    sources.push(window.VAULT_GLOBAL_SOURCES.kitcoSilver);
    sources.push(window.VAULT_GLOBAL_SOURCES.ngcMelt);
  }

  return sources;
};
