---
title: "Data Quality Analyst Tools: The Kit for Finding, Fixing and Reporting Bad Data"
excerpt: "The tools a data quality analyst uses to find, fix, report and prevent bad data, from SQL and spreadsheets to profiling, matching and scorecards."
metaTitle: "Data Quality Analyst Tools: The Working Kit"
metaDescription: "The tools a data quality analyst uses to find, fix, report and prevent bad data, from SQL and spreadsheets to profiling, matching and scorecards."
tag: "Data Quality"
author: "Prakash Palani"
slug: "data-quality-analyst-tools"
topic: "data-quality"
subtopic: "data-quality-tools"
teams: ["data-governance-teams"]
publishedAt: "2026-12-23"
---

**The short answer.** A data quality analyst needs tools for five jobs: finding problems through profiling, defining rules with the business, fixing data through matching, cleansing and routing to owners, reporting quality in scorecards, and preventing repeats with monitoring. Many analysts start with SQL and spreadsheets, add a profiling tool, and lean on BI dashboards for reporting. The kit becomes a bottleneck when rules live only in the analyst's queries, fixes travel by email attachment and every report is rebuilt by hand. A platform that combines profiling, business rules, matching, routing and scorecards lets one analyst cover far more data.

Data quality analysts are often the people who know the most about how data really behaves in an organisation. They know which supplier records are unreliable, which field the sales team uses for something it was never designed for, and why the monthly report never quite matches the ledger. Much of that knowledge is built one query at a time.

The tools they use shape how far that knowledge reaches. With the right kit, an analyst's findings turn into rules, fixes and scorecards that the business acts on. With the wrong one, they stay in a folder of SQL scripts.

## The five jobs of a data quality analyst

| Job | What it involves | Typical starting tool | Where it gets stuck |
| --- | --- | --- | --- |
| Find | Profile data to see completeness, formats, ranges, duplicates and outliers | SQL queries, spreadsheet filters | Slow on large or many tables |
| Define | Agree rules with data owners about what good data looks like | Meetings and documents | Rules drift from the checks that implement them |
| Fix | Cleanse, standardise, deduplicate and route records to owners | Spreadsheets sent by email | Fixes get lost; nobody knows the status |
| Report | Show quality by domain and trend to owners and management | BI dashboards built by hand | Rebuilt every month; numbers questioned |
| Prevent | Keep checking after the fix so problems do not return | Scheduled queries | Alerts nobody owns |

## Finding problems: profiling

Profiling is the analyst's first instrument. It shows how full each field is, which values occur and how often, whether formats are consistent, and where values fall outside expected ranges. SQL can do this for one table at a time; a profiling tool does it across many tables at once and keeps the results so you can compare them later. For messy files, a free tool such as OpenRefine helps explore and clean data on your own machine. Our guide to [data profiling techniques](/blog/data-profiling-techniques) covers the methods.

## Defining rules with the business

A rule is only useful if the data owner agrees with it. "Every supplier has a valid tax number" sounds simple until procurement explains the exceptions. Analysts need a way to record rules in language owners understand, link them to the checks that enforce them and change them when the business changes. Where pipelines are built with dbt, its built-in tests for uniqueness, nulls, accepted values and relationships cover common technical rules; business rules usually need more than that. A [business glossary](/blog/business-glossary-tools) helps keep the definitions behind the rules consistent.

## Fixing data: matching, cleansing, routing

Three kinds of fix take most of an analyst's time:

- **Standardising** formats such as addresses, phone numbers, units and codes.
- **Deduplicating,** which for real-world data means fuzzy matching, because duplicates rarely match exactly.
- **Routing** records the analyst cannot fix to the owner who can, with the reason and a deadline.

The last one is where spreadsheets struggle most. A file of 3,000 failed records emailed to five departments produces five partial replies and no clear status. Tools that send each owner only their records, and take corrections back automatically, shorten the cycle dramatically. See [data quality remediation](/blog/data-quality-remediation) for the process.

## Reporting: scorecards people read

Management does not want to see 400 test results. It wants to know whether supplier data is better than last month, which domains are below target and who is responsible. A data quality scorecard grouped by domain and quality dimension, with trends, does that. Building it by hand each month is a poor use of an analyst's time, and hand-built numbers invite challenge.

## Preventing repeats: monitoring

Once data is fixed, the same rules should keep running, so new errors are caught as they appear. Rules catch known problems; anomaly and drift detection catch changes nobody wrote a rule for. The analyst's role shifts from finding problems to managing alerts, which works only if each alert has an owner.

## Starter kit or scaled kit

| Need | Starter kit | Scaled kit |
| --- | --- | --- |
| Profiling | SQL per table | Automated profiling across sources, kept as history |
| Rules | Queries in a personal folder | Shared rule library linked to owners and definitions |
| Duplicates | Exact-match queries | Fuzzy matching with review |
| Fixes | Spreadsheets by email | Records routed to owners and tracked to closure |
| Reporting | Monthly hand-built dashboard | Live scorecards by domain and dimension |
| Prevention | Scheduled scripts | Monitoring with anomaly and drift detection |

The starter kit is not wrong. It is how most analysts learn the data. The move to a scaled kit usually happens when the analyst becomes the bottleneck: owners wait for queries, reports wait for the analyst, and knowledge lives in one person's scripts.

## The skills behind the tools

Tools do not replace the analyst's judgement. The strongest data quality analysts combine solid SQL with business knowledge of the processes the data supports, and the communication skills to agree rules with people who see data differently. When evaluating tools, ask whether they let the analyst spend more time on those skills and less on repetitive query writing and report building. Our guide to [data quality roles and responsibilities](/blog/data-quality-roles-and-responsibilities) describes how the analyst works with owners and stewards.

## What to look for when upgrading the kit

- **Profiling across many sources,** including ERP systems such as SAP, not only the warehouse.
- **Rules owners can read,** ideally written in business language.
- **Fuzzy matching** for duplicates in names, descriptions and addresses.
- **Routing and tracking** of failed records to owners.
- **Scorecards and trends** without manual report building.
- **History and audit trail** of checks, results and actions.

Test any option on a real domain with a real owner. The best tool is the one that makes the analyst's findings turn into fixes the business actually makes.

## Analysts in a migration

During an ERP migration, the analyst's kit is tested hardest. Every mock load produces new failures, owners must fix records against a deadline, and the steering committee wants a quality number each week. Analysts who can profile the source in hours rather than weeks, reuse the same rules for every mock, route failures automatically and publish a live scorecard become one of the most valuable people on the programme.

## Where deKorvai fits

deKorvai follows the analyst's workflow: discover, profile and validate, monitor, report. It profiles metadata, structure and content across SAP, relational databases, files and SaaS sources, applies reusable business and technical rules, and can generate rules from a natural language prompt. Fuzzy matching finds near duplicates, and invalid records are emailed to the responsible user for correction. Real-time scorecards show quality and trends by dimension, lineage and a business glossary keep definitions clear, and continuous monitoring produces reports for governance and audit.

## Key takeaways

- **Analysts have five jobs:** find, define, fix, report and prevent.
- **SQL and spreadsheets start the work** but do not scale to many domains and owners.
- **Routing fixes to owners** is where most manual kits break down.
- **Scorecards by domain and trend** are what management actually reads.

## Data quality analyst tools, answered

### What tools do data quality analysts use?

Most start with SQL and spreadsheets, then add profiling tools, rule engines, fuzzy matching for duplicates, workflow for routing fixes, and dashboards or scorecards for reporting. Many organisations combine these in one data quality platform.

### What does a data quality analyst do?

They find data problems through profiling, agree quality rules with data owners, fix or route bad records, report quality by domain and trend, and set up monitoring so problems do not return.

### Is SQL enough for data quality analysis?

SQL is essential for investigation, but on its own it does not scale well to many sources and owners. Routing fixes, tracking status and producing scorecards usually need additional tools.

### What skills does a data quality analyst need?

Strong SQL, understanding of the business processes the data supports, and the communication skills to agree rules and fixes with data owners in different departments.

### How do analysts report data quality to management?

With a scorecard grouped by data domain and quality dimension, showing trends over time and naming the owner of each domain, rather than lists of individual test results.
