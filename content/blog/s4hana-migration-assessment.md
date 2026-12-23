---
title: "S/4HANA Migration Assessment: 9 Data Questions to Answer Before You Pick a Path"
excerpt: "Nine data questions your S/4HANA migration assessment must answer before you pick a path or sign a budget, who answers them, and what good output looks like."
metaTitle: "S/4HANA Migration Assessment: 9 Data Questions"
metaDescription: "Nine data questions your S/4HANA migration assessment must answer before you pick a path or sign a budget, who answers them, and what good output looks like."
tag: "SAP Transformation"
author: "Prakash Palani"
slug: "s4hana-migration-assessment"
topic: "sap-transformation"
subtopic: "planning-cost-risk"
teams: ["programme-leadership"]
publishedAt: "2026-12-23"
---

**The short answer.** An S/4HANA migration assessment decides your path, scope and budget, so it has to look at data as closely as it looks at code and infrastructure. Before you choose greenfield, brownfield or bluefield, answer nine questions: how much master data is still used, how many duplicates you carry, whether mandatory fields are complete, whether customers and vendors map cleanly to business partners, whether your books reconcile today, how much history you need, what must be transformed, who owns each domain, and how you will prove the migration balanced. Profiling your real data answers most of them in weeks.

Most S/4HANA assessments start with the technical questions: custom code, add-ons, database size, interfaces. Those matter, and SAP gives you good tools for them. But programmes rarely run late because a report needed rework. They run late because the data was worse, bigger or harder to own than anyone assumed when the budget was signed.

A data assessment closes that gap. It is the part of the migration assessment where business owners, not only the technical team, find out what they are carrying into S/4HANA and what it will take to make it fit.

## Why the assessment is now a timing question

SAP has set out the support timeline for SAP ERP 6.0. Mainstream maintenance ends at the close of 2027. Extended maintenance runs from 2028 to the end of 2030 at a premium of two percentage points on the maintenance basis. A separate transition option covers 2031 to 2033, but it is a subscription with conditions, including a move to SAP ERP, private edition, before 31 December 2030.

Whatever your plan, every month spent discovering data problems during the build is a month taken from testing and cutover. Finding them during the assessment is cheaper, and it lets you price them into the plan instead of the change requests.

## What SAP's tools already tell you

If you are considering a system conversion, the [SAP Readiness Check](/blog/sap-readiness-check) is the natural first step. SAP's own guidance on conversion preparation lists the items it surfaces: a Customer Vendor Integration analysis showing which customers and vendors still need to become business partners, a Financial Data Quality report covering general ledger, asset accounting and material ledger inconsistencies, the simplification item check, and sizing information that helps identify data to archive or clean up.

That is valuable, and you should run it. What it does not tell you is whether your data is fit for the business processes you are about to redesign: how many of your vendors are still trading with you, whether the same supplier exists three times under different spellings, or who will sign off that the migrated customer list is right. Those are the questions below.

## The nine data questions

| # | Question | Why it changes the plan | Who answers |
| --- | --- | --- | --- |
| 1 | How much master data is still in use? | Inactive records add load effort and testing with no business value | Process owners, with profiling evidence |
| 2 | How many duplicates do we carry? | Duplicates multiply cleansing work and break reporting after go-live | Master data team |
| 3 | Are mandatory fields complete for S/4HANA? | Missing tax, bank or partner data stops loads and payments | Data owners per domain |
| 4 | Do customers and vendors map cleanly to business partners? | Business partner conversion is a prerequisite for conversion | Finance, procurement, sales |
| 5 | Do our books reconcile today? | Ledger and asset inconsistencies must be fixed before conversion | Finance controllers |
| 6 | How much history do we need? | History drives volume, path choice and cutover time | Finance, audit, legal |
| 7 | What must be transformed, not just copied? | New org structures or charts of accounts mean mapping work | Process design leads |
| 8 | Who owns each data domain and signs off? | Without owners, defects wait and decisions stall | Programme sponsor |
| 9 | How will we prove the migration balanced? | Reconciliation design affects tooling, mocks and cutover | Migration lead and finance |

**1. How much master data is still in use?** A practical test is activity. A vendor with no purchase orders, goods receipts, invoices or open items for several years is a candidate to leave behind. A material with no stock, no open orders and no bill of materials usage is the same. The answer often surprises people, and it directly reduces the effort of every later step.

**2. How many duplicates do we carry?** Exact duplicates are easy to count. The expensive ones are near duplicates: the same supplier with a different spelling, the same part described two ways. Fuzzy matching on names and descriptions gives you a realistic number to plan cleansing around.

**3. Are mandatory fields complete?** S/4HANA and your redesigned processes will require fields that ECC tolerated as optional. Profiling every domain against the target's mandatory fields shows the gap per record, not as an estimate.

**4. Do customers and vendors map cleanly to business partners?** In a conversion, customer vendor integration must be in place before you move. Even in a new implementation, the business partner model changes how customer and vendor data is structured. Counting the records that will not map cleanly, such as one company held as both customer and vendor under different names, sizes that work early.

**5. Do our books reconcile today?** Finance inconsistencies that sit quietly in ECC become blockers when the data moves into the new finance model. Controllers should see the Financial Data Quality findings in the assessment, not in the first mock conversion.

**6. How much history do we need?** Audit and legal requirements, reporting needs and archiving options all feed this. The answer is one of the strongest signals for your path, because it decides whether you carry everything, start fresh or select.

**7. What must be transformed?** A new company code structure, merged plants or a harmonised chart of accounts means every affected record must be mapped. Mapping effort belongs in the estimate.

**8. Who owns each domain?** Name a business owner for customers, vendors, materials, finance and any other domain in scope. They decide what is in, what is out and what good looks like.

**9. How will we prove the migration balanced?** Decide now how counts, values and key fields will be compared between source and target, and who signs the evidence. This shapes your mock migrations and your cutover plan. Our guide to [SAP data reconciliation](/blog/sap-data-reconciliation) covers the method.

## How the answers point to a path

No single answer decides between [greenfield, brownfield and bluefield](/blog/greenfield-brownfield-bluefield), but patterns emerge quickly.

| What the data assessment finds | What it tends to favour |
| --- | --- |
| Large share of inactive records, many duplicates, processes due for redesign | A fresh start that loads only clean, active data (greenfield) |
| Clean, well-owned data and a strong need to keep history as it is | A system conversion (brownfield), with cleansing before conversion |
| Some history needed, some entities restructured or consolidated | Selective data transition (bluefield) |
| Books that do not reconcile today | Fix finance inconsistencies first, whichever path you choose |

The point is not that data alone decides the path. It is that a path chosen without these answers is a guess, and the guess shows up later as cost.

## What good assessment output looks like

A useful data assessment fits on a few pages a steering committee will read. For each domain it shows record counts, the share that is active, duplicate estimates, completeness against target fields, the main issue types with examples, the named owner and an effort range. It ends with what the findings mean for path, scope and timeline.

Two things separate a good one from a slide deck. First, the numbers come from profiling the real data, not from interviews. Second, the rules used to measure quality are written down, so the same rules can become the validation checks of the migration itself instead of being rebuilt later.

## Common assessment mistakes

- **Sampling instead of profiling.** A sample of 500 records hides the long tail where the real problems live.
- **Letting IT answer business questions.** Only process owners can say which history matters or which duplicate survives.
- **Treating the assessment as a one-off.** Data changes every day ECC keeps running. Re-measure before each mock migration.
- **Leaving test data out.** Mock migrations and testing will copy production data into non-production systems. Decide early how sensitive fields will be protected.

## Where deKorvai fits

Discovery and assessment is the first stage of the deKorvai migration flow. Profiling discovers metadata and analyses the structure and content of your ECC and legacy data, and configurable business and technical rules measure completeness, accuracy and consistency, including duplicates. Results appear in real-time scorecards that business owners can read.

Activity checks are built into the extraction rules: in deKorvai's documented vendor and material use cases, a vendor is treated as active when purchasing, goods receipt, invoice or finance line items exist, and a material when production orders, bills of material, purchasing or sales documents, or stock exist. The rules you use to assess are the same rules that validate, transform and reconcile the data later in the programme, so the assessment becomes the first piece of migration work rather than a separate study.

In a recent programme, that approach carried through to reconciling around 20 million master records. You can read the [case study](/case-studies/ecc-mdg-master-data-reconciliation).

## Key takeaways

- **Technical readiness is not data readiness;** assess both before choosing a path.
- **Run SAP's Readiness Check,** then answer the data questions it does not.
- **Activity, duplicates and completeness** are measurable, not guesses.
- **Name owners and a reconciliation method** during the assessment, not the build.

## S/4HANA migration assessment, answered

### What is an S/4HANA migration assessment?

It is the study that decides your migration path, scope, budget and timeline. A complete one covers technical readiness such as custom code and add-ons, and data readiness: how much data is in use, its quality, ownership and how it will be reconciled.

### Is the SAP Readiness Check enough?

It is an essential input, especially for a system conversion. It reports items such as customer vendor integration status, financial data inconsistencies and simplification items. It does not measure whether your master data is fit for business use or who owns it, so a data assessment complements it.

### How long does a data assessment take?

It depends on the number of systems and domains in scope. When profiling is automated against real data rather than done by sampling and interviews, the measurement itself is quick, and most of the time goes into agreeing rules and owners with the business.

### Which data questions matter most for choosing a path?

How much master data is still active, how much history you must keep, how many duplicates you carry and whether your books reconcile today. Together they show whether a fresh start, a conversion or a selective transition fits best.

### When is the SAP ECC support deadline?

Mainstream maintenance for SAP ERP 6.0 ends at the close of 2027. Extended maintenance is available to the end of 2030 at a premium, and SAP offers a conditional transition option for 2031 to 2033.
