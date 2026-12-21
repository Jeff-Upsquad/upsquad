// Plan tiers for the accountant subscription, used by the buy form and the
// plan section so prices and revenue bands can never drift.
// `audience` is the plain-language label shown in the "What's included"
// starting-price block; `description` is the revenue band used at checkout.
// Amounts are INR per month; the server resolves the real charge from its own
// plan map, so never trust a client amount.
export const accountantPlans = [
  {
    id: 'starter',
    name: 'Starter',
    audience: 'Small business & startups',
    amount: 5000,
    description: 'Revenue below ₹10 lakh per annum',
  },
  {
    id: 'basic',
    name: 'Basic',
    audience: 'Regular business',
    amount: 10000,
    description: 'Revenue above ₹10 lakh per annum',
  },
]
