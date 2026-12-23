---
title: "Metadata Discovery Tools: Know What Data You Have Before You Move It"
excerpt: "What metadata discovery tools do, how they differ from catalogs and profiling, and how to use them to scope a migration, find personal data and set definitions."
metaTitle: "Metadata Discovery Tools: Know Your Data First"
metaDescription: "What metadata discovery tools do, how they differ from catalogs and profiling, and how to use them to scope a migration, find personal data and set definitions."
tag: "Data Governance"
author: "Prakash Palani"
slug: "metadata-discovery-tools"
topic: "data-quality"
subtopic: "data-governance"
teams: ["data-governance-teams"]
publishedAt: "2026-12-23"
---

**The short answer.** Metadata discovery tools scan your systems to find out what data exists: which tables and fields there are, what types and formats they hold, how full they are, how they relate and, with profiling, what the content actually looks like. They differ from data catalogs, which organise and publish metadata for people to search, and from profiling, which measures content in depth, although good tools combine all three. Use discovery before a migration, consolidation or privacy programme to scope work on evidence, find fields that hold personal data and link technical fields to agreed business definitions.

Ask how many systems hold customer data, and you will usually get a confident answer. Ask which fields in those systems are actually used, which hold personal information and which mean the same thing under different names, and the confidence fades. That gap is what metadata discovery fills.

It also saves time that projects usually lose in workshops, where people debate what a field means instead of looking at what it contains. It matters most at the start of something big: an S/4HANA migration, a system consolidation, a privacy programme, a move to a new analytics platform. Each of these is planned around the data that exists, and each goes wrong when the plan is based on assumptions.

## What metadata discovery does

Metadata is data about data. Discovery collects it automatically by connecting to systems and scanning them, rather than relying on documentation or interviews. It typically covers three kinds:

| Type | Examples | Who uses it |
| --- | --- | --- |
| Technical metadata | Tables, fields, data types, keys, relationships | Data engineers, architects |
| Business metadata | Definitions, owners, business terms linked to fields | Data owners, analysts, stewards |
| Operational metadata | Row counts, last updated, load history, quality results | Data operations, governance |

Schema scanning alone tells you what could be stored. Content analysis tells you what actually is: a field defined as "phone" that holds email addresses, a "country" field with free text, a column that has been empty for years.

## Discovery, catalog and profiling: how they differ

| Capability | Main question | Output |
| --- | --- | --- |
| Metadata discovery | What data exists, where, and in what shape? | An inventory of systems, structures and content patterns |
| Data catalog | How do people find and understand data? | A searchable, curated place for metadata and definitions |
| Data profiling | What is the quality and content of this data? | Statistics on completeness, formats, values, duplicates |

In practice they overlap, and the most useful tools combine them: discovery feeds profiling, profiling enriches the inventory, and definitions link the results to business language. Our guide to [data profiling](/blog/what-is-data-profiling) covers the content side.

## Where discovery pays off

**Migration scoping.** Before estimating an S/4HANA programme, discovery shows which fields are populated, which custom fields exist and how much data is active. That turns estimates into measurements. See our [S/4HANA migration assessment](/blog/s4hana-migration-assessment) guide.

**Finding personal data.** Privacy laws such as GDPR and India's DPDP Act require you to know where personal data sits. Content patterns from profiling, such as values that look like email addresses, phone numbers or account numbers, help people locate personal data in fields whose names do not reveal it.

**Consolidation.** When systems merge, discovery shows which fields hold equivalent data under different names, so mapping starts from evidence.

**Analytics onboarding.** New data sources come with less documentation than anyone would like. Discovery gives analysts a starting point they can trust.

## What a useful inventory contains

| Element | Why it matters |
| --- | --- |
| System and table list with owners | Shows who to ask and who decides |
| Fields with type, fill rate and sample patterns | Separates used fields from abandoned ones |
| Custom fields and extensions | Usually the biggest mapping surprises in a migration |
| Relationships and keys | Shows what must move together |
| Candidate personal data fields | Feeds privacy, masking and access decisions |
| Links to business terms | Lets owners read the inventory in their own language |
| Last scanned date | Shows whether the inventory can still be trusted |

An inventory with these elements is something a steering committee, a privacy officer and a migration lead can all use. An inventory that lists only table names is something only the data team reads.

## From discovery to data quality

Discovery and data quality work best as one flow. Discovery shows what exists, profiling measures how good it is, rules turn expectations into checks and monitoring keeps watching. Teams that run these as separate projects often discover the same issues twice. Teams that connect them build each step on the last, and the inventory becomes the backbone of their data governance.

## What to look for in a metadata discovery tool

- **Source coverage.** Does it connect to the systems you actually run, including ERP systems such as SAP, not only cloud warehouses?
- **Content analysis.** Does it look inside fields, or only at schemas?
- **Relationships.** Does it show how tables and fields connect?
- **Business linkage.** Can results be linked to a [business glossary](/blog/business-glossary-tools) and owners?
- **Lineage.** Can it show where data comes from and where it goes?
- **Refresh.** Does it keep the inventory current, or is it a one-time snapshot?
- **Readable output.** Can a data owner use the results without an engineer?

## Discovery in SAP landscapes

SAP systems are a special case. Tables and fields have short technical names, configuration changes how fields are used, and many companies have added custom fields over the years. A discovery tool that connects to SAP and analyses content shows which standard and custom fields are actually populated, how organisational values are used and where data from different modules relates. Combined with [data lineage for SAP](/blog/data-lineage-for-sap), it gives migration and analytics teams a reliable map.

## Who should own discovery

The data team runs the scans, but the inventory belongs to governance. Data owners confirm what each field means and whether it matters, stewards keep definitions current, and privacy or security teams review the fields flagged as personal data. Without that split, discovery produces a technical list that ages quietly in a shared drive.

## How to start

1. Pick a domain with a clear purpose, such as customer data ahead of a migration.
2. Connect discovery to every system that holds that domain.
3. Review the inventory with the data owner: which fields matter, which can be ignored.
4. Profile the fields that matter and record definitions in the glossary.
5. Repeat for the next domain, and keep the inventory refreshed.

## Common mistakes

- **Treating discovery as a project.** Systems change; an inventory from last year is already out of date.
- **Scanning everything at once.** A huge inventory nobody reviews helps nobody. Start with a purpose.
- **Leaving owners out.** Only the business can say what a field means and whether it matters.
- **Stopping at the schema.** Field names often lie; content does not.

## Where deKorvai fits

Discovery is the first step of deKorvai's data quality workflow: discover, profile and validate, monitor, report. deKorvai automatically discovers metadata and detects high-level anomalies through standard data profiling, analysing both structure and content across SAP, relational databases, files and SaaS sources. Reusable rules turn findings into quality checks, real-time scorecards show the results by data quality dimension, and deKorvai tracks data lineage and maintains a business glossary so technical fields are linked to agreed definitions.

## Key takeaways

- **Discovery replaces assumptions with an inventory** built from your real systems.
- **Look inside fields, not just at schemas;** content reveals how data is really used.
- **Link technical metadata to business definitions and owners.**
- **Run discovery before migrations, consolidations and privacy work.**

## Metadata discovery tools, answered

### What is metadata discovery?

It is automatically scanning systems to build an inventory of the data they hold: tables, fields, types, relationships and, with content analysis, what the data actually looks like, instead of relying on documentation or memory.

### How is metadata discovery different from a data catalog?

Discovery finds and collects metadata from systems. A catalog organises and publishes metadata so people can search and understand it. Many tools combine both, often with profiling.

### Why use metadata discovery before a migration?

It shows which fields are populated, which custom fields exist and how much data is active, so scope and effort are based on evidence rather than assumptions.

### Can metadata discovery find personal data?

Content analysis helps. Patterns such as values that look like email addresses, phone numbers or account numbers point people to fields holding personal data, even when field names do not reveal it. People should review and confirm the results.

### What should a metadata discovery tool connect to?

Every system that holds the data you care about, including ERP systems such as SAP, relational databases, files and SaaS applications, not only cloud warehouses.
