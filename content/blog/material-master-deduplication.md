---
title: "Material Master Deduplication: Find and Merge Duplicates Before S/4HANA"
excerpt: "Find and resolve duplicate materials before S/4HANA: why they appear, how fuzzy matching finds them, who picks the survivor and what happens to stock."
metaTitle: "Material Master Deduplication Before S/4HANA"
metaDescription: "Find and resolve duplicate materials before S/4HANA: why they appear, how fuzzy matching finds them, who picks the survivor and what happens to stock."
tag: "Master Data"
author: "Prakash Palani"
slug: "material-master-deduplication"
topic: "master-data"
subtopic: "duplicates-deduplication"
teams: ["procurement", "supply-chain-manufacturing"]
publishedAt: "2026-12-23"
---

**The short answer.** Material master deduplication finds materials that describe the same item under different numbers and resolves them to one surviving record before S/4HANA. Duplicates appear through free-text descriptions, plants creating their own materials and supplier part numbers, and they split spend, inflate inventory and confuse planning. Exact matching misses most of them, so use fuzzy matching on normalised descriptions and key attributes, then let procurement and plant owners confirm matches and choose the survivor. Move stock and open orders to the survivor, block the duplicates, keep an old-to-new cross-reference and migrate only the survivors.

Ask a procurement team how many different materials they buy, and they will give you a number from SAP. Ask them how many different items they actually buy, and the honest answer is lower. The gap is duplicates: the same physical item created more than once, under different numbers and descriptions, often in different plants.

An S/4HANA migration is the best chance most companies get to close that gap. Duplicates that cross into the new system will be referenced by new orders, stock and bills of material from the first day, and they become much harder to remove afterwards.

## Why material duplicates happen

- **Free-text descriptions.** "BEARING 6204 2RS", "BRG 6204-2RS" and "Ball bearing 6204 sealed" are the same part to a technician and three different strings to a system.
- **Local creation.** Plants or business units create materials themselves when they cannot find an existing one quickly.
- **Supplier part numbers.** The same item bought from two suppliers gets created twice, once per supplier code.
- **Acquisitions and consolidations.** Merging systems brings in materials that already exist under other numbers.
- **Weak search.** If searching takes longer than creating, people create.

## What duplicates cost the business

| Area | Effect of duplicate materials |
| --- | --- |
| Procurement | Spend is split across numbers, so volume discounts and supplier consolidation are missed |
| Inventory | Stock of the same item sits under different numbers; one plant reorders while another has surplus |
| Planning | MRP plans each number separately, creating excess or shortages |
| Maintenance | Technicians cannot find the spare part that is already on the shelf |
| Reporting | Spend, usage and inventory reports understate concentration and overstate variety |

These costs rarely show up as one large number. They appear as small inefficiencies spread across buyers, planners and storerooms, which is why duplicates survive for years. Our guide to the [cost of duplicate master data](/blog/cost-of-duplicate-master-data) covers the wider impact.

## Finding duplicates: why exact matching is not enough

Exact matching on description or manufacturer part number catches only the easiest cases. Real duplicates differ in spacing, abbreviations, word order and spelling. Finding them takes two steps:

1. **Normalise.** Standardise case, remove punctuation and noise words, expand common abbreviations and separate key attributes such as size, standard or grade from the description.
2. **Match fuzzily.** Compare normalised descriptions and attributes using similarity measures that tolerate typing differences and phonetic variations, and score each candidate pair. Our guide to [fuzzy duplicate detection](/blog/fuzzy-duplicate-detection-sap) explains the techniques.

Matching on description alone produces false matches: two bearings of different sizes can look similar. Combining description similarity with attributes such as material group, base unit of measure, manufacturer part number and key characteristics makes the scores far more reliable.

## People decide, tools propose

A matching tool should propose candidate duplicates with a score and the evidence. The decision belongs to people who know the items: procurement, plant engineering or maintenance planners. Group candidates by material group and send each owner only their groups. For each confirmed set, the owner chooses the surviving material, usually the one with the best data, the most usage or the preferred supplier relationship.

| Match score | Suggested handling |
| --- | --- |
| High, with matching attributes | Fast confirmation by owner, often in bulk |
| Medium, or attributes partly differ | Owner review with evidence side by side |
| Low | Not a duplicate unless the owner knows otherwise |

## Resolving duplicates in SAP

A material that has history is not simply deleted. The usual approach is:

- **Move what is live** to the surviving material: stock, open purchase and production orders, bills of material and info records, or let open items run out.
- **Block the duplicate** so it cannot be used for new transactions, and flag it for deletion or archiving once history allows.
- **Record the cross-reference** from every duplicate number to its survivor.

In a migration, you have an extra option: migrate only the survivors and use the cross-reference to point open items and stock from the duplicates to the surviving material in S/4HANA. That leaves the duplicates behind in ECC.

## Combine with activity checks

Deduplication and activity checks work well together. Before matching, filter out materials with no stock, no open orders, no bill of material use and no recent purchasing or sales documents. Many of those will not be migrated at all, which shrinks the matching job and lets owners focus on the materials that matter.

## Duplicates across plants and systems

Some duplicates are not errors in one system but the meeting of two. When plants ran separate systems, or an acquired company brings its own catalogue, the same item arrives with a different number from each source. Match across sources before loading, not within each source separately, and agree one numbering approach for the new system. Keep the cross-reference per source, so every open order and stock balance from each legacy system can be pointed to the right surviving material.

## What to measure

- **Candidate duplicates found** per material group, and the share confirmed by owners.
- **Review rate** per owner, so the plan reflects how quickly decisions are actually made.
- **Materials resolved** before each mock migration, tracked as a trend.
- **New duplicates created** after go-live, by plant and group.

These numbers turn deduplication from a vague clean-up into a workstream the steering committee can follow.

## Stop new duplicates after go-live

Cleansing once is not enough if the same habits continue. After go-live, check new material requests against existing materials before creation, using the same matching rules, and route likely duplicates to the requester with the existing match. Make searching easier than creating. Monitor duplicate rates by plant and material group so owners can see whether the problem is returning. A [golden record](/blog/what-is-a-golden-record) approach keeps one trusted version per item.

## A realistic plan

Start with one material group with known pain, such as spare parts or packaging. Run profiling and matching, have the owner review the candidates and measure how long it took. That pilot gives you the review rate per owner and the share of real duplicates, which lets you plan the rest of the catalogue honestly instead of guessing.

## Where deKorvai fits

deKorvai extracts material data across its views, from basic and plant data to sales, storage, warehouse and valuation data, and checks activity against production orders, bills of material, purchasing and sales documents and stock. AI fuzzy matching using techniques such as Levenshtein and Jaro-Winkler similarity and phonetic encoding finds near duplicates, and candidate records are routed to the responsible users for review and correction. In one documented case, deKorvai scanned more than 120,000 material master records and detected over 92% of duplicates, with 60% less manual effort, more than 99% transaction integrity and cleansing four times faster.

## Key takeaways

- **Duplicates split spend, inflate stock and confuse planning.**
- **Normalise, then match fuzzily** on descriptions plus key attributes.
- **Owners confirm matches and choose survivors;** tools only propose.
- **Migrate survivors with a cross-reference** so open items land correctly.

## Material master deduplication, answered

### What is material master deduplication?

It is finding materials that describe the same physical item under different numbers, confirming them with the owners, choosing one surviving record and resolving the duplicates, ideally before migrating to S/4HANA.

### Why does exact matching miss duplicate materials?

Duplicates usually differ in abbreviations, spacing, word order and spelling. Normalising descriptions and using fuzzy matching with key attributes finds far more of them than exact matching.

### Who should decide which duplicate material survives?

The people who know the items, such as procurement, plant engineering or maintenance planners. The survivor is usually the material with the best data, the most usage or the preferred supplier relationship.

### Can duplicate materials be deleted in SAP?

Materials with history are usually not deleted outright. Live stock and open orders are moved to the survivor or allowed to run out, the duplicate is blocked for new use and later flagged for deletion or archiving.

### How do we stop duplicates returning after go-live?

Check every new material request against existing materials using the same matching rules, make searching easier than creating, and monitor duplicate rates by plant and material group.
