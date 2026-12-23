---
title: "SAP Master Data Migration: Objects, Load Order and Who Signs Off"
excerpt: "A business guide to SAP master data migration: which objects move, the order they load in, who owns each one and what sign-off should prove before go-live."
metaTitle: "SAP Master Data Migration: Objects and Load Order"
metaDescription: "A business guide to SAP master data migration: which objects move, the order they load in, who owns each one and what sign-off should prove before go-live."
tag: "Master Data"
author: "Prakash Palani"
slug: "sap-master-data-migration"
topic: "sap-transformation"
subtopic: "migration-objects"
teams: ["data-governance-teams"]
publishedAt: "2026-12-23"
---

**The short answer.** SAP master data migration moves the records every process depends on: business partners for customers and suppliers, materials, bills of material, purchasing info records, fixed assets, banks and general ledger accounts. They load in dependency order, because a purchasing info record needs its supplier and material to exist first, and open orders need all three. Each object needs a named business owner who agrees the selection rules, fixes failed records and signs off the result against counts, key fields and a functional test. Treat the rules as one set, reused for every mock and for cutover.

Every S/4HANA migration plan has a long list of objects. Most of them are transactions: open orders, balances, invoices. But those cannot load until the master data underneath them is in place and correct. A purchase order with an unknown supplier fails. An inventory balance for a material that does not exist fails. A wrong unit of measure on a material quietly breaks every order that uses it.

This guide is the overview. It lists the master data objects most programmes migrate, the order they load in, who should own each one and what their sign-off should prove. Each object links to a detailed guide.

## The master data objects most programmes migrate

| Object | Depends on | Business owner | Detailed guide |
| --- | --- | --- | --- |
| General ledger accounts and banks | Organisational structure | Finance | [Finance data](/blog/finance-data-migration-s4hana) |
| Business partners: customers | Organisation, accounts | Sales and credit | [Customer master](/blog/customer-master-migration-sap) |
| Business partners: suppliers | Organisation, accounts, banks | Procurement and payables | Business partner |
| Materials | Organisation, units, plants | Supply chain and product data | Material master |
| Bills of material | Materials | Engineering and production | [BOM migration](/blog/bill-of-materials-migration-s4hana) |
| Purchasing info records | Suppliers, materials | Procurement | [Info records](/blog/purchasing-info-record-migration-s4hana) |
| Fixed assets | Accounts, cost centres | Asset accounting | [Fixed assets](/blog/fixed-asset-migration-s4hana) |

Your list may be longer: routings, price conditions, quality data, equipment. The same principles apply to each.

## One change that touches everything: the business partner

In S/4HANA, customers and suppliers are maintained as business partners. The separate customer and vendor maintenance transactions of ECC are no longer available, and one organisation that is both customer and supplier can be one business partner with two roles. That makes business partners the first master data object most teams wrestle with, and often the one with the most duplicates. Our guide to what a business partner is in S/4HANA explains the model.

## Why load order matters

Master data objects reference each other. A purchasing info record links a supplier to a material. A bill of material links components to a parent material. A fixed asset points to accounts and cost centres. If the referenced object is missing or was rejected, the dependent object fails too, and the errors multiply down the chain.

A typical sequence looks like this:

1. **Organisational structure and configuration** are set up in the target, not migrated as data.
2. **Accounts and banks** so partners and assets have something to point to.
3. **Business partners** for customers and suppliers.
4. **Materials,** with all the views your processes need: basic, plant, sales, storage, warehouse and valuation data.
5. **Dependent master data** such as bills of material and purchasing info records.
6. **Fixed assets,** usually with their values as of cutover.
7. **Open transactions,** which need all of the above.

Good tooling checks dependencies before loading. If an open purchase order refers to a supplier that was not migrated, it should be held back and the owner told why, rather than failing in the target.

## Decide what comes across

Not every record in ECC or a legacy system deserves to move. The usual test is activity. A supplier with no purchase orders, goods receipts, invoices or finance postings for several years can be left behind. A material with no stock, no open orders, no bill of material use and no production orders is the same. These rules should be written down, agreed with the owner and applied the same way in every load, so the scope does not drift between rehearsals.

## The quality problems that show up first

- **Duplicates.** The same supplier, customer or material held more than once, often with small spelling differences.
- **Missing mandatory data.** Tax numbers, bank details, units of measure or plant data that S/4HANA requires.
- **Inconsistent values.** Free-text fields used for codes, mixed formats, old values that no longer exist in the target configuration.
- **Broken references.** Records pointing to partners, materials or accounts that are out of scope.

Profiling all objects before the first mock load shows the scale of each, so owners can plan fixes rather than react to load errors.

## Who signs off, and against what

Sign-off should not be a signature on a spreadsheet nobody read. For each object, the owner should see:

| Evidence | What it proves |
| --- | --- |
| Record counts: selected, loaded, rejected | Nothing went missing without an explanation |
| Key field comparison between source and target | Values arrived unchanged or transformed as agreed |
| List of rejected records with reasons and status | Every failure is fixed or consciously excluded |
| A short functional test | The data works in a real process: an order, a receipt, a payment |

The same evidence produced for every mock migration builds confidence. By the final rehearsal, owners are signing something they have seen improve several times.

## Use the same rules in every mock

Master data rules tend to be refined over several mock migrations: a selection rule tightened, a mapping corrected, a validation added. Keep them in one controlled set and run them the same way each time. Rules rebuilt by hand for each mock are the most common reason a problem fixed in mock two returns in mock four.

## Several sources, one master

When S/4HANA replaces more than one system, master data from each source meets for the first time. The same supplier may appear in three systems with three numbers and three spellings, and the same part may be described differently in each plant. Deduplicate across sources before loading, decide which record survives and keep a cross-reference from every old number to the new one. That cross-reference is what lets open orders, balances and history from each source find the right master record in S/4HANA.

## After go-live: keep it clean

Master data starts to drift from the day after go-live, as new records are created under new processes. Running the migration's validation rules as ongoing checks, and routing failures to the same owners, keeps the quality you paid for. Our guide to [master data management](/solutions/master-data-management) covers the operating model.

## Where deKorvai fits

deKorvai's documented use cases follow this pattern. For suppliers, it extracts address, company code and purchasing data, checks activity against purchase orders, goods receipts, invoices and finance line items, profiles for invalid and duplicate records, and migrates the result as business partners. For materials, it extracts basic, plant, sales, storage location, warehouse and valuation data and checks activity against production orders, bills of material, purchasing and sales documents and stock. Dependent objects such as open purchase orders are only migrated when their supplier and material are in place; otherwise the owner is told. Invalid records are emailed to the responsible user for correction, and valid records go through Migration Cockpit staging tables, simulation and load, followed by reconciliation.

In a recent programme, that approach reconciled around 20 million master records. Read the [case study](/case-studies/ecc-mdg-master-data-reconciliation).

## Key takeaways

- **Master data loads first** and decides whether everything after it succeeds.
- **Load in dependency order** and hold back records whose references are missing.
- **Use activity rules to set scope,** agreed with each owner.
- **Every object needs a named owner** who signs off against evidence.

## SAP master data migration, answered

### What is SAP master data migration?

It is moving the reference records that processes depend on, such as business partners, materials, bills of material, purchasing info records, fixed assets, banks and accounts, from ECC or a legacy system into S/4HANA, before open transactions are loaded.

### In what order should SAP master data be loaded?

In dependency order: accounts and banks, then business partners, then materials, then dependent objects such as bills of material and purchasing info records, then fixed assets, then open transactions. Organisational structure is configured in the target first.

### How do we decide which master data to migrate?

Use activity rules agreed with each owner, for example suppliers with recent purchase orders, invoices or postings, and materials with stock, open orders or bill of material use. Apply the same rules in every load.

### Who should sign off master data migration?

A named business owner per object, such as procurement for suppliers or supply chain for materials, using evidence: counts, key field comparisons, rejected records with reasons and a short functional test.

### What changes for customer and supplier data in S/4HANA?

Both are maintained as business partners. The separate ECC customer and vendor maintenance transactions are no longer available, and an organisation that is both can be one business partner with two roles.
