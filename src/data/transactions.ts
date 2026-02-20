import type { Transaction } from "./transaction.types";
import { generateTransactions } from "./generatetransaction";

export const transactions: Transaction[] = [
  ...generateTransactions("u1", 100),
  ...generateTransactions("u2", 100),
  ...generateTransactions("u3", 100),
  ...generateTransactions("u4", 100),
];