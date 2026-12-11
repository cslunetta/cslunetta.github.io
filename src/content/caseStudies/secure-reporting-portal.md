---
# TODO(Chris): the problem and outcome wording is inferred from the resume. Check it is accurate and cleared to share.
title: Secure reporting portal for employees and customers
summary: One Blazor portal that shows embedded Power BI reports to two very different audiences, each signing in their own way.
context: Construction · Reporting
role: Full-stack developer
stack: [C#, .NET, Blazor, Power BI Embedded, Microsoft Entra ID, Azure AD B2C, Telerik UI]
# TODO(Chris): add a measurable result if you can share one.
outcome: Employees and external customers could view the reports they were entitled to in one place, without shared logins or emailed exports.
order: 2
---

## The problem

The business shared Power BI reports with both its own staff and outside customers. Each group needed a different sign-in and must only ever see its own data.

## What I built

- A **Blazor web app** that embeds Power BI dashboards so users read live reports inside the portal.
- A **dual authentication setup**: Microsoft Entra ID (Azure AD) for employees and Azure AD B2C for customers, with access to each report decided by role.
- A cleaner, role-aware UI with **Telerik UI for Blazor** and custom CSS, so navigation works on desktop and mobile.

## How it fits together

The app picks the identity provider from the type of user, then requests an embed token for only the reports that user is allowed to see.

## Outcome

A single, secure front door for reporting that replaced ad hoc sharing and made access easier to audit.
