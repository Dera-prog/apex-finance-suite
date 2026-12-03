import type { Bank, Notification, Plan, Txn } from './data.js';
import { banks, notifications, stocks } from './data.js';
import { demoMobileState } from './demo-state.js';
import { txnCurrency } from './api.js';
import type { HoldingDto, MobileStateResponse, PlanDto, TxnDto } from './api.js';
import { toMinor } from './money.js';

export type PersonaId = 'amanda' | 'debo' | 'praise' | 'muhammad';

export type Persona = {
  id: PersonaId;
  /** Ledger owner id. Amanda keeps the original shared demo owner. */
  owner: string;
  name: string;
  firstName: string;
  phone: string;
  /** Exact heading shown on the sign-in page for this account. */
  greeting: string;
  role: string;
  blurb: string;
};

export const demoPersonas: Persona[] = [
  {
    id: 'amanda',
    owner: 'demo',
    name: 'Amanda Okafor',
    firstName: 'Amanda',
    phone: '+234 803 555 0147',
    greeting: 'Welcome back, Amanda',
    role: 'Market trader',
    blurb: 'Saving steadily since February 2026, with shares on two exchanges',
  },
  {
    id: 'debo',
    owner: 'debo',
    name: 'Debo Adeyemi',
    firstName: 'Debo',
    phone: '+234 803 555 0148',
    greeting: 'Welcome back, Debo',
    role: 'Mechanic',
    blurb: 'Just made his first ₦500 savings this week',
  },
  {
    id: 'praise',
    owner: 'praise',
    name: 'Praise Eze',
    firstName: 'Praise',
    phone: '+234 803 555 0149',
    greeting: 'Welcome back, Praise',
    role: 'Salary earner',
    blurb: 'Saving and investing for a year and a half',
  },
  {
    id: 'muhammad',
    owner: 'muhammad',
    name: 'Muhammad Ibrahim',
    firstName: 'Muhammad',
    phone: '+234 803 555 0150',
    greeting: 'Welcome Muhammad Ibrahim',
    role: 'Pepper seller',
    blurb: 'New account, no savings yet',
  },
];

const digits = (value: unknown) => (typeof value === 'string' ? value.replace(/\D/g, '') : '');
const lastTen = (value: string) => value.slice(-10);

/** The persona whose registered number matches, however the number was typed. */
export function personaForPhone(input: unknown): Persona | undefined {
  const phone = lastTen(digits(input));
  if (phone.length < 10) return undefined;
  return demoPersonas.find((persona) => lastTen(digits(persona.phone)) === phone);
}

export function personaForOwner(owner: string): Persona | undefined {
  return demoPersonas.find((persona) => persona.owner === owner.trim());
}

/** The pepper-seller account keeps its dashboard free of funding and withdrawal actions. */
export const paymentsEnabledForOwner = (owner: string) => owner.trim() !== 'muhammad';

export const welcomeNotification = (): Notification => ({
  id: 'nt-welcome',
  title: 'Welcome to Thrift Savings',
  body: 'Your account is ready. Save your first ₦500 whenever you like — small steps add up.',
  time: new Date().toISOString(),
  kind: 'kyc',
  unread: true,
});

/* ------------------------------------------------------------------ */
/* Debo — mechanic, one ₦500 savings                                  */
/* ------------------------------------------------------------------ */

const deboPlans: Plan[] = [
  {
    id: 'debo-flex-1',
    name: 'Everyday Float',
    kind: 'flexible',
    balance: 500,
    rate: 12,
    subtitle: 'Withdraw anytime · interest paid monthly',
    opened: '2026-11-28',
    color: '#1D52CE',
    pastel: '#A9CBFF',
    icon: 'bolt',
  },
];

const deboTxns: Txn[] = [
  {
    id: 'debo-tx-2',
    title: 'Everyday Float',
    meta: 'Flexible savings · first save',
    amount: -500,
    date: '2026-11-28T10:16:00+01:00',
    status: 'Completed',
    type: 'savings',
    ref: 'APX-SAV-961204',
  },
  {
    id: 'debo-tx-1',
    title: 'Bank transfer from GTBank',
    meta: 'Wallet funding · ••2087',
    amount: 500,
    date: '2026-11-28T10:12:00+01:00',
    status: 'Completed',
    type: 'deposit',
    ref: 'APX-DEP-961203',
  },
];

const deboNotifications: Notification[] = [
  {
    id: 'nt-debo-save',
    title: 'Your first ₦500 is saved',
    body: 'Everyday Float is open. Add a little each week and your savings will grow.',
    time: '2026-11-28T10:17:00+01:00',
    kind: 'savings',
    unread: true,
  },
  {
    id: 'nt-debo-welcome',
    title: 'Welcome to Thrift Savings',
    body: 'Your wallet is ready and your first savings plan is active.',
    time: '2026-11-28T10:20:00+01:00',
    kind: 'kyc',
    unread: false,
  },
];

const deboBanks: Bank[] = [
  { id: 'gtb', name: 'Guaranty Trust Bank', account: '••2087', primary: true },
  { id: 'uba', name: 'United Bank for Africa', account: '••5512' },
];

/* ------------------------------------------------------------------ */
/* Praise — salary earner, saving since May 2025                      */
/* ------------------------------------------------------------------ */

const praisePlans: Plan[] = [
  {
    id: 'praise-flex-1',
    name: 'Everyday Float',
    kind: 'flexible',
    balance: 120000,
    rate: 12,
    subtitle: 'Withdraw anytime · interest paid monthly',
    opened: '2025-05-12',
    color: '#1D52CE',
    pastel: '#A9CBFF',
    icon: 'bolt',
  },
  {
    id: 'praise-target-1',
    name: 'School Fees',
    kind: 'target',
    balance: 285000,
    target: 450000,
    rate: 14,
    subtitle: 'Next session · ₦37,500 auto-save',
    opened: '2025-09-01',
    maturity: '2027-09-01',
    monthly: 37500,
    color: '#06720C',
    pastel: '#C3F3C6',
    icon: 'target',
  },
  {
    id: 'praise-fixed-1',
    name: 'Rent Reserve',
    kind: 'fixed',
    balance: 400000,
    rate: 16,
    subtitle: '90-day fixed deposit · matures 31 Dec 2026',
    opened: '2026-10-02',
    maturity: '2026-12-31',
    color: '#760A81',
    pastel: '#F4CCF9',
    icon: 'lock',
  },
  {
    id: 'praise-target-2',
    name: 'Emergency Fund',
    kind: 'target',
    balance: 190000,
    target: 600000,
    rate: 14,
    subtitle: 'Six months of bills · ₦30,000 auto-save',
    opened: '2026-02-05',
    maturity: '2027-02-05',
    monthly: 30000,
    color: '#06720C',
    pastel: '#C3F3C6',
    icon: 'target',
  },
];

const pad = (value: number) => String(value).padStart(2, '0');
const lastDayOf = (year: number, month: number) => new Date(Date.UTC(year, month, 0)).getUTCDate();
// Months like February have no 29th, so the requested day is clamped to the month end.
const at = (year: number, month: number, day: number, hour = 9) =>
  `${year}-${pad(month)}-${pad(Math.min(day, lastDayOf(year, month)))}T${pad(hour)}:00:00+01:00`;

let praiseSeq = 0;
const praiseRef = (kind: string) => `APX-${kind}-9${String(++praiseSeq).padStart(5, '0')}`;

const praiseHistory: Txn[] = [];

// One salary every month since May 2025, with a raise in January 2026.
for (let monthIndex = 5; monthIndex <= 23; monthIndex += 1) {
  const year = 2025 + Math.floor((monthIndex - 1) / 12);
  const month = ((monthIndex - 1) % 12) + 1;
  praiseHistory.push({
    id: `praise-sal-${year}-${pad(month)}`,
    title: 'Salary · Zenith Bank',
    meta: 'Monthly salary · Zenith Bank ••6610',
    amount: year === 2025 ? 280000 : 360000,
    date: at(year, month, 28, 8),
    status: 'Completed',
    type: 'deposit',
    ref: praiseRef('DEP'),
  });
}

// The school-fees plan fills on the 29th all through 2026.
for (let month = 1; month <= 11; month += 1) {
  praiseHistory.push({
    id: `praise-school-2026-${pad(month)}`,
    title: 'School Fees',
    meta: 'Target savings · monthly auto-save',
    amount: -37500,
    date: at(2026, month, 29, 6),
    status: 'Completed',
    type: 'savings',
    ref: praiseRef('SAV'),
  });
}

const praiseMoves: Array<Omit<Txn, 'ref'>> = [
  {
    id: 'praise-flex-2025-06',
    title: 'Everyday Float',
    meta: 'Flexible savings · salary top-up',
    amount: -50000,
    date: at(2025, 6, 3),
    status: 'Completed',
    type: 'savings',
  },
  {
    id: 'praise-flex-2025-11',
    title: 'Everyday Float',
    meta: 'Flexible savings · salary top-up',
    amount: -40000,
    date: at(2025, 11, 4),
    status: 'Completed',
    type: 'savings',
  },
  {
    id: 'praise-flex-2026-04',
    title: 'Everyday Float',
    meta: 'Flexible savings · salary top-up',
    amount: -60000,
    date: at(2026, 4, 6),
    status: 'Completed',
    type: 'savings',
  },
  {
    id: 'praise-flex-2026-09-in',
    title: 'Everyday Float',
    meta: 'Savings withdrawal · to wallet',
    amount: 60000,
    date: at(2026, 9, 20),
    status: 'Completed',
    type: 'savings',
  },
  {
    id: 'praise-flex-2026-10',
    title: 'Everyday Float',
    meta: 'Flexible savings · salary top-up',
    amount: -25000,
    date: at(2026, 10, 5),
    status: 'Completed',
    type: 'savings',
  },
  {
    id: 'praise-emergency-2026-03',
    title: 'Emergency Fund',
    meta: 'Target savings · quarterly top-up',
    amount: -60000,
    date: at(2026, 3, 2),
    status: 'Completed',
    type: 'savings',
  },
  {
    id: 'praise-emergency-2026-06',
    title: 'Emergency Fund',
    meta: 'Target savings · quarterly top-up',
    amount: -60000,
    date: at(2026, 6, 2),
    status: 'Completed',
    type: 'savings',
  },
  {
    id: 'praise-emergency-2026-09',
    title: 'Emergency Fund',
    meta: 'Target savings · quarterly top-up',
    amount: -60000,
    date: at(2026, 9, 2),
    status: 'Completed',
    type: 'savings',
  },
  {
    id: 'praise-rent-2026-10',
    title: 'Rent Reserve',
    meta: 'Fixed savings · 90-day lock',
    amount: -100000,
    date: at(2026, 10, 2),
    status: 'Completed',
    type: 'savings',
  },
  {
    id: 'praise-mtnn-buy',
    title: 'Bought 150 MTNN',
    meta: 'Invest · NGX · fee ₦542.25',
    amount: -36692.25,
    date: at(2025, 8, 14),
    status: 'Completed',
    type: 'invest',
  },
  {
    id: 'praise-gtco-buy',
    title: 'Bought 500 GTCO',
    meta: 'Invest · NGX · fee ₦586.50',
    amount: -39686.5,
    date: at(2026, 2, 10),
    status: 'Completed',
    type: 'invest',
  },
  {
    id: 'praise-stanbic-buy',
    title: 'Bought 400 STANBIC',
    meta: 'Invest · NGX · fee ₦374.40',
    amount: -25334.4,
    date: at(2026, 5, 18),
    status: 'Completed',
    type: 'invest',
  },
  {
    id: 'praise-usd-fund-2025',
    title: 'Bank transfer from GTBank',
    meta: 'Dollar wallet funding · US market',
    amount: 200,
    date: at(2025, 12, 2),
    status: 'Completed',
    type: 'deposit',
  },
  {
    id: 'praise-nvda-buy',
    title: 'Bought 3 NVDA',
    meta: 'Invest · NASDAQ · fee $5.46',
    amount: -369.66,
    date: at(2025, 12, 15),
    status: 'Completed',
    type: 'invest',
  },
  {
    id: 'praise-usd-fund-2026',
    title: 'Bank transfer from GTBank',
    meta: 'Dollar wallet funding · US market',
    amount: 150,
    date: at(2026, 7, 2),
    status: 'Completed',
    type: 'deposit',
  },
  {
    id: 'praise-div-gtco',
    title: 'Share dividend · GTCO',
    meta: 'NGX dividend · 500 units',
    amount: 2800,
    date: at(2026, 3, 20),
    status: 'Completed',
    type: 'interest',
  },
  {
    id: 'praise-div-mtnn',
    title: 'Share dividend · MTNN',
    meta: 'NGX dividend · 150 units',
    amount: 3100,
    date: at(2026, 9, 25),
    status: 'Completed',
    type: 'interest',
  },
  {
    id: 'praise-div-stanbic',
    title: 'Share dividend · STANBIC',
    meta: 'NGX dividend · 400 units',
    amount: 2400,
    date: at(2026, 11, 10),
    status: 'Completed',
    type: 'interest',
  },
  {
    id: 'praise-int-2026-04',
    title: 'Everyday Float',
    meta: 'Monthly interest · 12% p.a.',
    amount: 2400,
    date: at(2026, 4, 1),
    status: 'Completed',
    type: 'interest',
  },
  {
    id: 'praise-int-2026-10',
    title: 'Everyday Float',
    meta: 'Monthly interest · 12% p.a.',
    amount: 3100,
    date: at(2026, 10, 1),
    status: 'Completed',
    type: 'interest',
  },
  {
    id: 'praise-transfer-ngozi',
    title: 'Transfer to Ngozi Eze',
    meta: 'Thrift wallet · @ngozi · family support',
    amount: -50000,
    date: at(2026, 8, 16),
    status: 'Completed',
    type: 'transfer',
  },
  {
    id: 'praise-transfer-emeka',
    title: 'Transfer to Emeka Obi',
    meta: 'Thrift wallet · @emeka · school books',
    amount: -25000,
    date: at(2026, 6, 11),
    status: 'Completed',
    type: 'transfer',
  },
  {
    id: 'praise-withdraw-2026-09',
    title: 'Withdrawal to Zenith Bank',
    meta: 'Beneficiary bank · Zenith Bank ••6610',
    amount: -80000,
    date: at(2026, 9, 22),
    status: 'Completed',
    type: 'withdrawal',
  },
];

for (const move of praiseMoves) {
  praiseHistory.push({ ...move, ref: praiseRef(move.type === 'invest' ? 'INV' : 'MOV') });
}

const praiseTxns = praiseHistory.sort((a, b) => b.date.localeCompare(a.date));

const praiseNotifications: Notification[] = [
  {
    id: 'nt-praise-salary',
    title: 'Salary landed · ₦360,000',
    body: 'Your 28 November salary arrived. ₦37,500 moved to School Fees automatically.',
    time: '2026-11-28T08:05:00+01:00',
    kind: 'savings',
    unread: true,
  },
  {
    id: 'nt-praise-goal',
    title: 'School Fees is 63% funded',
    body: '₦285,000 of ₦450,000 saved. Your next ₦37,500 auto-save runs on 29 Dec.',
    time: '2026-11-22T09:00:00+01:00',
    kind: 'savings',
    unread: true,
  },
  {
    id: 'nt-praise-invest',
    title: 'Nvidia is up 2.34%',
    body: 'Your 3 units are now worth $414.75. Prices are delayed by at least 15 minutes.',
    time: '2026-11-21T16:30:00+01:00',
    kind: 'invest',
    unread: false,
  },
  {
    id: 'nt-praise-security',
    title: 'New device sign-in',
    body: 'A Chrome browser on Windows signed in to your account. If this wasn’t you, secure your account.',
    time: '2026-11-19T07:10:00+01:00',
    kind: 'security',
    unread: false,
  },
];

const praiseBanks: Bank[] = [
  { id: 'zenith', name: 'Zenith Bank', account: '••6610', primary: true },
  { id: 'gtb', name: 'Guaranty Trust Bank', account: '••0192' },
];

/* ------------------------------------------------------------------ */
/* DTO conversion                                                     */
/* ------------------------------------------------------------------ */

const currencyOf = (symbol: string): 'NGN' | 'USD' =>
  stocks.find((stock) => stock.symbol === symbol)?.currency === 'USD' ? 'USD' : 'NGN';

const planDto = (plan: Plan): PlanDto => {
  const { balance, target, monthly, ...rest } = plan;
  return {
    ...rest,
    balanceKobo: toMinor(balance),
    targetKobo: target === undefined ? undefined : toMinor(target),
    monthlyKobo: monthly === undefined ? undefined : toMinor(monthly),
  };
};

const txnDto = (txn: Txn): TxnDto => {
  const { amount, ...rest } = txn;
  return { ...rest, amountKobo: toMinor(amount), currency: txnCurrency(txn.meta) };
};

const holdingDto = (symbol: string, units: number, avgCost: number): HoldingDto => {
  const quote = stocks.find((stock) => stock.symbol === symbol);
  return {
    symbol,
    units,
    currency: currencyOf(symbol),
    avgCostMinor: toMinor(avgCost),
    priceMinor: toMinor(quote?.price ?? avgCost),
    change: quote?.change ?? 0,
  };
};

const stateOf = (input: {
  account: 'seed' | 'new';
  profile: MobileStateResponse['profile'];
  walletNgn: number;
  walletUsd: number;
  plans: Plan[];
  holdings: HoldingDto[];
  txns: Txn[];
  notifications: Notification[];
  banks: Bank[];
  paymentsEnabled?: boolean;
}): MobileStateResponse => ({
  account: input.account,
  profile: input.profile,
  walletNgnKobo: toMinor(input.walletNgn),
  walletUsdCents: toMinor(input.walletUsd),
  plans: input.plans.map(planDto),
  holdings: input.holdings,
  txns: input.txns.map(txnDto),
  notifications: input.notifications.map((notification) => ({ ...notification })),
  banks: input.banks.map((bank) => ({ ...bank })),
  paymentsEnabled: input.paymentsEnabled ?? true,
});

const deboState = (): MobileStateResponse =>
  stateOf({
    account: 'seed',
    profile: {
      name: 'Debo Adeyemi',
      firstName: 'Debo',
      initials: 'DA',
      phone: '+234 803 555 0148',
      email: 'debo.adeyemi@example.com',
      bvn: '••• ••• 5530',
      nin: '•••• ••• 2291',
      kycLevel: 1,
      kycLabel: 'Level 1 · Phone verified',
      address: 'Adebayo Mechanic Works, 24 Ogui Road, Enugu',
      memberSince: 'November 2026',
      bankAccount: '••2087',
      usStocksAccount: 'Not issued yet',
      avatarTint: '#CFE3FF',
    },
    walletNgn: 0,
    walletUsd: 0,
    plans: deboPlans,
    holdings: [],
    txns: deboTxns,
    notifications: deboNotifications,
    banks: deboBanks,
  });

const praiseState = (): MobileStateResponse =>
  stateOf({
    account: 'seed',
    profile: {
      name: 'Praise Eze',
      firstName: 'Praise',
      initials: 'PE',
      phone: '+234 803 555 0149',
      email: 'praise.eze@example.com',
      bvn: '••• ••• 7712',
      nin: '•••• ••• 3345',
      kycLevel: 2,
      kycLabel: 'Level 2 · Verified',
      address: 'Flat 3, 14 Fola Osibo Street, Lekki Phase 1, Lagos',
      memberSince: 'May 2025',
      bankAccount: '••6610',
      usStocksAccount: '••• ••• 6610',
      avatarTint: '#E7D9FF',
    },
    walletNgn: 182400,
    walletUsd: 142.6,
    plans: praisePlans,
    holdings: [
      holdingDto('GTCO', 500, 78.2),
      holdingDto('STANBIC', 400, 62.4),
      holdingDto('MTNN', 150, 241.0),
      holdingDto('NVDA', 3, 121.4),
    ],
    txns: praiseTxns,
    notifications: praiseNotifications,
    banks: praiseBanks,
  });

const muhammadState = (): MobileStateResponse =>
  stateOf({
    account: 'new',
    profile: {
      name: 'Muhammad Ibrahim',
      firstName: 'Muhammad',
      initials: 'MI',
      phone: '+234 803 555 0150',
      email: 'muhammad.ibrahim@example.com',
      bvn: 'Not verified',
      nin: 'Not verified',
      kycLevel: 1,
      kycLabel: 'Level 1 · Phone verified',
      address: 'Not added yet',
      memberSince: 'November 2026',
      bankAccount: 'None linked',
      usStocksAccount: 'Not issued yet',
      avatarTint: '#D9F2E1',
    },
    walletNgn: 0,
    walletUsd: 0,
    plans: [],
    holdings: [],
    txns: [],
    notifications: [welcomeNotification()],
    banks: [],
    paymentsEnabled: false,
  });

/** Full product state for a demo persona, falling back to Amanda's account. */
export function personaState(owner: string): MobileStateResponse {
  switch (owner.trim()) {
    case 'debo':
      return deboState();
    case 'praise':
      return praiseState();
    case 'muhammad':
      return muhammadState();
    default:
      return demoMobileState();
  }
}

/** Notifications live in code rather than the ledger; the owner picks the set. */
export function notificationsForOwner(owner: string): Notification[] {
  if (owner.trim() === 'debo') return deboNotifications.map((notification) => ({ ...notification }));
  if (owner.trim() === 'praise') return praiseNotifications.map((notification) => ({ ...notification }));
  return notifications.map((notification) => ({ ...notification }));
}

export function banksForOwner(owner: string): Bank[] {
  if (owner.trim() === 'debo') return deboBanks.map((bank) => ({ ...bank }));
  if (owner.trim() === 'praise') return praiseBanks.map((bank) => ({ ...bank }));
  return banks.map((bank) => ({ ...bank }));
}
