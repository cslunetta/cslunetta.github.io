---
# TODO(Chris): the problem and outcome wording is inferred from the resume. Check it is accurate and cleared to share.
title: Moving legacy WCF services to Azure Functions
summary: Helped modernize a set of WCF services into serverless Azure Functions on .NET 6, without changing what callers saw.
context: Enterprise client · Modernization
role: Developer on the migration team
stack: [C#, .NET 6, Azure Functions, Azure Service Bus, Azure Portal]
# TODO(Chris): add a measurable result if you can share one (services moved, cost or uptime change).
outcome: Services moved onto a serverless platform that scales on demand and is easier to deploy and monitor.
order: 4
---

## The problem

Older WCF services were tied to servers that were costly to run and hard to change. The client wanted to move to a serverless model without breaking the systems that depended on them.

## What I built

- Refactored existing service code to **.NET 6 and the Azure Functions** programming model.
- Used **Azure Service Bus** messaging between functions, and checked its behavior end to end.
- Found and fixed functional bugs and configuration issues surfaced by the migration, using Azure Portal logs and monitoring.

## How it fits together

Each old service operation became one or more functions triggered by HTTP or by Service Bus messages, deployed and monitored through Azure.

## Outcome

Migrated services passed end-to-end testing with the client's teams using production-like data before going live.
