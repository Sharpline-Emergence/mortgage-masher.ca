/*
  LENDER LIST — edit this file to add, change or remove lenders.
  Each lender is one { ... } block. Copy a block to add another.

  name       : lender's name as shown on the card
  type       : short label, e.g. "Digital lender", "Bank", "Credit union", "Mortgage brokerage"
  bestFor    : any of "buying", "renewing", "refinancing", "self-employed", "first-time"
  highlights : 2–4 short points, in your own words (avoid quoting rates — they go stale)
  note       : optional one-line "banker's take"
  url        : your affiliate link. Leave as "" and the card shows "Coming soon".
  cta        : button text

  hidden     : true keeps the card off the site entirely (delete the line to show it).

  Keep "placeholder: true" until the lender has approved you; those cards show a dashed outline.
*/
window.LENDERS = [
  {
    name: "Lender partner #1",
    type: "Digital lender",
    bestFor: ["buying", "renewing", "first-time"],
    highlights: [
      "Add 2–4 points about what this lender does well",
      "Example: online application, quick pre-approval",
      "Example: available in all provinces"
    ],
    note: "Your banker's take on who this lender suits.",
    url: "",
    cta: "Check rates",
    placeholder: true,
    hidden: true
  },
  {
    name: "Ratehub.ca",
    type: "Rate comparison",
    bestFor: ["buying", "first-time", "renewing", "refinancing"],
    highlights: [
      "Compares rates from many Canadian lenders and brokers in one place",
      "Free to use, with rates for fixed and variable terms",
      "Handy for checking your renewal offer against the market"
    ],
    note: "A good first stop to see where the market is before you talk to any one lender.",
    url: "https://www.ratehub.ca/mortgages?aff_id=1124",
    cta: "Compare rates on Ratehub"
  },
  {
    name: "Homewise",
    type: "Mortgage brokerage",
    bestFor: ["buying", "first-time", "renewing", "refinancing", "self-employed"],
    highlights: [
      "Online brokerage that shops 30+ banks and lenders for you",
      "Handles pre-approval, purchase, renewal, switching and refinancing",
      "A personal advisor guides you from application to closing",
      "Licensed in BC and most other provinces"
    ],
    note: "Worth a call if your file isn't simple, like self-employed income or a refinance, where a broker can find a lender that fits.",
    url: "https://homewisepartners.com/sharplineemergenceltd",
    cta: "Get a quote from Homewise"
  }
];
