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
    placeholder: true
  },
  {
    name: "Lender partner #2",
    type: "Rate comparison",
    bestFor: ["buying", "renewing", "refinancing"],
    highlights: [
      "Add 2–4 points about what this partner does well",
      "Example: compares many lenders at once"
    ],
    note: "",
    url: "",
    cta: "Compare rates",
    placeholder: true
  },
  {
    name: "Lender partner #3",
    type: "Mortgage brokerage",
    bestFor: ["self-employed", "refinancing"],
    highlights: [
      "Add 2–4 points about what this partner does well",
      "Example: options for non-traditional income"
    ],
    note: "",
    url: "",
    cta: "Talk to a broker",
    placeholder: true
  }
];
