---
# TODO(Chris): the problem and outcome wording is inferred from the resume. Check it is accurate and cleared to share.
title: Daily huddle app for a global hospitality company
summary: A Blazor web app that replaced paper-and-email team huddles with one shared, configurable agenda.
context: Hospitality · Employee engagement
role: Full-stack developer
stack: [C#, ASP.NET Core, Blazor, MudBlazor, SQL Server]
# TODO(Chris): add a measurable result if you can share one (users, locations, adoption).
outcome: Gave managers one place to run daily huddles, with announcements they can configure themselves instead of asking developers.
order: 1
---

## The problem

Managers ran short daily team huddles to share announcements and recognize staff, but the material lived in emails and printouts. Content was inconsistent between teams and hard to update.

## What I built

- A **REST API in ASP.NET Core** backed by SQL Server, using stored procedures for the read-heavy queries so pages loaded quickly.
- A **responsive Blazor front end** with MudBlazor components: left navigation, an agenda tool for running the huddle, and daily announcements that managers can configure.
- A small set of **custom SVG icons** for the most common actions, which simplified the layout and made the primary buttons easier to find.

## How it fits together

Blazor pages call the API, the API reads and writes SQL Server, and the configuration for announcements lives in the database so it can change without a deploy.

## Outcome

Managers got a single, consistent place to run huddles, and the content team could update announcements without a code change.
