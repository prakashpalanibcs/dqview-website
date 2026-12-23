---
title: "SAP Brownfield Conversion: The Data Business Teams Must Fix Before Conversion"
excerpt: "Your data moves as it is in an SAP brownfield conversion. The pre-conversion data work business teams own: business partners, finance, volume and duplicates."
metaTitle: "SAP Brownfield Conversion: Data to Fix First"
metaDescription: "Your data moves as it is in an SAP brownfield conversion. The pre-conversion data work business teams own: business partners, finance, volume and duplicates."
tag: "SAP Transformation"
author: "Prakash Palani"
slug: "sap-brownfield-conversion-data"
topic: "sap-transformation"
subtopic: "migration-paths-programmes"
teams: ["programme-leadership"]
publishedAt: "2026-12-23"
---

**The short answer.** In an SAP brownfield conversion, the existing ECC system is converted to S/4HANA with its configuration and history, so the data arrives as it is. SAP's own preparation guidance expects several data tasks before conversion: customers and vendors synchronised to business partners, finance inconsistencies in general ledger, asset accounting and material ledger resolved, and data volume reduced through archiving and clean-up. Business teams own most of the decisions: which accounts are obsolete, which duplicates survive, how the books reconcile. Fix these in ECC first, test with protected copies, and reconcile against ECC afterwards.

A brownfield conversion is often described as the technical route to S/4HANA: convert the existing system, keep the configuration, keep the history, avoid a big redesign. That description is accurate, and it is also why business teams sometimes step back and leave it to IT.

The catch is in the word "keep". A conversion keeps everything, including the supplier entered three times, the customer with no tax number, the asset that never reconciled. In a new implementation, loading data forces a cleansing step. In a conversion, nothing forces it except the conversion checks themselves, and those only catch what blocks the move, not what will annoy users for years.

## What a conversion does with your data

The technical run converts the database and application in place. If you want to understand that part, our guide to [SUM with DMO](/blog/sum-with-dmo) explains it. For business teams, the important point is simpler: the data that exists in ECC on conversion weekend is the data you will run S/4HANA with on Monday.

That makes the months before conversion the cleansing window. Anything not fixed in ECC is either fixed during conversion under time pressure, or carried into the new system.

## The pre-conversion data work SAP expects

SAP's guidance on preparing for a system conversion asks you to resolve the pre-conversion items flagged by the SAP Readiness Check before the technical conversion begins. Several of them are data tasks that need business decisions:

| Pre-conversion item | Who decides | What happens if it is left |
| --- | --- | --- |
| Customers and vendors synchronised to business partners | Sales, procurement, finance | Conversion cannot proceed; customer vendor integration is a prerequisite |
| Finance inconsistencies in general ledger, asset accounting and material ledger | Finance controllers | SAP describes resolving these before conversion as critical |
| Data volume reduction and archiving | Process owners, audit, legal | More data to convert, test and reconcile, and longer downtime |
| Simplification items affecting your processes | Process owners with IT | Functions you use may change or disappear |

## Business partner conversion: your customers and vendors

In S/4HANA the business partner is the single entry point for customers and suppliers, and the old customer and vendor transactions such as XD01 and XK01 are no longer available. Before a conversion, every customer and vendor you keep must be synchronised to a business partner through customer vendor integration.

That is a technical process, but it fails on business data: accounts missing mandatory fields, inconsistent addresses, companies that are both customer and vendor under different names, and accounts nobody has used in years. Sales, procurement and finance need to decide which accounts to block or archive, which duplicates to merge in ECC first and who fixes the gaps. Our guide to [business partner conversion](/blog/business-partner-conversion-s4hana) covers the detail.

## Finance: reconcile the books before you convert

Finance inconsistencies are easy to live with in ECC and hard to live with during a conversion. SAP's Financial Data Quality report highlights problems in the general ledger, asset accounting and the material ledger, and SAP's preparation guidance calls resolving them before conversion critical.

Controllers should own this list early, close open questions with auditors, and agree which period-end the conversion will be measured against. Our guide to [finance data migration to S/4HANA](/blog/finance-data-migration-s4hana) explains the reconciliation points that matter.

## Carry less: archive and retire

Every record you convert is a record you test and reconcile. Old documents, completed orders and inactive master data can often be archived or blocked before conversion. The decision needs audit and legal input, because retention rules differ by country and record type, but the payoff is direct: a smaller system converts faster and is easier to check.

## Duplicates and inconsistencies

A conversion does not merge duplicates for you. If the same material exists twice, both convert. If plant data is inconsistent with company code settings, it converts that way. Profiling master data before conversion shows the scale: exact duplicates, near duplicates found by fuzzy matching, missing mandatory fields and values that break your own business rules. Fixing them in ECC, with the business owner deciding which record survives, is cheaper than fixing them in S/4HANA with users already transacting. Our guide to [SAP data cleansing for S/4HANA](/blog/sap-data-cleansing-s4hana) covers the method.

## A pre-conversion checklist for business teams

| Team | Data tasks before conversion |
| --- | --- |
| Finance | Resolve ledger, asset and material ledger inconsistencies; agree the reconciliation period; review open items |
| Procurement | Block or archive inactive vendors; merge duplicate suppliers; complete tax and bank data |
| Sales | Retire inactive customers; resolve customer and vendor overlaps; complete addresses and tax data |
| Supply chain | Clean duplicate materials; review plant and storage location data; close obsolete orders |
| Master data team | Profile all domains; route issues to owners; track fixes to closure |

## Plan the cleansing window

Cleansing in ECC competes with daily operations, so it needs a plan rather than good intentions. Set a measured baseline per domain, agree targets with each owner, and track fixes weekly so the steering committee sees progress in numbers. Re-profile before every rehearsal, because new duplicates and incomplete records keep arriving while ECC runs. Freeze master data changes for a short period before conversion weekend so the final rehearsal and the real conversion start from the same data. Teams that treat cleansing as a workstream with owners, targets and a deadline finish it; teams that treat it as background work usually carry most of it into S/4HANA.

## Test with protected copies

Conversions are rehearsed on copies of production: sandbox and quality systems built from real data so the conversion can be run and checked several times. Those copies contain the same personal and commercial data as production. Masking it before testers and consultants work in those systems protects people's data without losing the realistic patterns that make a rehearsal meaningful.

## After conversion: reconcile against ECC

When the conversion is complete, finance and process owners need evidence that nothing was lost or changed: record counts, balances and key fields compared between the source ECC and the converted S/4HANA system, object by object. Agree this method before the first rehearsal so every rehearsal produces the same evidence, and the final one becomes your sign-off.

## Where deKorvai fits

For brownfield programmes, deKorvai supports the business side of preparation. It profiles ECC data against your rules, detects duplicates and inconsistencies, and routes problem records to their owners for cleansing and enrichment before conversion. Sandbox and QA copies used for rehearsals can be scrambled with predefined profiles, so test systems stay realistic without exposing personal data. After conversion, deKorvai reconciles the converted data with the source ECC, giving finance and process owners the evidence they need to sign off.

## Key takeaways

- **A conversion keeps everything,** so the months before it are your cleansing window.
- **Business partner conversion and finance reconciliation** are prerequisites that need business decisions.
- **Archive and retire before converting** to reduce test and reconciliation effort.
- **Fix duplicates in ECC,** with owners choosing the surviving record.

## SAP brownfield conversion data, answered

### What is an SAP brownfield conversion?

It is a system conversion of an existing SAP ECC system to S/4HANA that keeps configuration, custom developments and historical data, rather than building a new system and loading selected data.

### Does a brownfield conversion clean the data?

No. The data in ECC at the time of conversion is the data you run S/4HANA with. Cleansing has to happen before conversion, apart from what the conversion checks force you to fix.

### What data must be fixed before an S/4HANA conversion?

SAP's preparation guidance includes synchronising customers and vendors to business partners, resolving finance inconsistencies in general ledger, asset accounting and the material ledger, and reducing data volume through archiving and clean-up.

### Is business partner conversion mandatory for brownfield?

Yes. Customer vendor integration must be in place before converting, because S/4HANA uses the business partner as the single entry point for customers and suppliers.

### How do we prove a conversion did not change our data?

Compare record counts, balances and key fields between the source ECC and the converted S/4HANA system for each object, using a method agreed before the first rehearsal, and have finance and process owners sign the result.
