---
title: "The Missing Layer in Healthcare Revenue Cycle Management"
subtitle: "Why domain-aware intelligence is the gap generic AI cannot fill"
summary: "EHRs digitised the claims process without fixing it. Before AI repeats the pattern, it's worth asking what the intelligence layer is actually learning from."
date: 2026-04-20
category: "Revenue cycle & claims"
tags: ["Denials", "Clinical coding", "AI"]
status: published
readingMinutes: 5
cover:
  src: /images/missing-layer-cover.png
  alt: "The missing layer in healthcare revenue cycle management"
---

We have been here before. About ten to fifteen years ago, EHR adoption was the conversation — every health system under pressure to digitise, vendors promising transformation, procurement teams writing cheques. The documentation burden would be solved. Denial rates would fall. Revenue cycle operations would finally run smoothly.

Then the systems went live. And many of the same problems remained.

Claims were still being denied. Coding errors still slipped through. Prior authorisations were still misaligned. Incomplete documentation still caused rework. The process had been digitised. It had not been fixed.

Before the healthcare industry repeats this pattern with AI, it is worth pausing on a few questions — not to dismiss AI adoption, but to ensure it actually solves something this time.

How has your EHR system performed against the problems it was supposed to solve? What challenges existed pre-EHR that still exist today? And if those problems persist, what exactly is AI being built on top of?

---

The honest answer, in many health systems, is that AI is being layered onto a process that was never fixed. Denial rates have not meaningfully improved since widespread EHR adoption. Coding errors, missing information, prior authorisation mismatches, and incomplete documentation remain the leading causes of claim denial — the same list that existed before EHRs. Digitising the workflow moved the paperwork to a screen. It did not change the underlying logic.

Some vendors have recognised this and added intelligence layers — denial prediction tools, pattern recognition, analytics dashboards. The technology exists. The results have been mixed. And the core problems persist.

> Could it be that the intelligence layer is failing not because of the technology, but because of what the technology is learning from?

---

Most RCM systems, including those with AI-powered analytics, operate in what I would describe as linear motion: a claim is submitted, denied, reworked, and resubmitted. The process loops, but it does not truly learn — at least not in any way grounded in why the denial happened at the source.

![The claim denial cycle: submitted, denied, reworked, resubmitted](/images/denial-cycle.png)

Here is the problem. A denial prediction model can tell you that claims with a certain code combination have a high denial rate. What it often cannot tell you is why — because that requires understanding what the ICD-10 coding rules actually say, how primary diagnosis selection logic works, what a specific payer's coverage criteria means in practice, and how a clinician's documentation maps to what a coder is expected to capture. These are not data problems. They are domain problems. And most intelligence layers are built without that domain foundation.

The result is a system that learns the pattern of failure without understanding its cause. It can predict a denial. It cannot prevent the clinical documentation or coding decision that made the denial inevitable.

---

What is missing is not more AI. It is domain-aware intelligence — a cyclic system that learns from denials at the level of clinical coding logic, documentation integrity, and payer policy alignment, and feeds that understanding back into the workflow before the claim is ever submitted.

Cyclic means the system does not just process outcomes — it builds knowledge from them. A denial comes in, the system identifies the specific coding or documentation decision that caused it, flags similar patterns in claims yet to be submitted, and updates the workflow for the coder or administrative staff handling those claims. The learning loop runs at the level of the domain, not just the data.

Consider a denial driven by primary diagnosis sequencing — a common issue under ICD-10-CM where the order of diagnosis codes affects both DRG assignment and payer reimbursement. A standard analytics system will flag the denial rate. A domain-aware system will identify that coders are consistently applying a sequencing rule incorrectly against a specific payer's policy, surface that pattern before submission, and prompt a review. The intervention happens upstream. The denial never reaches the payer.

That is the difference between intelligence that processes failure and intelligence that prevents it.

---

The question worth asking before the next AI investment is not whether the tool has an intelligence layer. It is whether that intelligence layer understands the clinical and operational domain it is working in — coding rules, documentation standards, payer policy nuances — or whether it is pattern-matching on outcomes it does not fully understand.

We fixed the paperwork. We have not yet fixed the knowledge gap underneath it. Until we do, the same list of denial reasons will follow us into every new technology we adopt.

You can fact-check this against your own denial data and tell me if I am wrong.
