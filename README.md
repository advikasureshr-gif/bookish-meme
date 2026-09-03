# EquityLedger

### Tokenized Private Equity Cap Table & Financing Simulator

EquityLedger is a blockchain-based platform for modeling private-company ownership, simulating venture financing rounds, and representing equity ownership through tokenized shares.

The project combines **private-market finance concepts** such as cap tables, pre-money/post-money valuation, dilution, and exit proceeds with **smart-contract-based ownership records**.

> **Note:** This project is an educational prototype and does not represent legally compliant issuance or trading of securities.

---

## Overview

Managing ownership in a private company becomes increasingly complex as the company raises successive financing rounds.

Traditional cap tables provide an off-chain representation of ownership, while blockchain-based representations can provide a shared, auditable record of token issuance and transfers.

EquityLedger explores this model by allowing users to:

* View a company's current capitalization table
* Simulate new financing rounds
* Calculate investor ownership and shareholder dilution
* Represent equity as blockchain tokens
* Track token issuance and transfers
* Model shareholder proceeds under different exit valuations

---

## Core Features

### 1. Cap Table

View the company's current ownership structure.

Example:

| Shareholder    |         Shares | Ownership |
| -------------- | -------------: | --------: |
| Founder        |      5,500,000 |       55% |
| Angel Investor |      3,000,000 |       30% |
| Employee Pool  |      1,500,000 |       15% |
| **Total**      | **10,000,000** |  **100%** |

The cap table dynamically updates after financing events.

---

### 2. Financing Round Simulator

Simulate a venture financing round using:

* Pre-money valuation
* Investment amount
* Existing shares
* New investor

The application calculates:

```text
Post-money valuation
Share price
New shares issued
New investor ownership
Existing shareholder ownership
Shareholder dilution
```

For example:

```text
Pre-money valuation:     $40M
New investment:          $10M
Post-money valuation:    $50M

New investor ownership:  20%
Existing shareholders:   80%
```

---

### 3. Tokenized Equity

Company equity is represented using blockchain tokens.

The smart contract maintains an on-chain representation of equity ownership and supports controlled issuance and transfers.

Conceptually:

```text
ACME Equity
│
├── Founder           5,500,000
├── Angel Investor    3,000,000
├── Employee Pool     1,500,000
└── Series A VC       2,500,000
```

The blockchain acts as an immutable ownership record for the prototype.

---

### 4. Dilution Analysis

After a financing round, EquityLedger compares ownership before and after the transaction.

Example:

| Holder        | Before | After | Change |
| ------------- | -----: | ----: | -----: |
| Founder       |    55% |   44% |   -11% |
| Angel         |    30% |   24% |    -6% |
| Employee Pool |    15% |   12% |    -3% |
| Series A VC   |      — |   20% |   +20% |

This makes the impact of a financing round immediately visible.

---

### 5. Exit Analysis

Users can model shareholder proceeds under different acquisition or exit valuations.

For example, given a $100M exit:

```text
Founder          $44M
Angel            $24M
Employee Pool    $12M
Series A VC      $20M
──────────────────────
Total           $100M
```

An interactive valuation input can be used to analyze how shareholder proceeds change across different exit scenarios.

---

### 6. On-Chain Transaction History

Blockchain transactions associated with equity issuance and transfers are recorded and displayed in the application.

Example:

```text
Transaction History

Event              Holder             Amount       Tx Hash
────────────────────────────────────────────────────────────
Initial Issuance   Founder            5.5M         0x8a...
Initial Issuance   Angel              3.0M         0x71...
Series A           VC                 2.5M         0xf2...
```

---

# Architecture

```text
┌─────────────────────────────────────────┐
│              Next.js Frontend           │
│                                         │
│  Cap Table │ Financing │ Exit Analysis  │
│            │ Simulator │                │
└───────────────────┬─────────────────────┘
                    │
                  viem
                    │
                    ▼
┌─────────────────────────────────────────┐
│            Solidity Contracts            │
│                                         │
│     Equity Token / Ownership Logic      │
└───────────────────┬─────────────────────┘
                    │
                    ▼
              Ethereum Testnet
```

---

# Financial Model

## Post-Money Valuation

```text
Post-money = Pre-money + New Investment
```

## New Investor Ownership

```text
Investor Ownership =
New Investment / Post-money Valuation
```

## Share Price

```text
Share Price =
Pre-money Valuation / Existing Shares
```

## New Shares Issued

```text
New Shares =
New Investment / Share Price
```

## Dilution

For an existing shareholder:

```text
Post-round Ownership =
Existing Shares / Total Post-round Shares
```

The simulator uses these relationships to calculate the updated capitalization table after each financing event.

---

# Blockchain Design

The prototype uses a token-based representation of company equity.

### Smart Contract Responsibilities

The contract is responsible for:

* Initial token issuance
* Controlled minting for financing rounds
* Ownership balances
* Token transfers
* Supply tracking
* Transaction events

### Why Blockchain?

A private-company cap table is fundamentally an ownership ledger.

Blockchain technology can provide:

* A shared source of truth
* Tamper-resistant transaction history
* Cryptographically verifiable ownership records
* Programmable transfer and issuance rules
* Transparent audit trails

The project therefore uses blockchain specifically for the **ownership and transaction-recording layer**, rather than simply adding cryptocurrency functionality to a traditional finance application.

---

# Technology Stack

| Layer                | Technology       |
| -------------------- | ---------------- |
| Frontend             | Next.js          |
| Language             | TypeScript       |
| Styling              | Tailwind CSS     |
| Smart Contracts      | Solidity         |
| Contract Development | Foundry          |
| Blockchain Library   | viem             |
| Contract Libraries   | OpenZeppelin     |
| Network              | Ethereum testnet |
| Charts               | Recharts         |

---

# Project Structure

```text
equityledger/
│
├── contracts/
│   └── EquityToken.sol
│
├── script/
│   └── Deploy.s.sol
│
├── test/
│   └── EquityToken.t.sol
│
├── src/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── calculations/
│
├── public/
│
├── foundry.toml
├── package.json
└── README.md
```

---

# Running Locally

### Prerequisites

* Node.js
* Foundry
* MetaMask or another Ethereum wallet

### Install dependencies

```bash
npm install
```

### Run the frontend

```bash
npm run dev
```

### Run smart-contract tests

```bash
forge test
```

### Build contracts

```bash
forge build
```

---

# Example Workflow

### Step 1 — Create Company

```text
ACME Technologies

10,000,000 shares
$40M pre-money valuation
```

### Step 2 — Configure Financing Round

```text
Series A

Investment: $10M
Pre-money:  $40M
```

### Step 3 — Calculate Dilution

```text
Post-money:       $50M
Investor stake:    20%
Existing holders:  80%
```

### Step 4 — Issue Tokenized Equity

The financing round results in the issuance of the corresponding equity tokens.

### Step 5 — Analyze Exit

```text
Exit valuation: $100M
```

The application calculates the implied proceeds for each shareholder.

---

# Future Improvements

The current version intentionally focuses on the core cap-table and financing workflow. Potential extensions include:

* Multiple financing rounds
* Preferred vs. common stock
* Liquidation preferences
* Employee option pools
* SAFE and convertible note modeling
* Pro-rata investment rights
* Investor return / MOIC calculations
* IRR analysis
* Multi-class tokenized securities
* Role-based issuance controls
* Off-chain legal-document references
* More sophisticated exit waterfalls

---

# Disclaimer

EquityLedger is an educational software project demonstrating financial modeling and blockchain technology.

It does **not** constitute an offer, solicitation, or issuance of securities and should not be used for actual securities transactions without appropriate legal, regulatory, and compliance infrastructure.

---

## Author

Built as an independent project exploring the intersection of:

**Private Markets × Financial Modeling × Blockchain Infrastructure**
