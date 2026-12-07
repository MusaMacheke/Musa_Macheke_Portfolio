# Musa Macheke — Resume project demos

**Live portfolio:** https://musamacheke.github.io/Musa_Macheke_Portfolio/


This folder contains the React portfolio and five interactive, sample-data demonstrations inspired by the selected project experience in Musa Macheke's resume. They are original demonstrations created for this portfolio. They do not contain employer source code, connect to financial services, or call live model providers.

## Run locally

```powershell
npm install
npm run dev
```

To create the production bundle:

```powershell
npm run build
npm run preview
```

The UI is built with React and Vite. Interaction state lives in the browser; there is no production backend or persistent database.

## Project demonstrations

### Project 1: Multi-tenant banking platform

Switch between two fictional financial tenants. Their account lists are independently scoped, and the interface illustrates where row-level security and API tenant checks fit in an application. All accounts are sample records.

### Project 2: Enterprise LLM gateway

Edit a sample prompt, pick one of three fictional model routes, and run a simulated request. The result panel demonstrates usage metering, quota checks, fallback availability, trace identifiers, and idempotency messaging. No prompt is sent to any AI provider.

### Project 3: AI agents and MCP servers

Review a proposed platform action. Approve it or decline it and see the outcome added to the demo audit trail. The screen demonstrates allow-listed tools, policy checks, human approval, and audit history. It does not provision real resources.

### Project 4: ERP rewrite — inventory and order processing

Add units to fictional stock and create draft orders. The stock counts, low-stock badge, and open-order count update interactively. No external ERP or database is connected.

### Project 5: Banking application delivery

Explore overview, payments, and statements tabs and open simulated action messages. This sample banking interface does not access accounts or move money.

## How to use

Open the main portfolio and choose **Open interactive demo** beside a case study. Each demo runs in a dialog. Close it with the × button or click outside the panel. Demo changes reset when the dialog is closed.

## Project context

The accompanying case-study copy summarizes professional experience as described in the resume. The demonstration interfaces are portfolio samples and are not the original employer systems. Public source repositories shown elsewhere in the portfolio link to their original projects.

