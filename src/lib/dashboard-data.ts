/**
 * ILLUSTRATIVE DEMO DATA ONLY.
 * All figures below are sample data used to demonstrate the dashboard UI.
 * They do not represent real transactions, customers or financial results.
 */

export const revenueSeries = [
  { month: "Jan", revenue: 182, prev: 150 },
  { month: "Feb", revenue: 201, prev: 168 },
  { month: "Mar", revenue: 236, prev: 190 },
  { month: "Apr", revenue: 222, prev: 205 },
  { month: "May", revenue: 289, prev: 231 },
  { month: "Jun", revenue: 318, prev: 262 },
  { month: "Jul", revenue: 356, prev: 288 },
  { month: "Aug", revenue: 402, prev: 321 },
  { month: "Sep", revenue: 438, prev: 356 },
  { month: "Oct", revenue: 471, prev: 390 },
  { month: "Nov", revenue: 528, prev: 421 },
  { month: "Dec", revenue: 596, prev: 468 },
];

export const transactionActivity = [
  { day: "Mon", success: 420, pending: 48 },
  { day: "Tue", success: 512, pending: 61 },
  { day: "Wed", success: 468, pending: 39 },
  { day: "Thu", success: 604, pending: 72 },
  { day: "Fri", success: 712, pending: 58 },
  { day: "Sat", success: 538, pending: 44 },
  { day: "Sun", success: 392, pending: 33 },
];

export const paymentMethods = [
  { name: "UPI", value: 48, color: "#119447" },
  { name: "Cards", value: 27, color: "#8DDC28" },
  { name: "Net Banking", value: 15, color: "#075B3B" },
  { name: "Wallets", value: 10, color: "#58990F" },
];

export const transactionPerformance = [
  { label: "Week 1", volume: 1240 },
  { label: "Week 2", volume: 1580 },
  { label: "Week 3", volume: 1390 },
  { label: "Week 4", volume: 1860 },
];

export const paymentStatus = [
  { label: "Successful", value: 92.4, color: "#119447" },
  { label: "Pending", value: 5.1, color: "#8DDC28" },
  { label: "Failed", value: 2.5, color: "#C0492E" },
];

export const recentTransactions = [
  {
    id: "TXN-90241",
    customer: "Demo Merchant A",
    method: "UPI",
    amount: "₹ 12,480",
    status: "Successful",
  },
  {
    id: "TXN-90240",
    customer: "Demo Merchant B",
    method: "Credit Card",
    amount: "₹ 8,250",
    status: "Successful",
  },
  {
    id: "TXN-90239",
    customer: "Demo Merchant C",
    method: "Net Banking",
    amount: "₹ 24,900",
    status: "Pending",
  },
  {
    id: "TXN-90238",
    customer: "Demo Merchant D",
    method: "UPI",
    amount: "₹ 3,120",
    status: "Successful",
  },
  {
    id: "TXN-90237",
    customer: "Demo Merchant E",
    method: "Wallet",
    amount: "₹ 1,540",
    status: "Failed",
  },
  {
    id: "TXN-90236",
    customer: "Demo Merchant F",
    method: "Credit Card",
    amount: "₹ 17,300",
    status: "Successful",
  },
];

export const overviewCards = [
  { label: "Total Transactions", value: 48620, prefix: "", suffix: "", trend: "+12.4%" },
  { label: "Successful Payments", value: 44930, prefix: "", suffix: "", trend: "+9.8%" },
  { label: "Pending Transactions", value: 2480, prefix: "", suffix: "", trend: "-3.1%" },
  { label: "Transaction Volume", value: 5.96, prefix: "₹ ", suffix: " Cr", trend: "+18.2%" },
];
