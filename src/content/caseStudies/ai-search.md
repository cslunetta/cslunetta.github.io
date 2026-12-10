---
# TODO(Chris): the problem and outcome wording is inferred from the resume. Check it is accurate and cleared to share.
title: AI-powered search for an internal sales tool
summary: Added Azure AI Search to a Blazor app so sellers could find the right service offering faster.
context: Professional services · Internal tooling
role: Backend developer
stack: [C#, .NET, Blazor, Azure AI Search, REST API]
# TODO(Chris): add a measurable result if you can share one (time saved, relevance gains).
outcome: Search results became noticeably more relevant after tuning, and sellers spent less time digging through the catalog.
order: 3
---

## The problem

Sellers used an internal tool to find the services they could offer a customer, but keyword search often missed the right result unless they knew the exact name.

## What I built

- Integrated **Azure AI Search** (then Azure Cognitive Search) into the existing .NET and Blazor application.
- A **backend API** that sits between the search service and the front end, so the UI stays simple and the search configuration can change on its own.
- Compared **keyword, vector, semantic and hybrid** search strategies and their scoring, then tuned the configuration to match what sellers expected to see first.

## How it fits together

Offerings are indexed in Azure AI Search; the Blazor front end calls the API, and the API builds the query (including the chosen ranking strategy) and returns trimmed results.

## Outcome

Better filtering and discoverability, plus a documented comparison of search approaches the team could reuse on other projects.
