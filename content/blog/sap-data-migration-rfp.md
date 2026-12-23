---
title: "SAP Data Migration RFP: 25 Questions to Ask Every Vendor"
excerpt: "25 questions for your SAP data migration RFP across scope, extraction, quality, testing, cutover and commercials, with what a strong vendor answer looks like."
metaTitle: "SAP Data Migration RFP: 25 Vendor Questions"
metaDescription: "25 questions for your SAP data migration RFP across scope, extraction, quality, testing, cutover and commercials, with what a strong vendor answer looks like."
tag: "SAP Transformation"
author: "Prakash Palani"
slug: "sap-data-migration-rfp"
topic: "sap-transformation"
subtopic: "tools-cockpit-vendor-selection"
teams: ["programme-leadership"]
publishedAt: "2026-12-23"
---

**The short answer.** A good SAP data migration RFP asks vendors to show how they work, not whether they support a feature. Ask 25 questions across six areas: scope and fit, extraction, data quality and transformation, testing and reconciliation, delivery and cutover, and commercials. The answers that separate vendors are about selective extraction, which interface they use to read ECC, how business users fix invalid records, how loads are simulated and reconciled, and what you keep after go-live. Finish with a short proof on your own data.

SAP data migration RFPs often end in a tie. Every vendor ticks every box: extraction, cleansing, mapping, loading, reconciliation. The scoring sheet shows three suppliers within a few points of each other, and the decision falls back on price or familiarity.

The fix is to ask questions that cannot be answered with "yes". Each question below asks the vendor to describe how something works, on what evidence, and who does the work. Use the "strong answer" notes to score.

## Before you write the RFP

Vendors can only answer precisely if you describe the job precisely. Include your target path (new implementation, system conversion or selective transition), source systems including any non-SAP ones, the migration objects in scope, rough volumes, the number of mock migrations you expect and your cutover window. Say whether you are buying software, services or both, because many proposals mix the two and the comparison becomes impossible.

It also helps to know what you already have. SAP's Migration Cockpit is embedded in S/4HANA with no additional licence cost. It loads data from file templates, from staging tables that an ETL tool fills, or directly from an SAP ERP system. Most third-party offers work around it rather than replace it, so ask how each vendor uses it. Our guide to the [SAP Migration Cockpit](/blog/sap-migration-cockpit) explains the options.

## Scope and fit: questions 1 to 4

1. **Which migration paths have you delivered, and what was different about each?** Strong answer: specific differences in extraction, history and cutover between greenfield, brownfield and bluefield work.
2. **Which source systems can you extract from, including non-SAP?** Strong answer: named systems and connection methods, not "any source".
3. **How do you load into S/4HANA?** Strong answer: a clear position on Migration Cockpit staging tables or files, and why.
4. **Which migration objects have you handled end to end, at what volumes?** Strong answer: objects and volumes from real projects, with the issues they hit.

## Extraction: questions 5 to 8

5. **Which interfaces do you use to read ECC, and does any of it rely on ODP-RFC?** SAP Note 3255746 prohibits customer and third-party use of ODP-RFC to access SAP ABAP systems, and SAP has moved to block unauthorised calls technically. Strong answer: a named interface that stays within SAP's rules.
6. **Can you extract selectively by company code, date, status or activity, and in deltas?** Strong answer: rule-based selection the business can review, plus full and delta loads.
7. **How do you decide which records are active?** Strong answer: rules based on transactions, such as open orders, stock or recent invoices, not a single "last changed" date.
8. **What load does extraction put on production, and when does it run?** Strong answer: scheduling and volume control agreed with your basis team.

## Data quality and transformation: questions 9 to 13

9. **How are data quality rules defined, and can business users write or read them?** Strong answer: rules in business language, visible to data owners.
10. **How do you find near duplicates?** Strong answer: fuzzy matching on names and descriptions with a review step, not exact matching only.
11. **How are mapping and transformation rules maintained and versioned across mocks?** Strong answer: one controlled set of rules, with changes traceable.
12. **How do invalid records reach the person who must fix them?** Strong answer: records routed to the named owner with the reason, and corrections fed back automatically.
13. **Can the rules keep running after go-live?** Strong answer: the same checks become ongoing data quality monitoring.

## Testing, security and reconciliation: questions 14 to 18

14. **How do you simulate a load before it runs?** Strong answer: simulation in the target with errors reported back before anything is posted.
15. **How do you reconcile source and target?** Strong answer: counts, values and key fields per object, with sign-off evidence. See [SAP data reconciliation](/blog/sap-data-reconciliation).
16. **What evidence do you produce for auditors?** Strong answer: a log of every extraction, rule, change and load.
17. **How do you protect personal data in test and mock environments?** Strong answer: masking applied before data reaches non-production, with realistic values.
18. **How do you keep masked values consistent across systems?** Strong answer: the same input gives the same masked output everywhere, so integrations still work.

## Delivery and cutover: questions 19 to 22

19. **How many mock migrations do you plan, and what changes between them?** Strong answer: a defined purpose and exit criteria per mock.
20. **How is cutover sequenced, monitored and recovered?** Strong answer: object dependencies, timings from mocks and a fallback.
21. **What does your team do and what does ours do?** Strong answer: a responsibility matrix, especially for business validation.
22. **How do you measure first-pass load success?** Strong answer: a stated metric from past projects and how it is calculated.

## Commercials and after go-live: questions 23 to 25

23. **How is pricing structured?** Strong answer: licence, services and any volume elements separated, with what triggers extra cost.
24. **What stays with us after go-live?** Strong answer: rules, mappings, logs and the platform itself, usable by your team.
25. **Can we speak to a customer with a similar scope?** Strong answer: a reference you can call, in a comparable path and size.

## How to score the answers

| Area | Weak answer | Strong answer |
| --- | --- | --- |
| Extraction | "We connect to any SAP system" | Named interface, selective rules, delta support, SAP-compliant |
| Quality | "We cleanse the data" | Business-readable rules, fuzzy duplicates, owner routing |
| Loading | "We load into S/4HANA" | Staging tables or files explained, simulation before load |
| Reconciliation | "We validate after load" | Counts, values and keys per object, signed evidence |
| Test data | "We can mask if needed" | Masking before non-production, consistent across systems |
| After go-live | "Our consultants hand over documents" | Rules and platform stay in use for monitoring |

Weight the areas by your own risk. A conversion with heavy finance history should weight reconciliation. A programme with many non-SAP sources should weight extraction and transformation.

## Ask for a proof on your own data

Shortlist two or three vendors and give each the same slice of real data: one master data object, a few thousand records, with its known problems left in. Ask them to profile it, find duplicates, apply a handful of your rules, route the failures to a named user and produce a reconciliation. Score what they produce against the questions above. A week of this tells you more than a month of presentations.

If the slice contains personal data, mask it before it leaves your control. A vendor who asks for unmasked production data for a proof has answered question 17 for you.

## How deKorvai answers the hard ones

deKorvai connects to SAP ECC, Oracle, SQL Server and other relational databases, with rule-based extraction and full or delta loads. Profiling checks duplicates, mandatory fields and anomalies, and records that fail are emailed to the responsible user with the reason, who returns a corrected file. Valid records are loaded into Migration Cockpit staging tables, simulated in S/4HANA and then migrated, and the platform reconciles the result. Production data used in testing is scrambled with field-level control and consistent logic across systems, and every operation is logged for audit.

On a Business Partner vendor migration from ECC to S/4HANA covering millions of records, this approach reached 100% data accuracy and a first-pass load rate above 95% in the Migration Cockpit. Because deKorvai is a platform rather than a project toolkit, the rules and logs stay with you after go-live.

## Key takeaways

- **Ask how, not whether.** Yes or no questions produce ties.
- **Extraction interface and selectivity** are now compliance and cost questions.
- **Business ownership of rules and fixes** separates tools that scale from tools that need consultants.
- **End with a proof on your data,** scored against the same questions.

## SAP data migration RFP, answered

### What should an SAP data migration RFP include?

Your target path, source systems including non-SAP, migration objects in scope, approximate volumes, number of mock migrations, cutover window, and whether you are buying software, services or both. Then ask vendors to describe how they extract, cleanse, transform, load, reconcile and protect test data.

### Do we need a tool if SAP's Migration Cockpit is included?

The Migration Cockpit loads data into S/4HANA and is included with the licence. It does not decide which records to bring, find near duplicates, route errors to business owners or reconcile across systems. Many programmes add a platform for that work and load through the cockpit's staging tables.

### Why ask about ODP-RFC in an RFP?

SAP Note 3255746 prohibits customer and third-party use of ODP-RFC to access SAP ABAP systems, and SAP has moved to block unauthorised calls technically. Asking which interface a vendor uses protects you from building on an extraction method that may stop working.

### How many vendors should be in the proof of concept?

Two or three is usually enough. Give each the same real data slice and score the outputs against the same questions so the comparison is fair.

### What is the most overlooked RFP question?

What stays with you after go-live. If rules, mappings and logs leave with the consultants, you lose the basis for ongoing data quality and for the next roll-out.
