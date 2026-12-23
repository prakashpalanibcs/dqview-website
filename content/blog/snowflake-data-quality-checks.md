---
title: "Snowflake Data Quality Checks: The Rules Business Teams Should Own"
excerpt: "Snowflake data quality checks: what built-in data metric functions cover, the business rules they do not, and how to give data owners checks they can act on."
metaTitle: "Snowflake Data Quality Checks Business Teams Own"
metaDescription: "Snowflake data quality checks: what built-in data metric functions cover, the business rules they do not, and how to give data owners checks they can act on."
tag: "Data Quality"
author: "Prakash Palani"
slug: "snowflake-data-quality-checks"
topic: "data-quality"
subtopic: "monitoring-anomalies"
teams: ["data-governance-teams"]
publishedAt: "2026-12-23"
---

**The short answer.** Snowflake data quality checks come in two layers. Snowflake's own data metric functions, available with Enterprise Edition, measure technical health on a schedule: nulls and blanks, duplicates, freshness, row counts, schema changes, outliers and invalid formats, including comparisons with earlier periods. The second layer is business rules: valid codes, relationships between tables, sensible values, totals that reconcile with source systems. Those need definitions from data owners, results grouped by business domain and failures routed to someone who can fix them. Use the built-in functions for technical health and give business owners the rules that decide whether reports can be trusted.

As more reporting moves to Snowflake, data quality questions follow. Why is this month's customer count lower? Why did the margin report change overnight? Was yesterday's load complete? Snowflake has added native features to answer some of these questions, and they are worth using. But the questions that worry finance and operations usually need rules that only the business can define.

This guide separates the two layers and shows how to put the business layer in the hands of the people who own the data. It applies whether your Snowflake data comes from SAP, other ERPs, CRM systems or files.

## What Snowflake checks natively

Snowflake provides system data metric functions that measure data quality on a schedule. According to Snowflake's documentation, they cover categories including:

| Category | Examples of what is measured |
| --- | --- |
| Completeness | Counts and percentages of nulls, blanks and empty values |
| Uniqueness | Distinct and duplicate counts and percentages |
| Freshness | Time since the last update or change |
| Volume | Row counts, recent rows and table size |
| Validity | Invalid formats such as emails, postal codes or future timestamps |
| Schema | Columns added, dropped, renamed or changed |
| Outliers and statistics | Values outside expected ranges, averages, medians and spreads |

Period-comparison versions compare recent results with a baseline of at least fourteen days, which helps spot sudden shifts. Snowflake's documentation states that data quality monitoring requires Enterprise Edition. You can also write custom data metric functions in SQL for checks the system functions do not cover.

## What native checks do not decide

Native functions answer technical questions well. They do not know your business. A null count tells you a field is empty; it does not tell you whether that field is mandatory for export customers. A duplicate count tells you values repeat; it does not know that two customer records with different spellings are the same company. A freshness check tells you a table was updated; it does not tell you the totals match the ERP.

## Technical and business checks side by side

| Question | Native technical check | Business rule |
| --- | --- | --- |
| Is the data complete? | Null and blank counts per column | Mandatory fields by customer type, region or process |
| Is it unique? | Duplicate values in a column | Same customer or product under different spellings |
| Is it valid? | Format checks such as emails or postal codes | Codes that exist in the business reference lists |
| Is it current? | Time since last update | Loaded before the report deadline the business relies on |
| Is it right? | Outliers against history | Totals reconcile with the ERP within tolerance |

Both columns matter. The technical column tells the data team the pipeline is healthy. The business column tells the report owner the numbers can be used.

## Business rules worth owning

| Rule type | Example | Owner |
| --- | --- | --- |
| Mandatory by context | Export customers must have a tax identifier and country of destination | Sales operations |
| Valid codes | Every order has a plant and sales organisation that exist in the reference list | Supply chain |
| Relationships | Every invoice line points to an existing customer and product | Finance |
| Sensible values | No negative quantities on goods receipts; prices within agreed bands | Procurement |
| Reconciliation | Daily revenue total in Snowflake matches the source ERP within tolerance | Finance controller |
| Near duplicates | Customers with similar names and addresses flagged for review | Master data owner |

These rules come from the people who use the data. Write them in plain language first, agree them with the owner, then implement them. Our guide to [automated data validation rules](/blog/automated-data-validation-rules) covers how to structure them.

## Make results actionable

A check that fails silently in a log changes nothing. For business rules, three things make results useful:

- **Group by domain.** Show the sales owner the sales rules, not 300 results across the warehouse.
- **Show trends.** A scorecard that shows whether quality is improving is more useful than a single day's pass rate.
- **Route failures.** Send failing records to the person who can correct them, with the reason, and track the fix.

## Fix at the source

Many problems seen in Snowflake were created upstream, in an ERP, a CRM or a file feed. Correcting them only in Snowflake means the next load brings them back. Where possible, route failures to the owner of the source record and correct it there. Checks on the source systems themselves catch issues before they reach the warehouse at all. For SAP-sourced data, see our guide to [SAP to Snowflake integration](/blog/sap-to-snowflake-integration).

## How to start

1. Pick the three reports the business depends on most.
2. List the tables behind them and switch on native checks for freshness, volume, nulls and duplicates.
3. Ask each report's owner for five business rules that would make them trust it.
4. Implement those rules, schedule them after each load and publish a simple scorecard.
5. Review alerts weekly with owners for a month and tune thresholds.

## Keep running cost in view

Checks run compute, and schedules multiply. Check critical tables after each load and others less often. Remove checks nobody reads. The aim is a small set of checks that are acted on, not a large set that is ignored. Review the list each quarter with owners: retire rules that never fail and never matter, and add rules for problems that reached a report without being caught.

## Common mistakes

- **Switching on every function for every table.** Alerts multiply, costs rise and people stop reading them.
- **Thresholds nobody agreed.** A 2% null rate may be fine in one field and serious in another. Owners should set tolerances.
- **No owner per alert.** An alert without a named person is a log entry, not a control.
- **Checking only the warehouse.** Problems created in source systems keep returning with every load.

## After a migration to Snowflake

If you have just moved data into Snowflake from another platform, the validation rules used for the migration are a ready-made starting point. Keep them running, and the quality you proved at cutover is protected afterwards. See [Oracle to Snowflake migration](/blog/oracle-to-snowflake-migration) for that validation approach.

## Where deKorvai fits

deKorvai lists Snowflake among its integrations alongside SAP, databases and SaaS sources, so the same rules can be applied in Snowflake and in the systems that feed it. Owners can describe business rules in natural language and have them generated, or configure business and technical rules directly. Real-time scorecards show quality and trends by dimension, anomaly and drift detection catch unexpected shifts, failing records are routed to the responsible user, and reports support governance and audit.

## Key takeaways

- **Use Snowflake's data metric functions** for technical health: nulls, duplicates, freshness, volume, schema.
- **Add business rules owners define:** codes, relationships, sensible values, reconciliation.
- **Group results by domain and show trends** so owners read them.
- **Fix at the source** where the data was created, not only in Snowflake.

## Snowflake data quality checks, answered

### Does Snowflake have built-in data quality checks?

Yes. Snowflake provides system data metric functions that measure completeness, uniqueness, freshness, volume, validity, schema changes and outliers on a schedule. Snowflake's documentation states that data quality monitoring requires Enterprise Edition.

### What are Snowflake data metric functions?

They are functions that calculate data quality measures on tables, such as null counts, duplicate percentages, freshness and row counts, and can run on a schedule. Snowflake also supports custom data metric functions written in SQL.

### Are native Snowflake checks enough?

They cover technical health well. Business rules, such as valid codes, relationships between tables, sensible values and reconciliation with source systems, need definitions from data owners and results they can act on.

### Who should own Snowflake data quality rules?

The business owners of each data domain, such as finance for revenue and invoices or supply chain for plants and products, with the data team implementing and running the checks.

### Should we fix bad data in Snowflake or in the source system?

Where possible in the source system, so the next load does not bring the problem back. Snowflake checks should route failures to the owner of the source record.
