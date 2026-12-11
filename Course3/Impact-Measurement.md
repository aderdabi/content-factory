# Impact Measurement: From Material Topics to Measured Impact

## A Complete LMS Course Build Specification

**Version 1.0, December 2026**

**Based on:** eight source decks and papers supplied by the course owner: *Introduction to Impact Measurement*; *Intro to Climate Impact Action Plan*; *Climate Impact Pre-Assessment*; *Developing your Theory of Change*; *Life Cycle Assessment*; *Adaptation & Resilience Impact: A measurement framework for investors* (Adaptation and Resilience Investors Collaborative, April 2024; UNEP Finance Initiative acted as secretariat); *Adaptation and Resilience Validation*; and *Social Assessment*. Gap content on GHG accounting, double materiality, human rights due diligence, avoided emissions, impact valuation and nature assessment drawn from recognised standards and frameworks, verified December 2026 (see Part 10.5).

**Companion courses:** this is the third course in the series, after *Sustainable Business Models for Startups* and *Climate Fundamentals: from Climate Risk to Adaptation Venture*. It shares their build conventions and asset structure but deliberately diverges on audience, tone and visual identity: those two courses address founders, this one addresses corporate practitioners.

---

# PART 0: INSTRUCTIONS FOR CLAUDE CODE (READ FIRST)

This document is a **complete build specification**. Your job is to generate every asset of an 8-module e-learning course for an LMS. Everything you need is written out in full in Parts 2 to 9: reading content, video scripts, slide-by-slide specifications with image-generation prompts, concept-visual prompts, quizzes with answer keys, and exercises. Do not invent new content; expand, format and produce assets from what is specified here. Do not introduce em dashes anywhere in generated text.

## 0.1 Assets to generate per module

For **each** of the 8 modules, produce:

1. **Reading content**: an HTML (or LMS-native) lesson page built from the "Reading Content" section of the module. Keep all headings, callout boxes ("Key Idea", "Caution", "In Practice", "Tool") and figures. Reading time target: 15 to 20 minutes. Embed the module's concept visuals at the positions marked [VISUAL n] in the reading text.
2. **Explainer video** (6 to 9 minutes) consisting of:
   - A slide deck (9 slides, 16:9) built from the "Slide Deck Specification". Each slide has a title, on-slide text (max 25 words), and one generated illustration created from the image prompt provided.
   - A **narration script** (provided verbatim in "Video Script") to be recorded as voice-over or presented by a talking-head presenter. Timing cues per slide are given. Total narration runs from roughly 990 words (Module 1, 6:24) to roughly 1,370 words (Module 8, 8:51) at a 155 word-per-minute delivery, with each slide holding for 25 to 60 seconds. The later modules are longer because the methodology content is denser; Modules 1 to 4 sit at 6:24 to 7:41 and Modules 5 to 8 at 7:46 to 8:51.

   *Pacing note.* The video is an orientation to the module, not a substitute for it. In this course the applied work happens in the reading, the platform tool and the exercise, which is why these videos are deliberately shorter than those in the two companion courses. The video's job is to make the learner want to open the tool.
3. **Quiz**: 5 multiple-choice questions. Answer key and answer-specific feedback are provided. Configure: single attempt per question, immediate feedback, 80% pass mark, unlimited retakes of the whole quiz.
4. **Exercise**: one hands-on assignment applying the module to the learner's own organisation. Generate a downloadable worksheet (fillable PDF or editable doc) from the template provided, plus submission instructions, the reviewer rubric, and, where indicated, a **worked model answer** using the course's fictional anchor company (see 0.5).
5. **Concept visuals**: 4 to 5 explanatory diagrams per module (frameworks, matrices, process flows, canvases) generated from the prompts in the module's "Concept Visuals" section. These are teaching diagrams WITH text labels, distinct from the decorative slide illustrations. Use them in the reading pages, as downloadable templates for the exercises, and optionally as extra slides in the videos.

## 0.2 File and naming conventions

```
/course
  /module-1-what-is-impact
    reading.html
    visuals/visual-01.png ... visual-05.png     (concept diagrams, with labels)
    video/script.md
    video/slides/slide-01.png ... slide-09.png  (illustrations, no text)
    video/slides.pptx                            (assembled deck)
    quiz.json                                    (LMS-importable format)
    exercise/worksheet.pdf
    exercise/model-answer.pdf                    (where specified)
  /module-2-company-as-a-system
  /module-3-materiality
  /module-4-impact-logic
  /module-5-carbon-and-footprints
  /module-6-life-cycle-assessment
  /module-7-social-impact
  /module-8-adaptation-resilience-nature
  /workbook
    impact-measurement-workbook.docx             (assembled from all 8 artefacts)
    impact-action-plan-template.docx             (capstone, see Part 10)
```

## 0.3 Global visual style guide

All images are generated with **ChatGPT Image (GPT Image)**. Two distinct image families exist. Prefix every prompt with the matching style block.

**A deliberate departure from the companion courses.** Those two use a warm African landscape palette suited to a founder audience. This course addresses corporate practitioners in offices, factories, warehouses and labs, so the palette is cooler and more institutional while staying in the same family, and the people depicted are professionals in work settings rather than entrepreneurs in fields. Keep this consistent: a learner who takes two of the three courses should see a shared design language but recognise that this one is about their working life.

**FAMILY A: SLIDE ILLUSTRATIONS (no text in image).** Decorative, conceptual images for video slides. Prefix:

> **STYLE PREFIX A:** "Modern flat vector illustration for a corporate sustainability course, clean minimalist professional style, generous white space, colour palette: deep slate blue (#1B3A4B), teal (#2E7D86), leaf green (#3E9B6E), warm sand (#E8DCC8), muted clay (#C96F4A), off-white background (#FAF8F4). Rounded shapes, subtle grain texture. People depicted are diverse professionals of varied ethnicities, ages and genders in work settings: sustainability managers, analysts, factory and warehouse staff, procurement officers, auditors, board members. Settings are offices, meeting rooms, manufacturing floors, distribution centres, laboratories and site visits. Calm, competent, credible, never corporate-stock-photo glossy and never preachy. 16:9 aspect ratio. No text, no letters, no numbers in the image."

**FAMILY B: CONCEPT DIAGRAMS (text labels allowed).** Teaching diagrams for frameworks, matrices and canvases. GPT Image renders short text reliably; every label to render is given in single quotes in the prompt and must be copied exactly. Prefix:

> **STYLE PREFIX B:** "Clean educational infographic diagram, flat design, white background, colour palette: deep slate blue (#1B3A4B), teal (#2E7D86), leaf green (#3E9B6E), warm sand (#E8DCC8), muted clay (#C96F4A). Crisp sans-serif labels, high readability, generous spacing, no decorative clutter. Render ONLY the exact label texts specified in single quotes, no additional words. 16:9 aspect ratio unless stated otherwise."

Rules:

- Family A images must contain no text at all; overlay slide titles and text in the layout tool.
- Family B images contain ONLY the labels specified. If a generation misspells a label, regenerate.
- Recurring visual metaphors to keep consistent across modules: **the impact chain** (five linked boxes left to right), **the iceberg** (waterline with four depth bands), **the four-area value web** (suppliers, operations, products, society), **the double materiality cross** (two axes, inside-out and outside-in), **the five-dimension pentagon**, **the life-cycle ring** (five stages), **the measurement-to-decision arrow** (a number turning into a choice).
- Slide 1 of every module uses the same layout: module number, title, course brand mark, one hero illustration.

## 0.4 Tone of voice (all assets)

Professional, direct, occasionally blunt, never preachy and never breathless. Address the learner as "you", and assume "you" is a competent person with limited time, a real job and internal politics to navigate. Short sentences. British English. Never use em dashes; use commas, colons or separate sentences instead.

**Define every acronym on first use in learner-facing text.** This specification is written for a build team and uses several abbreviations in shorthand; the generated learner material must expand all of them. The ones to watch, because they recur:

| Abbreviation | Expansion on first use |
|---|---|
| GHG | greenhouse gas |
| LCA | life cycle assessment |
| CO2e | carbon dioxide equivalent |
| ESG | environmental, social and governance |
| CSR | corporate social responsibility |
| IRO | impact, risk or opportunity |
| KPI | key performance indicator |
| IPCC | Intergovernmental Panel on Climate Change |
| ARIC | Adaptation and Resilience Investors Collaborative |
| A&R | adaptation and resilience |
| UNGP | UN Guiding Principles on Business and Human Rights |
| SDG | Sustainable Development Goal |
| NDC | Nationally Determined Contribution |
| NAP | National Adaptation Plan |
| TNFD | Taskforce on Nature-related Financial Disclosures |
| SBTN | Science Based Targets Network |
| WBCSD | World Business Council for Sustainable Development |
| UNEP FI | UN Environment Programme Finance Initiative |
| CSRD | Corporate Sustainability Reporting Directive |
| ESRS | European Sustainability Reporting Standards |
| ISSB | International Sustainability Standards Board |
| GRI | Global Reporting Initiative |
| TCFD | Task Force on Climate-related Financial Disclosures |
| HSE | health, safety and environment |
| HR | human resources |

Three abbreviations appear in this specification's module objectives before their definition in the reading body: SDG, LCA and the TNFD and SBTN pair. In the generated material, expand them in the objective as well.

Three tonal rules specific to this course:

**Respect the learner's constraints.** This audience knows what good practice looks like and is usually blocked by data availability, budget, or a colleague who does not want to be measured. Teaching that ignores those constraints reads as naive. Where a method is hard to apply in reality, say so and give the pragmatic version.

**Never moralise.** The learner already cares; that is why they have this job. Content that tries to convince them climate change matters wastes their time and insults them. The energy goes into craft, not motivation.

**Be honest about contested ground.** Impact measurement is a field with genuine methodological disagreement, immature standards and real risk of producing confident-looking numbers that mean nothing. Say where the ground is soft. A practitioner who knows which of their numbers are weak is more use than one who believes all of them.

## 0.5 The course's running thread

**The spine of the course is one sentence: every measurement exists to support a decision.** Measurement that changes nobody's behaviour is a cost centre with a report attached. Each module returns to this: what decision does this number serve, who makes that decision, and would a different number change it? Build this as an explicit recurring callout, styled consistently, headed **"Which decision does this serve?"**

**The methodological spine is the Five Dimensions of Impact** (What, Who, How much, Contribution, Risk), introduced in Module 4 and reused in Modules 5, 6, 7 and 8 and in the capstone. Teach it once, properly, then reuse the same five-part structure to interrogate every method that follows. Learners should finish able to apply it from memory to any impact claim they meet.

Learners work on **their own organisation** throughout. Every exercise adds one artefact to their **Impact Measurement Workbook**:

| Module | Workbook artefact |
|---|---|
| 1 | Impact Rationale Brief |
| 2 | Value Web Impact Map |
| 3 | Double Materiality Assessment |
| 4 | Theory of Change and Indicator Set |
| 5 | Organisational Footprint Scoping Note |
| 6 | Comparative LCA and Avoided Impact Calculation |
| 7 | Social Goals Self-Assessment |
| 8 | Adaptation and Resilience Characterisation |

The capstone assembles all eight into an **Impact Action Plan** (Part 10).

**The anchor company.** Worked examples and model answers use a single fictional company carried through all eight modules, so that learners see one complete worked case rather than eight disconnected fragments. Build it as follows and keep every detail consistent:

> **MERIDIAN FOODS.** A mid-sized European food manufacturer, roughly 1,400 employees, turnover around €480 million. Produces chilled ready meals and ambient sauces under its own brand and as a private-label supplier to four large retailers. Three manufacturing sites: one in the Netherlands, two in Spain. Sources tomatoes, dairy, wheat and poultry from a mix of long-term contracted growers in southern Europe and spot-market traders. Operates its own chilled distribution fleet in the Benelux and contracts logistics elsewhere. Has a two-person sustainability team reporting to the Chief Operating Officer, a 2030 emissions target set three years ago without a Scope 3 baseline, one retail customer demanding product-level carbon data within twelve months, and a water-stressed Spanish catchment it has never formally assessed.

Meridian is deliberately constructed to have a realistic mix of easy and hard problems: good Scope 1 and 2 data, poor Scope 3 data, a genuine physical climate exposure, a supply chain with human rights risk, and a commercial deadline forcing the agenda. Every module has something to say about it.

**Real-world cases** are drawn from the source material where they illustrate a measurement point: the **LIMA Africa** validation certificate (Module 8, the single best worked example in the source set), and the **Apollo Agriculture**, **SunCulture**, **Rural Farmers Hub**, **Simusolar**, **Sabon Sake** and **Komaza** causality frameworks (Module 8). These are smaller companies than Meridian, and that is useful: it shows the methods scale down as well as up.

## 0.6 Source mapping (for the build team, not for learners)

| Module | Primary sources | Reused closely | Built new |
|---|---|---|---|
| 1 | *Introduction to Impact Measurement* (whole deck) | Definition of impact measurement; the four business rationales; units of measure; ISO explainer | Impact vs output vs outcome; the vocabulary section (impact / ESG / CSR / sustainability); reporting landscape orientation; the decision test |
| 2 | *Theory of Change* sl. 4-11; *Climate Impact Action Plan* sl. 6; *Social Assessment* sl. 1-2 | Four-area value web; iceberg model; Break-Even goals and Positive Pursuits tables | Boundary setting; operational vs value-chain control; translation of all four areas from startup to corporate scale |
| 3 | None directly | Hotspot logic from *Social Assessment*; stakeholder thinking from *Theory of Change* | **Almost the whole module.** Double materiality is absent from the source set and is the organising method of corporate impact measurement |
| 4 | *Theory of Change* sl. 1-13; ARIC paper §3 and impact pathways | ToC chain; causal pathways; pitfalls; Five Dimensions of Impact; pathways A, B, C | Indicator design; baselines; target setting; translation of Five Dimensions from investor to corporate use |
| 5 | *Introduction to Impact Measurement* sl. 9-18 | Units of measure; ISO explainer; the five methodologies and their standards | **GHG Protocol Scopes 1, 2 and 3 and the 15 Scope 3 categories.** Entirely absent from the sources, which cite only ISO 14064. Also data quality, emission factor hierarchy, the GHG Protocol and ISO convergence |
| 6 | *Life Cycle Assessment* in full; *Theory of Change* sl. 32-34 | Four ISO phases; five life-cycle stages; cradle-to-gate/grave/cradle; comparative LCA; functional unit examples; the seven-step flow; LCA limitations | Avoided emissions done to current guidance; attributional vs consequential framing; translation of the seven-step flow from accelerator app to corporate tool |
| 7 | *Social Assessment* in full | All seven social goals with Ambition / Action / Assessment; every assessment checklist; SDG linkage | UN Guiding Principles, severity and salience; social indicator design; the limits of checklist assessment; SDG-washing caution |
| 8 | ARIC paper in full; *A&R Validation*; *Climate Impact Pre-Assessment* sl. 4 | Hazard, exposure, vulnerability; absorptive/adaptive/transformative; enabling vs adapted; scale, depth, duration; counterfactuals; Climate Causality Framework; maladaptation; LIMA Africa certificate | Corporate framing of A&R (own operations and value chain, not an investment portfolio); brief nature assessment orientation |

**Discard list.** Do not carry forward: *Theory of Change* slides 14-31 and 35-37, which duplicate *Introduction to Impact Measurement* almost exactly (note the exception: slides 32 to 34, covering LCA models, the comparative LCA and LCA limitations, are **not** duplicated in that deck and are harvested in Module 6); the Accelerator App URLs and submission mechanics in *Life Cycle Assessment* slides 13 and 23 (replaced by this platform's own tool flow); *Climate Impact Pre-Assessment* slides 5 to 7 (process signposting specific to an accelerator funnel); *A&R Validation* slides 10, 14 and 16 (Zoom poll, grant-efficiency statistics and a stray results-data note that duplicates nothing and belongs to a different presentation); all EIT Climate-KIC housekeeping, presenter and template slides.

**Audience translation note, and this is the single most important instruction in Part 0.** Every source was written for early-stage startups in an accelerator. The learner here is a sustainability, ESG or CSR manager inside an established company, or a professional moving into that role. Translate rather than relabel:

| Source framing | This course |
|---|---|
| "start-up" | the company, the organisation, your business unit |
| Pre-assessment in the Accelerator App | materiality screening and footprint scoping |
| Validation certificate from the programme | internal assurance, third-party verification, limited vs reasonable assurance |
| "Investor appeal", attracting funding | investor relations, customer and procurement requirements, cost of capital |
| The founder decides everything | you must persuade finance, operations, procurement and legal, none of whom report to you |
| One product, one impact | a portfolio of products across multiple sites and a value chain you do not control |
| Impact as a growth story | impact as a managed risk, a reporting obligation and, sometimes, a growth story |

Where a source slide simply cannot be translated, say so in the build note and replace it.

## 0.7 Platform tool integration

The course sits on a platform offering three tools. Exercises drive learners into them, and the reading must prepare the learner to use them rather than describing them abstractly.

| Tool | Used in | What the exercise requires the learner to produce |
|---|---|---|
| **Carbon / LCA calculator** | Modules 5 and 6 | Module 5: an organisational footprint scope and boundary definition, with a first-pass Scope 1 and 2 calculation and a Scope 3 screening estimate. Module 6: a full comparative product calculation with functional unit, business-as-usual reference, emission factors, reference flows and a projection |
| **Adaptation and resilience tool** | Module 8 | A completed Climate Causality Framework, a resilience capacity classification, an enabling-versus-adapted determination, and an initial metric set with scale, depth and duration |
| **Social assessment tool** | Module 7 | A completed self-assessment against the seven social goals, with evidence notes and a prioritised gap list |

Three build rules for tool integration:

1. **Teach the concept before the click.** Every tool exercise is preceded by reading that covers the underlying method, so the learner understands what the tool is doing rather than filling boxes. A learner who cannot explain what a functional unit is will produce a meaningless LCA no matter how good the interface is.
2. **Never let the tool be the authority.** Each tool exercise includes a step requiring the learner to sanity-check the tool's output and state what would make it wrong. Automated calculators produce confident numbers from bad inputs, and this audience will be asked to defend those numbers.
3. **Modules 1 to 4 have no tool.** They are deliberately tool-free: deciding what to measure and why cannot be automated, and a learner who reaches the calculator before doing the materiality work will measure the wrong things accurately. If the platform wants a tool for these modules, the natural candidate is a materiality assessment module, noted in Part 10.6 as a recommended addition.

---

# PART 1: COURSE OVERVIEW

## 1.1 Title and positioning

**Course title:** *Impact Measurement: From Material Topics to Measured Impact*

**Audience:** Sustainability, ESG and CSR managers and analysts inside established companies, and professionals moving into impact roles from adjacent functions such as finance, operations, procurement, risk, communications or consulting. No prior technical training in life cycle assessment or carbon accounting is assumed. Numeracy and general business literacy are assumed.

**Total workload:** roughly 20 hours (8 modules of 2 to 3 hours each: reading, video, quiz, exercise, tool work).

**Format:** Self-paced LMS with integrated platform tools and optional reviewer touchpoints after each exercise. Runs equally well as eight live half-day workshops with the reading set as pre-work.

**What this course is not.** It is not a reporting course. Disclosure frameworks are named, placed and bounded in Module 1 and referenced where directly relevant, but CSRD, ESRS, ISSB, GRI and their mechanics are the subject of a separate course. When a learner asks "what exactly must I disclose", the answer here is "that is the reporting course; this course is about producing numbers worth disclosing".

## 1.2 Course promise

By the end of this course you will be able to take a company you know, work out which of its impacts actually matter and to whom, build a defensible logic connecting what the company does to the change it causes, measure that change using the appropriate methodology, know the limits of each number you produce, and assemble the result into an action plan that someone with a budget will act on.

## 1.3 Module map

| # | Module | Core question | Key methods | Platform tool |
|---|--------|---------------|-------------|---------------|
| 1 | What Is Impact? | What are we actually measuring, and why bother? | Impact chain; impact vs output vs outcome; the four business rationales; the decision test | None |
| 2 | The Company as a System | Where does our impact actually happen? | Four-area value web; iceberg model; Break-Even goals and Positive Pursuits; boundary setting | None |
| 3 | Materiality: Deciding What to Measure | Of everything we could measure, what matters? | Double materiality; impact and financial materiality; severity and likelihood; hotspotting; stakeholder engagement | None |
| 4 | Impact Logic: Theory of Change and the Five Dimensions | How do we connect what we do to the change we cause? | Theory of Change; causal pathways and assumptions; Five Dimensions of Impact; indicator design; baselines and targets | None |
| 5 | Measuring Environmental Impact: Carbon and Footprints | How do we quantify the organisation's footprint? | Units of measure; ISO standards; five footprint methodologies; GHG Protocol Scopes 1, 2 and 3; emission factors; data quality | Carbon / LCA calculator |
| 6 | Life Cycle Assessment and Avoided Impact | How do we measure a product, and claim improvement honestly? | Four ISO phases; functional unit; cradle-to-gate/grave/cradle; comparative LCA and business-as-usual; avoided emissions | Carbon / LCA calculator |
| 7 | Measuring Social Impact | How do we measure impact on people? | Seven social goals with Ambition / Action / Assessment; severity and salience; concerns mechanisms; social indicators | Social assessment |
| 8 | Adaptation, Resilience and Nature | How do we measure resilience, when there is no tonne of CO2? | Hazard, exposure, vulnerability; resilience capacities; enabling vs adapted; Climate Causality Framework; scale, depth, duration | A&R tool |

## 1.4 Learning outcomes

After completing the course, learners can:

1. Distinguish inputs, activities, outputs, outcomes and impact, use the terms impact, ESG, CSR and sustainability precisely, and state for any proposed measurement which decision it serves.
2. Map a company's impacts across suppliers, operations, products and society, set a defensible assessment boundary, and distinguish eliminating negative impact from pursuing positive impact.
3. Conduct a double materiality assessment: identify impacts, risks and opportunities across the value chain, engage stakeholders, score severity and likelihood, set a threshold and defend the resulting list.
4. Build a Theory of Change with explicit causal assumptions, design indicators at output, outcome and impact level, set baselines and targets, and interrogate any impact claim using the Five Dimensions of Impact.
5. Scope and calculate an organisational carbon footprint across Scopes 1, 2 and 3, select and justify emission factors, assess data quality, and choose between the five footprint methodologies for a given question.
6. Conduct a simplified comparative life cycle assessment: define a functional unit, select a business-as-usual reference, apply emission factors and reference flows, project forward, and present avoided impact in line with current guidance.
7. Assess a company against structured social goals, apply severity and salience to prioritise human rights impacts, and recognise where checklist assessment reaches its limits.
8. Characterise a company's adaptation and resilience impact, classify resilience capacities, distinguish enabling from adapted activity, build a Climate Causality Framework, and select metrics covering scale, depth and duration.
9. Assemble all of the above into an Impact Action Plan with objectives, strategies, resource requirements and indicators, and identify which of its numbers are weak.

## 1.5 Assessment and completion

- Each quiz: 5 questions, pass at 4/5 (80%). Unlimited retakes.
- Each exercise: submitted to the Impact Measurement Workbook; reviewer marks complete or revise using the rubric provided. Where a model answer exists, it is released only after submission.
- Certificate of completion: all 8 quizzes passed, all 8 workbook artefacts submitted, and the capstone Impact Action Plan submitted.

---

# PART 2: MODULE 1, WHAT IS IMPACT?

**Module duration:** ~2 hours | **Prerequisites:** none | **Platform tool:** none

**Learning objectives.** After this module you can: (1) define impact and distinguish it from inputs, activities, outputs and outcomes; (2) use the terms impact, ESG, CSR and sustainability precisely, and explain why the confusion between them causes real problems; (3) describe positive and negative, intended and unintended, direct and indirect impact; (4) give four distinct business rationales for impact measurement and identify which apply in your organisation; (5) place the main reporting frameworks without being drawn into their detail; (6) apply the decision test to any proposed measurement.

## 2.1 Reading Content

### 1. A definition, and why the word is slippery

Start with the working definition this course uses throughout.

> **Impact measurement** is the process of quantifying and assessing the social, environmental and economic effects or changes resulting from the activities of an organisation. It involves collecting data, analysing outcomes, and evaluating how an organisation's products, services and operations affect stakeholders and the wider world.

Three things in that definition deserve attention before we go further.

**"Effects or changes resulting from."** Impact is a change caused by you. Not an activity you undertook, not a figure you reported, and not a state of the world you happen to operate in. If a change would have happened anyway, it is not your impact, however much you spent on it. This is the hardest discipline in the field and Module 4 gives it a name: contribution.

**"Social, environmental and economic."** Impact is not a synonym for carbon. Carbon happens to be the best-measured impact, which is a different thing from the most important one. A food manufacturer that cuts emissions while depleting a water-stressed catchment, or while buying from a supplier using child labour, has not had a good impact year.

**"Of an organisation."** You are accountable for more than your own premises. Module 2 is entirely about how far "of an organisation" reaches, and the answer is: considerably further than your legal boundary.

### 2. The impact chain: five words people use interchangeably and should not

This is the most important distinction in the module, and the one most frequently got wrong in corporate sustainability reporting.

| Term | What it is | Meridian Foods example |
|---|---|---|
| **Inputs** | The human, physical and financial resources you commit | €120,000, two full-time staff, a consultant, a data platform licence |
| **Activities** | What you actually do with them | Run a supplier engagement programme with 40 contracted growers |
| **Outputs** | The immediate, tangible results of the activity, countable and directly attributable | 40 growers trained; 32 irrigation audits completed; 28 water management plans written |
| **Outcomes** | The shorter and medium-term changes that follow | Average irrigation water use per tonne of tomatoes falls 18% across participating growers over two seasons |
| **Impact** | The longer-term change in the world, net of what would have happened anyway | Reduced abstraction pressure on the Segura catchment, contributing to maintained water availability for other users and for freshwater habitat |

[VISUAL 1: The impact chain]

**Key Idea.** Most corporate sustainability reporting stops at outputs and calls them impact. "We trained 40 growers" is an output. It tells the reader what you did, not what changed. The sentence only becomes an impact claim when you can say what is different in the world as a result, and how you know.

Why does this matter beyond pedantry? Because outputs are easy, cheap and completely within your control, and outcomes are none of those things. An organisation that measures only outputs will systematically favour activity over effect. It will run more training programmes because training programmes are countable, and it will never find out whether the training worked. Over a few years this produces a sustainability function that is busy, well-reported and not demonstrably changing anything, which is exactly the function that gets cut in a downturn.

**Caution: the chain gets weaker as you move right, and that is not a reason to stop.** Outputs you can count. Outcomes you can usually measure with effort. Impact you often have to estimate, model or argue for. The temptation is to retreat to the left-hand side where the data is clean. Resist it, but be honest about which column a given number comes from. A well-labelled estimate is worth more than a precisely measured irrelevance.

### 3. Four ways of slicing impact

Four distinctions you will need constantly.

**Positive and negative.** Companies describe positive impact enthusiastically and negative impact reluctantly, which is why most corporate impact reporting is less useful than it looks. Your impact is the net of both. A credible impact position names the harms as specifically as the benefits.

**Intended and unintended.** You will be held responsible for both. Unintended impact is where the reputational and legal damage lives, because it is the part nobody was watching. Module 8 covers the climate version of this under the name maladaptation: an intervention that reduces one risk while creating another.

**Direct and indirect.** Direct impact arises from your own activity. Indirect impact arises through others: your suppliers, your customers using your product, the behaviour your product makes possible. For most companies, and certainly for Meridian, the great majority of impact is indirect. This is uncomfortable because indirect impact is where you have the least data and the least control, and it is also where the number is biggest.

**Actual and potential.** An actual impact has occurred. A potential impact might. Both matter, and they are assessed differently: an actual negative impact is judged on how severe it is, while a potential one is judged on severity and how likely it is. Module 3 uses this distinction as the core of materiality scoring.

### 4. Impact, ESG, CSR, sustainability: say what you mean

These four words are used interchangeably in ordinary corporate conversation, and the confusion is not harmless. It produces meetings where four people agree on a course of action while meaning four different things.

| Term | What it actually refers to | Direction of view | Who typically owns it |
|---|---|---|---|
| **CSR** (corporate social responsibility) | The older tradition: a company's voluntary obligations to society, historically expressed through philanthropy, community programmes and codes of conduct | Inside-out, discretionary | Communications, HR, foundation |
| **Sustainability** | The substantive question of whether an activity can continue without degrading the systems it depends on | Both directions, substantive | Operations, strategy, sustainability team |
| **ESG** (environmental, social and governance) | A *risk and investment* vocabulary: the environmental, social and governance factors that may affect a company's financial performance and therefore its valuation | Outside-in, financial | Investor relations, risk, finance |
| **Impact** | The actual change the company causes in the world, positive and negative, regardless of whether that change affects the company's own finances | Inside-out, substantive | Sustainability team, increasingly with finance |

[VISUAL 2: Four words, two directions]

**Key Idea: ESG and impact are not the same thing and are not even pointed the same way.** ESG asks how the world affects your company's value. Impact asks how your company affects the world. A company can have an excellent ESG rating and a poor impact, because ESG ratings largely measure the quality of your risk management and disclosure, not the consequences of your business. This is not a scandal, it is a category difference, and knowing it will save you from a great many bad conversations.

**In practice.** When a colleague says "we need to improve our ESG", ask which they mean: our rating, our risk exposure, our disclosure, or our actual effects. The answer determines who should be in the room. If they mean the rating, this is an investor relations and disclosure project. If they mean our effects, it is this course.

### 5. Why measure at all? Four business rationales

Measurement is expensive. Here are the four reasons companies do it anyway, each with its own internal sponsor. Work out which of them is true in your organisation, because that determines who will fund you.

**Strategy and improvement.** You cannot manage what you have not measured, and you cannot prioritise without comparing. Measurement identifies where you fall short of your goals, where the biggest reductions are available per euro spent, and whether last year's intervention worked. It also supports target setting, which is otherwise guesswork. *Internal sponsor: strategy, operations, the executive committee.*

**Supply chain and procurement.** Understanding your suppliers' environmental and social performance changes procurement decisions, and it surfaces risk: a supplier in a water-stressed basin or a region with labour abuses is a supply continuity problem as well as an ethical one. Measurement is also increasingly a condition of being someone else's supplier. *Internal sponsor: procurement, supply chain, risk.*

**Market, customers and capital.** Impact data provides the transparency that customers and investors increasingly require. For a business-to-business supplier this is often not a soft preference but a hard tender requirement: Meridian's retail customer asking for product-level carbon data within twelve months is a revenue condition, not a sustainability aspiration. *Internal sponsor: sales, key account management, investor relations.*

**Legal and regulatory compliance.** Disclosure obligations, due diligence obligations and claims regulation all now require measurement. Equally important, measurement protects you: the fastest route to a greenwashing problem is a marketing claim unsupported by a number you can defend. *Internal sponsor: legal, compliance, company secretary.*

[VISUAL 3: Four rationales, four sponsors]

**Caution: the rationale you lead with changes what you build.** A measurement system built for compliance optimises for completeness and auditability, and tends to be slow and comprehensive. One built for strategy optimises for decision-relevance and speed, and tolerates rough numbers in unimportant places. One built for a customer tender optimises for the specific boundary and methodology that customer demands. These are different systems. Many sustainability teams fail because they try to build one system serving all four purposes at once, on a two-person team, in year one. Choose the dominant purpose, build for it, and extend.

### 6. Which decision does this serve?

Here is the test this course applies to every measurement it teaches. Before you commit resources to producing a number, answer three questions:

1. **Which decision does this number serve?** Name the decision, not the topic. "Understanding our water use" is not a decision. "Whether to re-contract the Murcia growers for 2029" is.
2. **Who makes that decision, and when?** If the answer is nobody, or not for three years, the measurement can wait.
3. **Would a different value change the decision?** If the decision is the same whether the number is 12 or 120, you do not need the number. You need a different number, or no number.

[VISUAL 4: The decision test]

This test is not an argument for measuring less. It is an argument for measuring in an order that produces usable answers early. Applied honestly, it usually reveals that two or three decisions are waiting on data nobody is collecting, while a great deal of effort is going into figures that appear in a report and influence nothing.

**Caution, and an important exception.** Some measurement is mandatory regardless of whether it serves a decision you care about. Regulatory disclosure is the obvious case. Do not apply the decision test to a legal obligation and conclude you can skip it. Apply it to everything else, which is most of what you do.

### 7. The reporting landscape, placed and bounded

You need to know these names and roughly what they are for. You do not need their detail here; a separate course covers that.

| Framework | What it is | Direction |
|---|---|---|
| **CSRD and ESRS** | The EU's Corporate Sustainability Reporting Directive and the European Sustainability Reporting Standards that sit under it. Requires reporting on both impact materiality and financial materiality, hence "double materiality" | Both |
| **ISSB (IFRS S1 and S2)** | Global baseline sustainability and climate disclosure standards from the International Sustainability Standards Board, built on financial materiality: what a reasonable investor needs | Outside-in |
| **GRI** | The long-established global standards for reporting impacts on economy, environment and people, built on impact materiality | Inside-out |
| **GHG Protocol** | Not a reporting framework but the accounting standard for greenhouse gas emissions underlying almost all of the above. Module 5 | Measurement |
| **TCFD** | The Task Force on Climate-related Financial Disclosures, whose recommendations have been largely absorbed into ISSB and other regimes | Outside-in |

[VISUAL 5: The reporting shelf]

Two facts worth carrying, both of which were moving as this course was written and should be re-checked before each cohort. First, the EU simplified CSRD substantially during 2026, raising the scope threshold so that far fewer companies are directly in scope and cutting the number of required data points sharply. Second, the GHG Protocol and ISO are converging their greenhouse gas accounting standards into a single co-branded standard, with consultation and publication expected over the following years; existing standards remain in force until stated otherwise.

**Key Idea.** Notice that the frameworks divide on direction of view, exactly as the vocabulary did in section 4. GRI looks at your effects on the world. ISSB looks at the world's effects on your value. CSRD requires both and calls the combination double materiality, which is the subject of Module 3. Once you see that axis, the landscape stops being an alphabet soup and becomes a sorted shelf.

**And a caution about scope.** Many companies now fall outside mandatory reporting scope and conclude they can stop measuring. That is a misreading. Scope determines what you must *disclose*. It does not change what your customers demand in tenders, what your lenders ask in covenants, what your insurers price, or what your own operations need in order to be run competently. Meridian, at around 1,400 employees and €480 million turnover, sits above the post-simplification thresholds and is therefore in scope. But note that its retail customer's twelve-month product carbon deadline would be unaffected either way, and for most companies the commercial driver arrives before the regulatory one.

## 2.2 Concept Visuals: Module 1 (Family B prompts, labels rendered in image)

**VISUAL 1, The impact chain.** Prompt (append to STYLE PREFIX B): "A horizontal flow diagram of five connected boxes of equal size, left to right, joined by rightward arrows. The boxes are labelled in order: 'INPUTS', 'ACTIVITIES', 'OUTPUTS', 'OUTCOMES', 'IMPACT'. Beneath each box sits one small sub-label: under INPUTS 'resources committed', under ACTIVITIES 'what you do', under OUTPUTS 'immediate results', under OUTCOMES 'change that follows', under IMPACT 'change in the world, net'. A horizontal gradient bar runs beneath all five, dark on the left and pale on the right, labelled at its left end 'EASY TO MEASURE, FULLY IN YOUR CONTROL' and at its right end 'HARD TO MEASURE, SHARED WITH OTHERS'. A caption at the bottom reads 'Most reporting stops at column three and calls it impact'."

**VISUAL 2, Four words, two directions.** Prompt: "A diagram with a central vertical company icon and two large horizontal arrows. The upper arrow points from the company outward to a small globe icon on the right, labelled 'INSIDE-OUT: how we affect the world'. The lower arrow points from the globe inward to the company, labelled 'OUTSIDE-IN: how the world affects our value'. Four labels are positioned along the arrows: on the upper arrow 'IMPACT' and 'CSR'; on the lower arrow 'ESG'. A label spanning both arrows on the left reads 'SUSTAINABILITY'. Caption at the bottom: 'ESG and impact are not the same thing, and they do not point the same way'."

**VISUAL 3, Four rationales, four sponsors.** Prompt: "A two-column table diagram with four rows. The left column is headed 'WHY MEASURE' and the right column 'WHO WILL FUND IT'. Row 1: 'Strategy and improvement' / 'Strategy, operations, ExCo'. Row 2: 'Supply chain and procurement' / 'Procurement, supply chain, risk'. Row 3: 'Market, customers and capital' / 'Sales, key accounts, investor relations'. Row 4: 'Legal and regulatory compliance' / 'Legal, compliance'. A caption beneath reads 'The rationale you lead with determines the system you build'."

**VISUAL 4, The decision test.** Prompt: "A vertical three-step flow diagram with a decision diamond at the end. Step 1 box: 'Which decision does this number serve?'. Step 2 box: 'Who makes it, and when?'. Step 3 box: 'Would a different value change the decision?'. These flow downward into a diamond labelled 'MEASURE IT'. A branch arrow leaves the third step to the right into a box labelled 'FIND A DIFFERENT NUMBER'. A small clay-coloured note sits beside the diagram reading 'Exception: legal obligations'. Caption at the bottom: 'Not an argument for measuring less. An argument for measuring in a useful order'."

**VISUAL 5, The reporting shelf.** Prompt: "A horizontal axis diagram. The left end is labelled 'INSIDE-OUT: our effects on the world' and the right end 'OUTSIDE-IN: the world's effects on us'. Four labelled markers sit along the axis: 'GRI' at the far left, 'CSRD / ESRS' spanning the centre with a bracket showing it covers both ends, 'TCFD' toward the right, 'ISSB (IFRS S1, S2)' at the far right. Below the axis a separate box, not on the axis, is labelled 'GHG PROTOCOL: measurement, not disclosure'. Caption at the bottom: 'Sort the landscape by direction of view'."

## 2.3 Video Script & Slide Deck (Video 1: "What Are We Actually Measuring?", target 6:24)

> Production note: narration below is final copy, roughly 992 words. Slide timings computed at 155 words per minute.

**[Slide 1, 0:00-0:22]**
"Welcome to Impact Measurement. Over eight modules you will go from what impact even is, to a finished action plan built on numbers you can defend. You already know why this matters, so I am not going to spend the course convincing you sustainability is important. You have the job. We are going to spend it on craft."

**[Slide 2, 0:22-0:58]**
"A definition. Impact measurement is quantifying and assessing the social, environmental and economic effects resulting from an organisation's activities. Three parts matter. Effects resulting from: impact is a change you caused, not an activity you undertook. If it would have happened anyway, it is not your impact, however much you spent. Social, environmental and economic: impact is not a synonym for carbon. Carbon is the best-measured impact, which is not the same as the most important. And of an organisation: you are accountable well beyond your own premises, which is all of Module 2."

**[Slide 3, 0:58-1:43]**
"Now the distinction that matters most, and the one most often got wrong. Five words on the impact chain, not interchangeable. Inputs are the resources you commit. Activities are what you do with them. Outputs are the immediate countable results. Outcomes are the changes that follow. Impact is the longer-term change in the world, net of what would have happened anyway. Our anchor company is Meridian Foods, a mid-sized European food manufacturer. Inputs: a hundred and twenty thousand euros and two staff. Activity: a programme with forty growers. Output: forty growers trained. Outcome: irrigation water per tonne falls eighteen percent over two seasons. Impact: reduced abstraction pressure on a water-stressed catchment. Five very different sentences."

**[Slide 4, 1:43-2:24]**
"Most corporate sustainability reporting stops at outputs and calls them impact. We trained forty growers tells your reader what you did, not what changed. And this is not pedantry, because of what it does to behaviour. Outputs are easy, cheap and entirely within your control. Outcomes are none of those. So a function measuring only outputs will favour activity over effect. It runs more training because training is countable, and never finds out whether the training worked. A few years of that and you have a sustainability function that is busy, well-reported and not demonstrably changing anything. Which is the function that gets cut in a downturn."

**[Slide 5, 2:24-3:06]**
"Four distinctions you will need constantly. Positive and negative: your impact is the net of both, and a credible position names the harms as specifically as the benefits. Intended and unintended: you are responsible for both, and the unintended side is where the reputational damage lives, because nobody was watching it. Direct and indirect: for most companies the indirect share is the overwhelming majority, which is uncomfortable, because indirect is where you have the least data, the least control, and the biggest number. And actual versus potential: an actual harm is judged on severity alone, a potential one on severity and likelihood. Module 3 turns that into scoring."

**[Slide 6, 3:06-4:03]**
"Some vocabulary hygiene, because four words get used interchangeably and the confusion is not harmless. CSR is the older tradition: voluntary obligations to society, historically philanthropy and codes of conduct. Sustainability is the substantive question of whether an activity can continue without degrading the systems it depends on. ESG is a risk and investment vocabulary: the factors that might affect your financial performance and therefore your valuation. Impact is the actual change you cause in the world, whether or not it affects your finances. And here is the thing to hold onto: ESG and impact do not even point the same way. ESG asks how the world affects your value. Impact asks how you affect the world. A company can have an excellent ESG rating and a poor impact, because ratings largely measure the quality of your risk management and disclosure, not the consequences of your business."

**[Slide 7, 4:03-4:51]**
"Measurement is expensive, so why do it? Four rationales, each with a different internal sponsor, and the sponsor is who funds you. Strategy and improvement: you cannot prioritise without comparing, or tell whether last year's intervention worked. Sponsor, strategy and operations. Supply chain and procurement: supplier performance changes purchasing decisions, surfaces continuity risk, and is increasingly the price of being someone else's supplier. Sponsor, procurement and risk. Market, customers and capital: for a business-to-business supplier this is often a hard tender requirement. Meridian's retail customer wants product carbon data within twelve months, and that is a revenue condition. Sponsor, sales. And legal compliance, which also protects you, because the fastest route to a greenwashing problem is a claim with no defensible number behind it."

**[Slide 8, 4:51-5:23]**
"Be careful here, because the rationale you lead with changes what you build. A compliance system optimises for completeness and auditability, and will be slow. A strategy system optimises for decision-relevance and speed, and tolerates rough numbers where they do not matter. A tender system optimises for one customer's specified boundary and method. Three different systems. Many teams come unstuck trying to build all three at once, on two people, in year one. Pick the dominant purpose, build for it, extend later."

**[Slide 9, 5:23-6:24]**
"Which brings me to the test we apply throughout this course. Before you spend money producing a number, three questions. Which decision does this serve, named as a decision and not a topic? Understanding our water use is not a decision. Whether to re-contract the Murcia growers for 2029 is. Second, who makes that decision, and when? If the answer is nobody, or not for three years, it can wait. Third, would a different value change the decision? If you act the same way whether the number is twelve or a hundred and twenty, you do not need it. One exception: regulatory obligations are mandatory whether or not they serve a decision you care about, so do not use this test to talk yourself out of a legal requirement. Apply it to everything else, which is most of what you do. Next: where your impact actually happens, and it is further from your office than you think."

### Slide Deck Specification: Module 1 (Family A prompts, no text in image)

| # | Slide title | On-slide text (max ~25 words) | Image prompt (append to STYLE PREFIX A) |
|---|-------------|-------------------------------|------------------------------------------|
| 1 | Module 1: What Is Impact? | Course: Impact Measurement. Module 1 of 8. Craft, not motivation. | "A sustainability manager at a desk with a laptop, a notebook and a site plan, looking up thoughtfully toward a window with a manufacturing site visible beyond, calm morning light." |
| 2 | A Change You Caused | Not an activity you undertook. Not a state of the world you operate in. | "A single clear ripple spreading outward on still water from one precise point, viewed from above, minimal and quiet." |
| 3 | Five Words, Not One | Inputs · Activities · Outputs · Outcomes · Impact. | "Five linked wooden blocks of increasing size arranged left to right on a clean surface, the leftmost sharply in focus and the rightmost softer, a hand resting near the middle." |
| 4 | Outputs Are Not Impact | "We trained 40 growers" tells your reader what you did, not what changed. | "A tidy stack of certificates and attendance sheets in the foreground, with a field of crops visible and unremarked in the background, deliberately understated." |
| 5 | Four Distinctions | Positive and negative. Intended and unintended. Direct and indirect. Actual and potential. | "Four pairs of simple contrasting objects arranged in a grid on a neutral surface, each pair slightly different in weight or shade, diagrammatic and clean." |
| 6 | ESG Is Not Impact | ESG: how the world affects our value. Impact: how we affect the world. | "Two arrows of equal weight passing each other in opposite directions between a stylised office building and a stylised globe, neither dominant." |
| 7 | Four Reasons, Four Sponsors | Strategy · Procurement · Customers and capital · Compliance. | "Four professionals seated around a meeting table, each with a different document in front of them, one leaning in, a sustainability manager at the head presenting." |
| 8 | Three Systems, Not One | Compliance, strategy and tender systems optimise for different things. Choose. | "Three similar but distinctly different mechanical assemblies side by side on a workbench, each built to a different tolerance, tools nearby." |
| 9 | Which Decision Does This Serve? | Name the decision. Name who makes it. Ask whether a different number would change it. | "A hand poised over two documents on a desk, one being selected, a spreadsheet visible on a screen behind, moment of decision rather than analysis." |

## 2.4 Quiz: Module 1 (answer key included)

**Q1. A company reports: "In 2026 we delivered water efficiency training to 40 contracted growers." What is this?**
A. An impact
B. An outcome
C. An output ✔
D. An input
*Feedback: This is an output: an immediate, countable, directly attributable result of an activity. The outcome would be the change that followed, such as a measured fall in irrigation water use per tonne. The impact would be the longer-term change in the world, such as reduced abstraction pressure on the catchment, net of what would have happened anyway. Most corporate reporting stops at outputs and labels them impact, which systematically favours activity over effect.*

**Q2. Why does the course warn that measuring only outputs distorts behaviour?**
A. Because outputs are more expensive to measure than outcomes
B. Because outputs are easy, cheap and fully controllable, so an organisation that measures only outputs will favour countable activity over demonstrable effect ✔
C. Because outputs are not required by any reporting framework
D. Because outputs cannot be audited
*Feedback: The incentive problem is the point. Outputs sit entirely within your control, so they always look good. Outcomes depend on others and may disappoint. A function that reports only outputs becomes busy and well-documented without demonstrably changing anything, which makes it vulnerable the moment budgets tighten.*

**Q3. Which statement correctly distinguishes ESG from impact?**
A. They are synonyms, with ESG the term preferred by investors
B. ESG covers environmental topics while impact covers social ones
C. ESG asks how environmental, social and governance factors affect the company's value; impact asks how the company's activities change the world ✔
D. Impact is voluntary and ESG is mandatory
*Feedback: They point in opposite directions. ESG is an outside-in risk and valuation vocabulary. Impact is an inside-out question about consequences in the world. This is why a company can hold a strong ESG rating and a weak impact position: ratings largely assess risk management and disclosure quality, not the effects of the business. Recognising the category difference prevents a great deal of cross-purpose discussion.*

**Q4. A sustainability team is asked to build one measurement system that satisfies regulatory disclosure, informs operational strategy, and answers a specific retail customer's tender questionnaire. What does the module advise?**
A. Build the compliance system first, since it is mandatory, and the others will follow automatically
B. Build all three simultaneously to avoid duplicated data collection
C. Recognise these optimise for different things, choose the dominant purpose, build for it and extend ✔
D. Outsource all three to a consultancy
*Feedback: Compliance systems optimise for completeness and auditability, strategy systems for decision-relevance and speed, and tender systems for one customer's specified boundary and method. Attempting all three at once with limited resource is a common cause of failure. Note that the compliance obligation does not disappear; it simply may not be the right thing to build the whole architecture around first.*

**Q5. Applying the decision test, which of these proposed measurements should be questioned most sharply?**
A. Scope 1 emissions required for a mandatory disclosure
B. Water use at the Spanish sites, where a re-contracting decision on local growers is due next year
C. A full biodiversity footprint of all raw materials, where no decision is pending and no result would change current plans ✔
D. Product-level carbon data requested by a retail customer within twelve months
*Feedback: The decision test asks which decision the number serves, who makes it and when, and whether a different value would change anything. Option C fails all three. Options B and D serve named, dated decisions. Option A is the stated exception: legal obligations are mandatory whether or not they serve a decision you care about, so the test is not applied to them. Note that C may well become important later; the test governs sequencing, not whether a topic ever matters.*

## 2.5 Exercise 1: Your Impact Rationale Brief (Impact Measurement Workbook, artefact #1)

**Goal:** Establish, in writing, what your organisation means by impact, why it is measuring, and which decisions the measurement will serve. Time: 60 to 90 minutes. Model answer provided for Meridian Foods.

**Instructions:**

1. **Write your own one-paragraph definition of impact** as it applies to your organisation, using the course definition as a starting point but making it specific. Name the categories of effect that are plausibly significant for your business.
2. **Place five real examples on the impact chain.** Take five things your organisation currently reports, counts or talks about as sustainability achievements. For each, identify honestly whether it is an input, activity, output, outcome or impact. Expect most to be outputs. That is the normal result and it is the point of the exercise.
3. **Promote one of them.** Pick the output that matters most, and write what the corresponding outcome and impact would be, and what you would need in order to measure each. Do not solve the measurement problem yet; just name it.
4. **Run the vocabulary audit.** Find three documents from your organisation that use the words impact, ESG, CSR or sustainability. For each use, identify which of the four the author actually meant. Note any place where two meanings are conflated in a single sentence, which is where internal confusion usually originates.
5. **Rank the four rationales.** Score strategy, procurement, market and compliance from 1 to 4 for how strongly each currently drives measurement in your organisation. Then name the specific internal sponsor for your top-ranked rationale, by role and ideally by name. If you cannot name a sponsor, your top-ranked rationale is aspirational rather than real; re-rank.
6. **List five live decisions.** Name five decisions your organisation will actually make in the next eighteen months that impact data could inform. For each: who decides, when, and what number would change the answer. Decisions, not topics.
7. **Identify one measurement to stop.** Find one thing currently being measured or reported that fails the decision test and is not a legal requirement. Write one sentence on what you would do with the freed capacity. This step is not optional and reviewers should push back if it is skipped.

**Deliverable:** 2-page "Impact Rationale Brief" in the Impact Measurement Workbook.

**Reviewer rubric:** definition is specific to the organisation rather than generic ✓ | at least three of the five examples correctly identified as outputs ✓ | promoted example states a genuine outcome and a genuine impact, with measurement requirements named ✓ | vocabulary audit identifies at least one real conflation with a quotation ✓ | top-ranked rationale has a named sponsor by role ✓ | all five decisions are decisions, with a decision-maker and a date, not topics ✓ | one measurement proposed for discontinuation, with a stated reason ✓

**Model answer note for the build team:** produce the Meridian Foods version of all seven steps. Key content to include: top rationale is market and customers, sponsored by the Commercial Director, driven by the retail customer's twelve-month product carbon deadline; the five live decisions include whether to re-contract the Murcia growers, whether to electrify the Benelux chilled fleet, which of two tomato paste suppliers to consolidate on, whether to accept the retailer's own methodology or propose one, and whether to bring the 2030 target forward now that a Scope 3 baseline is being built; the measurement to stop is the annual employee commuting survey, which has run for four years, has never informed a decision, and represents under 0.3% of the footprint, so it can be screened as immaterial and estimated rather than surveyed.

---

# PART 3: MODULE 2, THE COMPANY AS A SYSTEM

**Module duration:** ~2.5 hours | **Prerequisites:** Module 1 | **Platform tool:** none

> **Build note for Claude Code.** The Break-Even Goals and Positive Pursuits terminology in sections 4 and 5, and the language of "system conditions", match the **Future-Fit Business Benchmark**. The source deck reproduces the structure without attribution. Attribute it properly in the learner-facing content, and link to the Future-Fit Business Benchmark as further reading. Do not present it as this course's own invention.

**Learning objectives.** After this module you can: (1) map impacts across the four areas of the value web and explain why a company is accountable beyond its legal boundary; (2) use the iceberg model to distinguish observable outcomes from the structures and drivers that produce them; (3) distinguish eliminating negative impact from pursuing positive impact, and apply both across all four areas; (4) set and justify an assessment boundary, distinguishing organisational from value-chain boundaries; (5) separate what you control, what you influence and what you merely care about, and explain why that separation determines your measurement strategy.

## 3.1 Reading Content

### 1. You are not the boundary of your impact

Most sustainability functions begin life measuring the things they can see: energy at the sites, waste from the canteens, the fleet, the office. This is understandable, because that data exists and somebody already owns it. It is also where the smallest share of the impact usually sits.

Every company is one actor inside a complex and dynamic value web. The source framework divides that web into **four areas**, and the discipline of using all four is what stops you from measuring only your own premises.

| Area | What it covers | Meridian Foods example |
|---|---|---|
| **Suppliers** | Everyone involved in producing the inputs the company depends on, and anyone affected by those activities, including workers and communities throughout the supply chain | Contracted tomato growers in Murcia and Extremadura; spot-market traders whose sub-suppliers Meridian cannot name; dairy cooperatives; poultry farms; packaging converters; the seasonal agricultural labour force |
| **Operations** | The activities of the company itself, including the workers and communities that support them | Three manufacturing sites; refrigeration; process water and effluent; the Benelux chilled fleet; 1,400 employees; the neighbours of the Spanish sites who share the aquifer |
| **Products** | The revenue-generating goods and services offered, and everyone benefiting from or affected by them | Chilled ready meals and ambient sauces; their nutritional profile; cold-chain energy in retail and in the home; packaging at end of life; private-label volumes sold under four retailers' brands |
| **Society** | Other organisations, physical infrastructure and shared societal institutions that the company influences and is influenced by | Spanish water allocation policy and the river basin authority; EU packaging regulation; industry associations; the local labour market around each site; public waste infrastructure |

[VISUAL 1: The four-area value web]

**Key Idea.** By recognising these four areas, a company accepts that it is accountable for impact beyond its own walls. That is not a legal claim and in many jurisdictions it is not a legal obligation. It is a factual claim about causation: Meridian's purchasing decisions change what happens in a Spanish catchment, whether or not Meridian owns the land.

**In practice: the four areas are not equal and they are not equally hard.** For a manufacturer, suppliers and products almost always dominate the impact total and are the hardest to measure. Operations are usually a small share of impact and the easiest to measure. Society is the hardest to measure at all and is where the leverage is greatest, because changing a regulation or an industry norm changes everyone's impact at once. Expect your early measurement effort to be inversely proportional to materiality. Module 3 is how you correct that.

### 2. The iceberg: why the visible number is the least interesting part

If impact measurement stops at describing what happened, it will produce accurate reports and no change. The reason is that observable outcomes are generated by things below the surface, and interventions aimed at the surface do not hold.

A **system** is a set of interrelated and interdependent parts operating collectively in pursuit of some common purpose. Systems transform inputs into outputs at four levels, and each level influences the ones above it:

| Level | What it is | What a change at this level looks like |
|---|---|---|
| **Outcomes** | The changes arising from the system's existence, including the effects of consuming inputs and producing outputs. The visible layer | Changes in what you can simply observe. This year's water use figure |
| **Patterns and behaviour** | How the system acts over time. Often emergent: they result from how the parts interact, so they cannot be predicted by observing any part alone | Changes in how events connect, and in trends observable over time. Irrigation practice drifting over five seasons |
| **Structures** | The physical parts of the system and how they are organised so as to acquire inputs and transform them into outputs | Changes in physical infrastructure, institutional relationships or established rituals. Who holds the water licence; how grower contracts are written; whether there is drip irrigation at all |
| **Drivers** | Forces arising from the broader context, which both influence what the system can do and combine to shape its purpose | Changes in what is assumed or believed to be true, and in what is valued. Whether cheap water is treated as an entitlement; whether yield per hectare is the only metric growers are paid on |

[VISUAL 2: The iceberg]

Drivers sit at the bottom and outcomes at the top, because outcomes are usually the only layer that is readily visible. And the deeper you intervene, the greater the transformation potential: changing an observed outcome lasts a season, changing a driver changes outcomes indefinitely.

**In practice, and this is the useful part for a measurement specialist.** The iceberg tells you what kind of indicator you are looking at. Most sustainability dashboards are entirely outcome-level: this year's tonnes, litres, incidents. Outcome indicators are necessary and they are lagging, which means they tell you about a season you can no longer influence. Adding one or two structural indicators gives you something leading: the percentage of contracted hectares under drip irrigation, or the share of grower contracts containing a water clause. Those numbers move before the water figure does.

**Which decision does this serve?** An outcome indicator serves the decision "did it work". A structural indicator serves the decision "will it work". A driver-level insight serves the decision "are we even trying to change the right thing". Most teams have a surplus of the first and none of the other two.

### 3. Exercise prompt carried from the source: draw your iceberg

The source material puts a short reflective exercise here, and it works well as a mid-reading interactive rather than as the main assignment. Keep it.

> Take the problem your organisation's sustainability strategy is most centrally addressing. Place it on the iceberg. Which level is it actually at? Then ask how it relates to the levels below it. Most strategies, examined honestly, turn out to be aimed at the outcome level while describing themselves as transformational.

### 4. Break-Even Goals: stop doing harm

The next two sections come from the Future-Fit Business Benchmark, whose central move is to separate two very different ambitions that companies routinely blur together. The first is to do no harm. The second is to do good. They are not points on one scale, they are different projects with different measurement needs, and reporting the second while failing the first misleads the reader about which question has been answered.

A **Break-Even Goal** is reached when the business in no way contributes to breaching a system condition: the environmental and social thresholds within which a business can operate without degrading the systems everyone depends on. Across the four areas, breaking even means:

| Area | What breaking even requires |
|---|---|
| **Suppliers** | Not externalising breaches through its supply chains. The company is accountable for doing all it can, through its procurement practices, to continuously anticipate, avoid and address supply chain hotspots |
| **Operations** | Not causing breaches through its own activities, including the actions of its workers |
| **Products** | Not forcing customers to cause breaches through its products. Note the word "forcing": a company ensures its goods do not harm people or the environment, but cannot be expected to exert complete control over customers' choices |
| **Society** | Not undermining broader society's capacity to avoid breaches. This includes behaving ethically without undermining the integrity of societal institutions, and being accountable for the impact of its financial assets, so that it does not fund activity dependent on breaches |

[VISUAL 3: Break-even and positive pursuits]

**Caution: the products row is where most greenwashing originates.** The distinction between a product that harms and a product whose misuse harms is real and defensible, and it is also the easiest place in this framework to hide behind. The honest test is whether the harm is a foreseeable consequence of normal use. If it is, it is yours.

### 5. Positive Pursuits: then do good

A **Positive Pursuit** is action beyond breaking even, and it comes in two forms: reversing the effects of past breaches, and helping others avoid future ones.

| Area | Reverse past breaches | Help others avoid future breaches |
|---|---|---|
| **Suppliers** | Enabling suppliers to reverse the effects of past breaches. Actively intervening in the supply chain to improve it | Enabling suppliers to avoid future breaches |
| **Operations** | Reversing the effects of past breaches through its own activities. For example, increasing social inclusion by actively seeking to employ people from underserved groups | Not applicable: avoiding breaches in your own operations is break-even, not a positive pursuit |
| **Products** | Enabling customers to reverse the effects of past breaches. Offering goods or services whose use actually reverses past environmental impact, or enabling underserved groups to meet basic needs | Enabling customers to avoid breaches in future |
| **Society** | Increasing the ability of others to reverse the effects of past breaches | Increasing the ability of others to avoid future breaches. Applying corporate and brand influence to help transform social norms, governance, shared infrastructure and market mechanisms |

**Key Idea: note the single "not applicable" cell.** Avoiding breaches in your own operations is not a positive pursuit, it is the minimum. This single blank cell carries most of the framework's moral weight, and it is the reason the two tables must be taught together. A company cannot buy its way out of operational harm with a positive programme somewhere else. Measurement should therefore keep the two categories separate in reporting and never net one against the other.

**In practice.** Meridian's water engagement programme with contracted growers is a Positive Pursuit in the suppliers area, and a good one. Meridian's own abstraction at the Murcia site, in a catchment under stress, is a Break-Even question, and no amount of grower training settles it. These belong in different parts of the report and on different parts of the dashboard.

### 6. Setting a boundary you can defend

You cannot measure the whole web. Every measurement exercise requires a boundary, and the boundary is a judgement that must be stated, justified and held constant if comparisons are to mean anything. Two boundaries do different jobs.

**The organisational boundary** determines which entities count as "you". Three conventional approaches exist, and your choice changes your numbers:

- **Equity share.** Account for impact in proportion to your ownership stake.
- **Financial control.** Account for 100% of impact from operations over which you have financial control.
- **Operational control.** Account for 100% of impact from operations where you have authority to introduce and implement operating policies. This is the most common choice for corporate footprints, because it aligns with where you can actually act.

For Meridian this matters at one specific point: the Benelux chilled fleet is owned and operated, so it falls inside any boundary, while logistics elsewhere is contracted, so it falls outside an operational-control boundary and reappears later as a value chain item. Nothing about the physical world changed; the figure in the "our emissions" box did.

**The value chain boundary** determines how far upstream and downstream you look. Upstream runs from raw material extraction through your suppliers' suppliers to your gate. Downstream runs from your gate through distribution, retail, customer use and end of life. The decision is almost never "everything": it is where to cut, and on what basis.

Three defensible bases for cutting, and one indefensible one:

1. **Materiality.** Include what matters, screen the rest and document the screen. This is the right answer and it is what Module 3 teaches.
2. **Methodological convention.** Follow the standard your audience requires. If a customer demands cradle-to-gate, that is the boundary for that deliverable.
3. **Data availability, stated as such.** Entirely acceptable, provided you say so and estimate the magnitude of what you excluded. "We excluded downstream use because we had no data" is weak. "We excluded downstream use, which we estimate at 15 to 25% of the total based on sector averages, because primary data was unavailable; this is our highest-priority data gap for next cycle" is defensible.
4. **Convenience, undeclared.** Not defensible. This is the most common boundary in practice and the one that fails assurance.

[VISUAL 5: Boundary decisions]

**Caution: boundary choice is the easiest place to produce a flattering number without lying.** Moving a boundary can halve a footprint while the physical world is unchanged. Everyone in this field knows it, which is why assurance providers and sophisticated customers read the boundary statement before they read the number. Write the boundary statement as if it will be read first, because it will.

### 7. Control, influence and interest

A practical distinction that determines what you can realistically measure and change.

- **Control.** You can change it by deciding to. Your sites, your fleet, your procurement specifications, your product formulation. Measurement here is a data problem.
- **Influence.** You can change it by persuading, contracting, incentivising or collaborating. Your contracted growers, your logistics providers, your retail customers' cold-chain settings. Measurement here is a relationship problem before it is a data problem, because the data belongs to someone else.
- **Interest.** You care, and you cannot move it alone. Water allocation policy, packaging infrastructure, consumer behaviour at scale. Measurement here is usually secondary data and sector modelling, and action here is usually collective.

[VISUAL 4: Control, influence, interest]

**Key Idea.** Your share of impact and your degree of control are usually inversely related. The great majority of a manufacturer's impact sits in the influence and interest rings, which means the great majority of your measurement effort will involve data you do not own, from parties who have no obligation to give it to you and may be commercially disinclined. This is the central practical difficulty of corporate impact measurement, and recognising it early stops you from treating a supplier data request as an administrative task. It is a commercial negotiation.

**In practice: the leverage you actually have.** In descending order of reliability: contractual requirement at renewal; purchase volume concentration; a shared customer demanding it of you both; industry collaboration and common data formats; free provision of tools and training; appeals to goodwill. Meridian has real leverage over its 40 contracted growers at renewal, and almost none over the spot-market traders, which is a measurement problem and also the beginning of a sourcing strategy.

## 3.2 Concept Visuals: Module 2 (Family B prompts)

**VISUAL 1, The four-area value web.** Prompt (append to STYLE PREFIX B): "A horizontal diagram of four connected rounded rectangles of equal size in a row, joined by double-headed arrows to show mutual influence. The boxes are labelled left to right: 'SUPPLIERS', 'OPERATIONS', 'PRODUCTS', 'SOCIETY'. Beneath each box a small sub-label: under SUPPLIERS 'inputs and those affected by producing them', under OPERATIONS 'the company's own activities and workers', under PRODUCTS 'goods, services and those affected by using them', under SOCIETY 'institutions and infrastructure we influence'. A dotted vertical line encloses only the OPERATIONS box, labelled 'your legal boundary'. A solid line encloses all four, labelled 'your impact'. Caption at the bottom: 'Accountability extends beyond the dotted line'."

**VISUAL 2, The iceberg.** Prompt: "An iceberg diagram with a horizontal waterline across the upper third. Above the waterline, the visible tip is labelled 'OUTCOMES' with the sub-label 'what you can simply observe'. Below the waterline, three progressively wider bands descend, labelled from top to bottom: 'PATTERNS AND BEHAVIOUR' with sub-label 'how the system acts over time', 'STRUCTURES' with sub-label 'infrastructure, relationships, rituals', 'DRIVERS' with sub-label 'what is assumed, believed and valued'. A vertical arrow runs down the right-hand side pointing to the bottom, labelled 'INCREASING TRANSFORMATION POTENTIAL'. A second vertical arrow on the left points up, labelled 'INCREASING VISIBILITY'. Caption at the bottom: 'Most dashboards measure only the tip'."

**VISUAL 3, Break-even and positive pursuits.** Prompt: "A grid diagram with four columns and three rows. The four column headers read 'SUPPLIERS', 'OPERATIONS', 'PRODUCTS', 'SOCIETY'. The first row is a single full-width band labelled 'BREAK-EVEN GOALS: cause no breach of system conditions'. The second row is labelled at its left edge 'POSITIVE PURSUIT: reverse past breaches' and contains four cells. The third row is labelled at its left edge 'POSITIVE PURSUIT: help others avoid future breaches' and contains four cells, with the OPERATIONS cell shaded grey and marked 'N/A'. A callout arrow points to that grey cell with the text 'Avoiding your own breaches is the minimum, not an achievement'. Caption at the bottom: 'Never net a positive pursuit against a break-even failure'."

**VISUAL 4, Control, influence, interest.** Prompt: "Three concentric rings. The innermost ring is deep slate blue and labelled 'CONTROL' with sub-label 'change it by deciding'. The middle ring is teal and labelled 'INFLUENCE' with sub-label 'change it by persuading, contracting, incentivising'. The outer ring is pale sand and labelled 'INTEREST' with sub-label 'change it only collectively'. A wedge-shaped arrow widens from the centre outward, labelled 'YOUR SHARE OF TOTAL IMPACT'. A second wedge narrows from the centre outward, labelled 'YOUR DEGREE OF CONTROL'. Caption at the bottom: 'Impact and control run in opposite directions'."

**VISUAL 5, Boundary decisions.** Prompt: "A two-part diagram. The upper part is a horizontal chain of five boxes labelled left to right: 'Raw materials', 'Suppliers', 'YOUR OPERATIONS', 'Distribution and retail', 'Use and end of life', with the central box outlined in a heavy line. Brackets above read 'UPSTREAM' over the first two and 'DOWNSTREAM' over the last two. The lower part is a list of four stacked bars labelled 'Materiality: include what matters, document the screen', 'Convention: follow the standard your audience requires', 'Data availability: declared, with the gap estimated', 'Convenience: undeclared'. The first three bars are green and the fourth is clay-coloured with a cross beside it. Caption at the bottom: 'Write the boundary statement as if it will be read first'."

## 3.3 Video Script & Slide Deck (Video 2: "Where Your Impact Actually Happens", target 6:41)

> Production note: narration below is final copy, roughly 1,037 words.

**[Slide 1, 0:00-0:24]**
"Module 2. Most sustainability functions start by measuring what they can see: site energy, waste, the fleet, the offices. Understandable, because that data exists and somebody already owns it. It is also usually where the smallest share of your impact sits. This module is about where your impact actually happens, and it is further from your office than the organisation chart suggests."

**[Slide 2, 0:24-1:08]**
"Every company is one actor inside a value web, divided into four areas. Suppliers: everyone producing your inputs, and everyone affected by producing them, including workers and communities throughout the chain. Operations: the company's own activities, your workforce, and the communities around your sites. Products: the goods and services you sell, and everyone benefiting from or affected by them. And society: the organisations, infrastructure and institutions you influence and are influenced by. For Meridian that means contracted growers and spot-market traders whose sub-suppliers it cannot name; three factories sharing an aquifer with their neighbours; ready meals whose cold chain continues in the retailer and the home; and a river basin authority setting water allocations."

**[Slide 3, 1:08-1:43]**
"Using all four is what stops you measuring only your own premises. But the areas are not equal and not equally hard. For a manufacturer, suppliers and products dominate the total and are hardest to measure. Operations are a small share and the easiest. Society is hardest of all, and is where leverage is greatest, because shifting a regulation or an industry norm shifts everyone's impact at once. So expect your early measurement effort to be almost exactly inversely proportional to materiality. That is normal. Module 3 is how you fix it."

**[Slide 4, 1:43-2:34]**
"Now, why the visible number is the least interesting part. Picture a system as an iceberg with four layers. At the top, above the water, outcomes: what you can simply observe, this year's water figure. Below, patterns and behaviour: how the system acts over time, irrigation practice drifting across five seasons. Below that, structures: physical infrastructure, institutional relationships, rituals. Who holds the water licence. How grower contracts are written. Whether there is drip irrigation at all. And at the bottom, drivers: what is assumed, believed and valued. Whether cheap water is treated as an entitlement. Whether yield per hectare is the only thing growers get paid on. Outcomes sit at the top because they are usually the only visible layer. And the deeper you intervene, the longer the change lasts."

**[Slide 5, 2:34-3:13]**
"Here is why that matters to a measurement specialist. The iceberg tells you what kind of indicator you are holding. Most dashboards are entirely outcome-level: this year's tonnes, litres and incidents. Necessary, and lagging, which means they describe a season you can no longer influence. Add a structural indicator and you get something leading. Percentage of contracted hectares under drip irrigation. Share of grower contracts containing a water clause. Those move before the water figure does. An outcome indicator answers did it work. A structural indicator answers will it work. Most teams have a surplus of the first and none of the second."

**[Slide 6, 3:13-3:53]**
"Next, a distinction companies blur constantly, from the Future-Fit Business Benchmark. There are two completely different ambitions here: do no harm, and do good. Not points on one scale. Separate projects. A break-even goal is reached when the business in no way contributes to breaching a system condition. Across the four areas: not externalising breaches through your supply chain, not causing them in your operations, not forcing customers to cause them through your products, and not undermining society's capacity to avoid them. A positive pursuit is anything beyond that, in two forms: reversing past breaches, and helping others avoid future ones."

**[Slide 7, 3:53-4:34]**
"And in that grid there is exactly one cell marked not applicable. Avoiding breaches in your own operations is not a positive pursuit. It is the minimum. That blank cell carries most of the framework's moral weight, and it is why the two tables must be taught together: you cannot buy your way out of operational harm with a good programme somewhere else. So keep them separate in reporting and never net one against the other. Meridian's grower water programme is a genuine positive pursuit. Meridian's own abstraction at a plant in a stressed catchment is a break-even question, and no amount of grower training settles it."

**[Slide 8, 4:34-5:36]**
"You cannot measure the whole web, so every exercise needs a boundary, and two boundaries do different jobs. The organisational boundary decides which entities count as you: equity share, financial control, or operational control, which is the usual choice because it matches where you can act. For Meridian that single choice determines whether contracted logistics sits in your emissions or your value chain. Nothing physical changed; the figure in the box did. The value chain boundary decides how far upstream and downstream you look. Three defensible ways to cut: by materiality, which is the right answer; by the convention your audience requires; or by data availability, declared, with the gap estimated. One indefensible way: convenience, undeclared. That is the most common boundary in practice and the one that fails assurance. Moving a boundary can halve a footprint with no physical change, and everyone in this field knows it, which is why sophisticated readers check the boundary statement before the number."

**[Slide 9, 5:36-6:41]**
"Last, and it is the practical heart of this job. Separate what you control, what you influence, and what you merely have an interest in. Control: you change it by deciding. Your sites, your fleet, your specifications. Measurement there is a data problem. Influence: you change it by persuading, contracting or incentivising. Your growers, your logistics providers. Measurement there is a relationship problem before it is a data problem, because the data belongs to somebody else. Interest: you care and cannot move it alone. Water policy, packaging infrastructure, consumer behaviour. And here is the uncomfortable part: your share of impact and your degree of control run in opposite directions. Most of a manufacturer's impact sits in influence and interest, so most of your measurement work involves data you do not own, from people with no obligation to give it to you. Stop treating a supplier data request as an administrative task. It is a commercial negotiation, and your leverage peaks at contract renewal. Next: deciding what actually matters."

### Slide Deck Specification: Module 2 (Family A prompts, no text in image)

| # | Slide title | On-slide text (max ~25 words) | Image prompt (append to STYLE PREFIX A) |
|---|-------------|-------------------------------|------------------------------------------|
| 1 | Module 2: The Company as a System | Course: Impact Measurement. Module 2 of 8. Further from your office than you think. | "A sustainability manager standing at a large window overlooking a distribution yard and, beyond it, farmland on the horizon, hands holding a tablet, contemplative." |
| 2 | Four Areas, One Web | Suppliers · Operations · Products · Society. | "Four distinct work scenes connected by thin flowing lines: a field with growers, a factory floor, a supermarket chilled aisle, and a municipal building, arranged in a loose ring." |
| 3 | Effort Runs Inverse to Materiality | Easiest to measure is smallest. Hardest is biggest. | "A set of weighing scales where the small near pan is brightly lit and full, and the large far pan is dim and nearly empty, viewed at a slight angle." |
| 4 | The Iceberg | Outcomes visible. Patterns, structures and drivers below the waterline. | "An iceberg seen from a boat at the waterline, the submerged mass faintly visible beneath, two figures in the boat looking down into the water rather than at the tip." |
| 5 | Lagging and Leading | "Did it work" versus "will it work". Add a structural indicator. | "A dashboard-style instrument panel on a factory wall where most gauges point backward and one points forward, an operator noting the single forward gauge." |
| 6 | Do No Harm, Then Do Good | Break-even goals and positive pursuits are separate projects. | "Two doors side by side in a clean corridor, one marked with a level horizontal line and one with an upward line, a person pausing between them." |
| 7 | One Cell Says Not Applicable | Avoiding harm in your own operations is the minimum, not an achievement. | "A grid of filled boxes on a wall with exactly one box left deliberately empty, a hand resting beside the empty one." |
| 8 | Write the Boundary First | Moving a boundary halves a footprint without changing anything physical. | "A site plan on a drafting table with a boundary line being drawn in pencil, an eraser nearby, several previous faint lines visible." |
| 9 | Control, Influence, Interest | Impact and control run in opposite directions. Leverage peaks at renewal. | "A procurement meeting between a buyer and a supplier across a table, a contract between them, respectful and businesslike rather than adversarial." |

## 3.4 Quiz: Module 2 (answer key included)

**Q1. A food manufacturer measures energy, waste and fleet emissions at its own sites and reports this as its impact. What is the main problem?**
A. These figures cannot be audited
B. Operations is typically the smallest of the four areas of impact, so the report describes the least material part of the picture ✔
C. Site-level data is unreliable
D. Energy and waste are not sustainability topics
*Feedback: For a manufacturer, suppliers and products almost always dominate the impact total, while operations is usually a small share and the easiest to measure. Early measurement effort therefore tends to be inversely proportional to materiality. The site data is not wrong, it is simply not the story, and presenting it as the whole picture misleads whether or not that was intended.*

**Q2. Which of these is a structural indicator rather than an outcome indicator?**
A. Total irrigation water used per tonne of tomatoes last season
B. Number of heat-stress incidents recorded at the Spanish sites
C. Percentage of contracted hectares under drip irrigation ✔
D. Annual Scope 1 emissions
*Feedback: Options A, B and D describe what has already happened: they are outcome-level and lagging. Option C describes the physical infrastructure that produces those outcomes, so it moves before the water figure does. Outcome indicators answer "did it work". Structural indicators answer "will it work". Most dashboards are entirely outcome-level, which is why they report competently on seasons nobody can still influence.*

**Q3. In the Break-Even and Positive Pursuits framework, why is one cell of the grid marked "not applicable"?**
A. Because operational data is too unreliable to assess
B. Because avoiding breaches in your own operations is a break-even requirement, not a positive achievement ✔
C. Because operations are excluded from most reporting standards
D. Because the framework only applies to the supply chain
*Feedback: That single blank cell carries much of the framework's weight. A company cannot present the avoidance of its own harm as a positive pursuit, and it cannot offset an operational break-even failure with a positive programme elsewhere. The practical consequence for measurement is that break-even and positive-pursuit performance must be reported separately and never netted against each other.*

**Q4. A company excludes downstream product use from its footprint. Which statement of that exclusion is defensible?**
A. "Scope was limited to areas under direct operational control."
B. "Downstream use was not included in this assessment."
C. "We excluded downstream use, estimated at 15 to 25% of the total from sector averages, because primary data was unavailable; it is our priority data gap for next cycle." ✔
D. No exclusion of downstream use is ever defensible.
*Feedback: Data availability is a perfectly acceptable basis for a boundary, provided it is declared as such and the magnitude of the excluded portion is estimated. Option C does both and commits to closing the gap. Options A and B conceal a convenience boundary behind neutral language, which is the boundary that fails assurance. Option D is too strict: cradle-to-gate boundaries are legitimate and often required by the audience.*

**Q5. Why does the module describe a supplier data request as a commercial negotiation rather than an administrative task?**
A. Because suppliers typically charge for data
B. Because most of a company's impact sits in the influence and interest rings, where the data belongs to third parties who have no obligation to provide it and may be disinclined to ✔
C. Because procurement teams are responsible for all sustainability data
D. Because data requests require legal review
*Feedback: Share of impact and degree of control run in opposite directions. In the influence ring, measurement is a relationship problem before it is a data problem. Recognising this changes your approach: leverage comes, in descending order of reliability, from contractual requirements at renewal, purchase volume concentration, a shared customer demanding it of both parties, industry collaboration on common formats, free provision of tools, and finally goodwill.*

## 3.5 Exercise 2: Your Value Web Impact Map (Impact Measurement Workbook, artefact #2)

**Goal:** Map your organisation's impacts across all four areas, set a defensible boundary, and establish honestly where your impact sits relative to your control. Time: 2 hours, ideally with a colleague from procurement or operations. Model answer provided for Meridian Foods.

**Instructions:**

1. **Populate the four areas.** For suppliers, operations, products and society, list the specific actors and activities relevant to your organisation. Be concrete: not "our suppliers" but the actual tiers, categories and, where you know them, names. Where you genuinely cannot name who is in a tier, write "unknown" and note it. Unknown tiers are a finding, not a failure.
2. **Place your impacts.** Against each area, list the plausible significant impacts, positive and negative. Do not score them yet; Module 3 does that. Aim for at least four per area, and include at least one negative impact in every area. A team that produces no negative impacts in a given area has not finished thinking.
3. **Draw your own iceberg for one topic.** Choose the topic your sustainability strategy most centrally addresses. Place it on the four levels, and write one sentence per level describing what is happening there. Then answer the uncomfortable question: which level is your current strategy actually aimed at?
4. **Add two structural indicators.** Looking at your existing dashboard or key performance indicator set, identify two outcome-level indicators, and propose one structural indicator for each that would move earlier. State where the data would come from.
5. **Separate break-even from positive pursuit.** Take your organisation's three most prominently communicated sustainability activities. For each, classify it as break-even or positive pursuit, and name the area. Then check whether any of them is being presented in a way that implies a positive pursuit offsets a break-even failure. If so, say where.
6. **State your boundaries.** Write your organisational boundary choice (equity share, financial control or operational control) and the reason. Then write your value chain boundary and the basis for the cut, using one of the three defensible bases. Then estimate, however roughly, the size of what you excluded, and name the method you used to estimate it.
7. **Run the control, influence, interest sort.** Take the ten most significant impacts from step 2 and assign each to control, influence or interest. Calculate roughly what share of your estimated total impact sits outside the control ring. Then, for your single largest influence-ring impact, write the leverage you actually hold and when it next becomes available. If the answer is a contract renewal, note the date.

**Deliverable:** 3-page "Value Web Impact Map" plus a one-paragraph boundary statement, in the Impact Measurement Workbook. Templates provided: use VISUAL 1 as the mapping canvas and VISUAL 2 for the iceberg.

**Reviewer rubric:** all four areas populated with specific actors, with unknowns explicitly marked ✓ | at least one negative impact listed in every area ✓ | iceberg completed for one topic, with an honest answer on which level the strategy targets ✓ | two structural indicators proposed with a named data source ✓ | break-even and positive pursuit correctly distinguished, with any netting identified ✓ | both boundaries stated with reasons, and the excluded portion estimated with a stated method ✓ | control, influence and interest sort completed, with a leverage point and a date for the largest influence-ring impact ✓

**Model answer note for the build team:** the Meridian version should show (a) tier 2 and beyond for spot-market tomato paste marked "unknown", which becomes a recurring thread in later modules; (b) the iceberg for water, with the honest conclusion that the current strategy operates at outcome level while the binding constraint is structural, namely that grower contracts pay on yield per hectare and say nothing about water; (c) a boundary statement using operational control, which places the Benelux fleet inside and contracted logistics outside; (d) roughly 85% of estimated impact outside the control ring; and (e) the Murcia grower contract renewal date as the leverage point.

---

# PART 4: MODULE 3, MATERIALITY: DECIDING WHAT TO MEASURE

**Module duration:** ~3 hours | **Prerequisites:** Modules 1 and 2 | **Platform tool:** none

> **Build note for Claude Code.** This module has **no source deck**. Double materiality is absent from the supplied material and is the organising method of corporate impact measurement, so everything below is written for this course. Treat it as primary content. The module is deliberately the longest in the course.
>
> **On regulation.** The course owner has a separate reporting course and asked that regulation be mentioned only briefly. Double materiality is taught here as a **method for deciding what to measure**, which is what it actually is, not as a compliance exercise. References to ESRS are limited to noting where the vocabulary is codified. Do not expand them into disclosure requirements, datapoint lists or filing mechanics.

**Learning objectives.** After this module you can: (1) explain why materiality is the necessary filter on measurement and what happens without it; (2) distinguish impact materiality from financial materiality and explain how they interact; (3) use the impacts, risks and opportunities vocabulary correctly; (4) run an eight-step double materiality assessment; (5) score severity using scale, scope and irremediability, and apply likelihood correctly to actual versus potential impacts; (6) design stakeholder engagement that produces information rather than theatre; (7) set and defend a threshold; (8) recognise the six common ways a materiality assessment fails.

## 4.1 Reading Content

### 1. The filter problem

Module 2 gave you a value web containing, if you did the exercise properly, somewhere between forty and eighty plausible impacts across four areas. You cannot measure all of them. Nobody can. A two-person team at Meridian Foods could spend three years producing beautiful numbers about packaging weight while a water allocation decision in Murcia quietly removes the company's tomato supply.

So you need a filter, and the filter has to be defensible, because every topic you exclude is a topic somebody may later say you should have been watching.

**Materiality is that filter.** The word comes from accounting, where information is material if omitting it would change a reasonable user's decision. Sustainability took the word and, over about two decades, arrived at something more complicated: a topic can be material because of what it does to the world, or because of what it does to the company, and these are different questions with different answers.

**Key Idea.** Materiality is not a ranking of what you care about. It is a judgement about significance, made against stated criteria, with evidence, that you can defend to someone who disagrees with you. The output is not a wish list. It is a short, ordered, evidenced list of topics with reasons attached, and an equally defensible account of what you left out and why.

### 2. Two directions, one assessment

Recall the axis from Module 1: inside-out versus outside-in. Materiality has exactly the same two directions.

**Impact materiality** is the inside-out question. A sustainability topic is material from an impact perspective when the organisation has, or may have, a significant effect on people or the environment through that topic, across its own operations and its value chain. The subject of the sentence is the company; the object is the world. Significance here has nothing to do with whether the effect costs the company money.

**Financial materiality** is the outside-in question. A topic is material from a financial perspective when it triggers, or may trigger, financial effects on the organisation: risks or opportunities that affect cash flows, access to finance or cost of capital over the short, medium or long term. The subject is the world; the object is the company.

**Double materiality** is the requirement to assess both, and to treat a topic as material if it passes *either* test. Not both. Either. This is the single most misunderstood point in the whole method, and getting it wrong in either direction produces a bad assessment:

- A company that only runs the financial test will miss impacts it causes that do not rebound on it. Those are often the most serious impacts it has.
- A company that only runs the impact test will miss exposures that threaten the business and therefore the continuity of everything it does, including its good work.

[VISUAL 1: The double materiality cross]

**In practice: the two tests frequently converge, and the dynamics are interesting.** Water at Meridian's Murcia site is impact-material because abstraction in a stressed catchment affects other users and freshwater habitat. It is also financially material because allocation restrictions threaten supply and the site's licence to operate. Human rights in the seasonal agricultural labour force is impact-material immediately and severely; it becomes financially material at the moment a journalist or a customer audit finds it, which is a different and later moment.

That lag is worth noticing, because it explains a recurring corporate failure mode. Impact materiality is usually the early warning for financial materiality. A topic that is impact-material today and financially immaterial today is often a topic that will be financially material in three years. Treating impact materiality as the soft, optional half of the exercise is therefore not only ethically weak, it is poor risk management.

### 3. Impacts, risks and opportunities

The method has a vocabulary and it repays precision. Collectively these are **IROs**.

| Term | Direction | Definition | Meridian example |
|---|---|---|---|
| **Impact** | Inside-out | An effect the company has on people or the environment. Can be actual or potential, positive or negative | Groundwater depletion in the Segura basin from irrigation of contracted tomato crops |
| **Risk** | Outside-in | A sustainability matter that may have a negative financial effect on the company | Water allocation restrictions reducing contracted tomato volumes and forcing higher spot-market purchasing |
| **Opportunity** | Outside-in | A sustainability matter that may have a positive financial effect on the company | Demonstrated low-water sourcing becoming a condition of preferred-supplier status with two retail customers |

Three rules for using these correctly.

**An impact is not a risk.** This is the most common vocabulary error in corporate materiality work, and it produces assessments that look complete and are not. "Groundwater depletion" is an impact. "Losing access to water" is a risk. They are related, they are not the same, and a register that lists only the second has no record of the first.

**Positive impacts are in scope.** Materiality assessment is not a risk register. The positive effects of your products and operations are assessed on the same footing. Companies routinely underweight these because they feel like marketing, and then they under-measure the things they are actually proud of.

**Impacts can be actual or potential, and the distinction changes the scoring.** An actual impact is occurring. A potential one might. Section 5 explains why this matters more than it sounds.

### 4. The eight-step assessment

Here is the process. Steps 1 to 4 build the long list, steps 5 to 7 reduce it, step 8 makes it durable.

[VISUAL 2: The eight-step process]

**Step 1. Understand the context.** Before any scoring, document what the company actually does: activities, products, business model, geographies, sites, value chain tiers, business relationships. This sounds like a formality and it is where most of the quality comes from, because an impact you have not conceived of cannot be scored. The Module 2 value web map is the input here.

**Step 2. Identify stakeholders, in two distinct groups.** This distinction matters and is frequently collapsed:

- **Affected stakeholders** are those whose interests are or could be affected by the company's activities and value chain: workers, workers in the supply chain, local communities, consumers, and, as a special case, nature and future generations, who cannot speak and need a proxy.
- **Users of sustainability information** are those who use the company's reporting: investors, lenders, insurers, customers, business partners, regulators, civil society.

The first group informs impact materiality. The second informs financial materiality. If you engage only the second group, which is the easy and comfortable option because they are reachable by email, you will produce a financially-slanted assessment and call it double.

[VISUAL 4: Two stakeholder groups, two purposes]

**Step 3. Build the long list of IROs.** Draw on several sources rather than one, because each has a characteristic blind spot:

| Source | What it gives you | Blind spot |
|---|---|---|
| Sector guidance and standards | A credible starting taxonomy | Generic; misses what is specific to you |
| **Hotspot analysis** | Where in the value chain and geography impacts concentrate, using secondary data and spend or volume as a proxy | Only as good as the proxy; poor on social topics |
| Internal interviews across functions | Operational reality, including things nobody has written down | Reflects internal blind spots and politics |
| Affected stakeholder input | Impacts you would not have conceived of | Slow, costly, requires genuine access |
| Peer and litigation review | What has already gone wrong in your sector | Backward-looking |
| Existing registers: risk, quality, health and safety, grievances | Issues already documented elsewhere in the company | Framed as risk, so impacts are hidden inside them |

Aim for breadth here and resist scoring as you go. A long list of sixty IROs reduced with evidence is a better assessment than a short list of fifteen that reflects what the team already believed.

**Step 4. Engage affected stakeholders.** Section 6 covers how to do this without producing theatre.

**Step 5. Score the impacts.** Section 5 covers the mechanics.

**Step 6. Score the risks and opportunities.** Financial materiality is scored on **magnitude** of the potential financial effect, **likelihood** of occurrence, and **time horizon** over which it may arise. Magnitude should be expressed in money where you can, in a range where you cannot, and in an order of magnitude where even that is beyond reach. The temptation is to score everything as medium, which conveys nothing.

**Step 7. Set a threshold and produce the list.** Section 7.

**Step 8. Validate, document and date it.** Take the result to the people who will have to live with it: the executive sponsor, finance, legal, operations. Document the method, the criteria, the scoring scales, the evidence behind each score, the threshold and its justification, the stakeholders engaged and how, and the topics assessed and excluded. Then date it and set a review cycle. An undocumented assessment is unusable the moment the person who ran it leaves, and an undated one is quietly obsolete.

### 5. Scoring severity properly

This is the technical heart of the module, and most of the failures in practice happen here.

**For impacts, significance is driven by severity.** Severity has three components:

| Component | Question it answers | Example, high | Example, low |
|---|---|---|---|
| **Scale** | How grave is the impact? | Permanent loss of livelihood | Temporary minor inconvenience |
| **Scope** | How widespread is it? How many people, how large an area? | An entire river basin's users | A single site's immediate neighbours |
| **Irremediability** | How hard is it to put right, or to compensate for? | Aquifer depletion over decades; a death; species loss | A spill cleaned up within a day |

[VISUAL 3: Severity and the likelihood gate]

**Then likelihood, but only for potential impacts.** Here is the rule that is most often got wrong:

- For an **actual** negative impact, significance is judged on **severity alone**. It is already happening. Asking how likely it is makes no sense, and multiplying by a likelihood factor artificially shrinks a real harm.
- For a **potential** negative impact, significance is judged on **severity and likelihood together**.

**Caution, and this is the most important technical point in the module: do not average the three severity components.** A common consultancy practice scores scale, scope and irremediability from 1 to 5 and averages them. This systematically hides the worst impacts. Consider an impact that is catastrophic in scale, affects few people, and is irreversible: scores of 5, 1 and 5 average to 3.7, which may sit below your threshold. But an impact that is grave and irreversible is severe, whatever its scope. The defensible reading, and the one consistent with human rights due diligence practice, is that **any one of the three dimensions being high can make an impact severe**. Take the highest, or at minimum treat a maximum score on any single dimension as a flag requiring explicit discussion rather than arithmetic.

**And a second rule specific to human rights.** For potential severe negative human rights impacts, **severity takes precedence over likelihood**. A low-probability risk of forced labour in your supply chain does not become immaterial because it is unlikely. This follows from the UN Guiding Principles on Business and Human Rights, which give us the related concept of **salience**: the most salient human rights issues are those that stand out as most at risk of severe negative impact, judged by severity and likelihood but with severity dominant. Module 7 returns to this.

**On scales and matrices.** There is no prescribed scoring scale and no required matrix. A five-point scale with defined anchors for each level is common and works. What matters far more than the scale is that each level has a **written definition** specific to your business, so that two different people scoring the same impact arrive at approximately the same number. An undefined five-point scale is just vibes with decimals.

### 6. Stakeholder engagement that produces information

Most corporate stakeholder engagement for materiality is a survey sent to a list, with a low response rate, mostly from people who already work with the sustainability team. This produces a reassuring document and almost no information.

What distinguishes engagement that works:

**Ask about experience, not about priorities.** A survey asking stakeholders to rank twelve sustainability topics by importance measures their familiarity with sustainability vocabulary, not your impacts. Asking a seasonal worker what happened the last time they raised a safety concern produces evidence.

**Go to the affected, not the available.** The stakeholders easiest to reach are investors and large customers, who are users of information, not affected parties. Affected stakeholders in a supply chain are reached through worker representatives, trade unions, local civil society organisations, grievance records, and site visits with interpreters. This is slower, costs money and is the difference between an assessment and a document.

**Use legitimate proxies where direct access is impossible.** Nature and future generations cannot be surveyed. Workers several tiers down a supply chain often cannot be reached safely or at all. Legitimate proxies include environmental science and basin-level data, credible civil society organisations, academic researchers, worker organisations, and sector-level human rights assessments. State who your proxy was and why.

**Close the loop.** Tell participants what you concluded and what changed. Engagement that produces no visible response trains people not to participate next time, which degrades your evidence base permanently.

**Caution.** Stakeholder engagement does not transfer the judgement. You gather evidence from stakeholders; you and your governance structure make and own the materiality determination. "Our stakeholders told us this was not material" is not a defence if the evidence pointed elsewhere.

### 7. Thresholds, and the matrix problem

A threshold converts scores into a decision. Nothing prescribes where it sits, which makes it a judgement you must justify.

Practical guidance:

- **Set the threshold before you see the results.** Setting it afterwards means setting it to produce the list you wanted, and everyone involved will know.
- **Expect a short list.** A double materiality assessment that returns twenty-three material topics has not filtered anything. If almost everything is material, your threshold is too low or your scoring is undiscriminating. Ten to fifteen is common; fewer is often better.
- **Record the near-misses.** Topics that scored just below the threshold are your watch list and your next review's starting point. They are also the topics you will be asked about.
- **Do not let the matrix do your thinking.** The two-axis matrix with topics plotted as bubbles is a communication device, not a method, and nothing requires you to produce one. Its specific danger is that it implies impact and financial materiality must be traded off against each other, when in fact a topic qualifies on either axis alone. If you publish a matrix, make sure the "material" region includes both the high-impact-only and the high-financial-only corners, not just the top right.

[VISUAL 5: Threshold and the matrix trap]

**Which decision does this serve?** The materiality list serves the single most consequential decision a sustainability function makes: where to spend the next year of its capacity. Every subsequent module in this course measures something. This module decides what. Done well, it is the highest-leverage two weeks in your year. Done as a compliance exercise in a workshop with sticky notes and no evidence, it produces a list that nobody uses and everybody cites.

### 8. Six ways this goes wrong

1. **Running only the financial test and calling it double.** The commonest failure, usually because the risk function already had a process and the sustainability team inherited it.
2. **Confusing impacts with risks.** Produces a register with no record of effects on the world, only of threats to the company.
3. **Averaging severity.** Mathematically convenient, systematically hides the gravest impacts.
4. **Applying likelihood to actual impacts.** Shrinks real, ongoing harms to comfortable mid-range scores.
5. **Stakeholder theatre.** A survey to a convenient list, treated as engagement with affected parties.
6. **Scoring without evidence.** A workshop where senior managers score topics from intuition. Fast, cheap, and produces a formalised version of what the room already believed, which is precisely the thing a materiality assessment exists to challenge.

## 4.2 Concept Visuals: Module 3 (Family B prompts)

**VISUAL 1, The double materiality cross.** Prompt (append to STYLE PREFIX B): "A two-axis diagram. The horizontal axis is labelled 'FINANCIAL MATERIALITY' with the sub-label 'outside-in: effects on the company's value' and runs from 'Low' at left to 'High' at right. The vertical axis is labelled 'IMPACT MATERIALITY' with the sub-label 'inside-out: effects on people and environment' and runs from 'Low' at bottom to 'High' at top. Three regions are shaded in green and labelled: the top-left region 'MATERIAL', the top-right region 'MATERIAL', the bottom-right region 'MATERIAL'. The bottom-left region is left white and labelled 'Not material'. A bold caption beneath reads 'A topic is material if it passes EITHER test. Not both.'"

**VISUAL 2, The eight-step process.** Prompt: "A vertical process flow of eight numbered boxes connected by downward arrows. The boxes read: '1. Understand the context', '2. Identify stakeholders: affected and information users', '3. Build the long list of impacts, risks and opportunities', '4. Engage affected stakeholders', '5. Score impacts on severity', '6. Score risks and opportunities on magnitude, likelihood, time horizon', '7. Set the threshold and produce the list', '8. Validate, document and date'. A bracket on the left spans boxes 1 to 4 labelled 'BUILD THE LONG LIST'. A second bracket spans boxes 5 to 7 labelled 'REDUCE IT'. A third spans box 8 labelled 'MAKE IT DURABLE'."

**VISUAL 3, Severity and the likelihood gate.** Prompt: "A diagram in two parts. The upper part shows three vertical bars of equal width side by side, labelled 'SCALE', 'SCOPE', 'IRREMEDIABILITY', with a bracket above them labelled 'SEVERITY' and a note beside the bracket reading 'take the highest, do not average'. The lower part shows a decision split: an arrow from SEVERITY splits into two paths. The left path is labelled 'ACTUAL impact' and leads to a box reading 'Judge on severity alone'. The right path is labelled 'POTENTIAL impact' and leads to a box reading 'Judge on severity AND likelihood'. A clay-coloured note at the bottom reads 'Human rights: severity takes precedence over likelihood'."

**VISUAL 4, Two stakeholder groups, two purposes.** Prompt: "A diagram with two columns. The left column is headed 'AFFECTED STAKEHOLDERS' and contains five stacked labels: 'Own workers', 'Value chain workers', 'Local communities', 'Consumers and end users', 'Nature and future generations (via proxy)'. An arrow from this column points to a box labelled 'INFORMS IMPACT MATERIALITY'. The right column is headed 'USERS OF SUSTAINABILITY INFORMATION' and contains five stacked labels: 'Investors', 'Lenders and insurers', 'Customers', 'Business partners', 'Regulators and civil society'. An arrow from this column points to a box labelled 'INFORMS FINANCIAL MATERIALITY'. A clay-coloured caption at the bottom reads 'Engaging only the right-hand column produces a financial assessment called a double one'."

**VISUAL 5, Threshold and the matrix trap.** Prompt: "Two small side-by-side diagrams for comparison. The left diagram is headed 'THE TRAP' and shows a two-axis square with only the top-right corner shaded and labelled 'Material', with a cross mark beside it. The right diagram is headed 'CORRECT' and shows the same square with the top-left, top-right and bottom-right regions all shaded and labelled 'Material', with a tick beside it. Beneath both, a horizontal bar chart of eight topic bars descending in height, with a horizontal dashed line across it labelled 'THRESHOLD, set before scoring'. The two bars just below the line are outlined and labelled 'WATCH LIST'. Caption at the bottom: 'If almost everything is material, you have not filtered anything'."

## 4.3 Video Script & Slide Deck (Video 3: "Deciding What Matters", target 7:25)

> Production note: narration below is final copy, roughly 1,150 words. This is the pivotal module of the course; give slide 4 the longest hold.

**[Slide 1, 0:00-0:30]**
"Module 3. If you did the last exercise properly you have somewhere between forty and eighty plausible impacts across your value web. You cannot measure all of them. So this module is the filter, and it is the highest-leverage work a sustainability function does. Meridian has a two-person team. They could spend three years producing beautiful numbers about packaging weight while a water allocation decision in Murcia quietly removes their tomato supply. The filter is what prevents that."

**[Slide 2, 0:30-1:13]**
"The filter is materiality. The word comes from accounting, where information is material if leaving it out would change a reasonable user's decision. Sustainability borrowed it and arrived somewhere more complicated: a topic can be material because of what it does to the world, or because of what it does to the company, and those are different questions with different answers. Materiality is not a ranking of what you care about. It is a judgement about significance, made against stated criteria, with evidence, that you can defend to somebody who disagrees with you. The output is a short, ordered, evidenced list, plus an equally defensible account of what you left out."

**[Slide 3, 1:13-1:55]**
"Two directions, the same two from Module 1. Impact materiality is inside-out: material when your organisation has, or may have, a significant effect on people or the environment, in your operations or value chain. Subject is the company, object is the world, and significance has nothing to do with whether it costs you money. Financial materiality is outside-in: material when it triggers financial effects on you, affecting cash flow, access to finance or cost of capital. Subject is the world, object is the company. Double materiality means assessing both. And the single most misunderstood point in the method: a topic is material if it passes either test. Not both. Either."

**[Slide 4, 1:55-2:58]**
"Get that wrong either way and the assessment is bad. Run only the financial test and you miss the impacts you cause that do not rebound on you, which are often your most serious. Run only the impact test and you miss exposures that threaten the business, and therefore all your good work. Now notice how these two interact. At Meridian, water in Murcia is impact-material because abstraction in a stressed catchment affects other users and habitat, and financially material because allocation restrictions threaten supply. But human rights in the seasonal labour force is impact-material immediately and severely, and only becomes financially material at the moment a journalist or a customer audit finds it. Which tells you something: impact materiality is usually the early warning for financial materiality. A topic that is impact-material and financially immaterial today is often financially material in three years. So treating impact materiality as the soft optional half is not just ethically weak. It is bad risk management."

**[Slide 5, 2:58-3:42]**
"Vocabulary, because precision pays. Collectively these are IROs: impacts, risks and opportunities. An impact is an effect you have on people or the environment. A risk is a sustainability matter that may hurt you financially. An opportunity may help you. And the commonest error in corporate materiality work is confusing an impact with a risk. Groundwater depletion is an impact. Losing access to water is a risk. Related, not the same, and a register listing only the second has no record of the first. Also, positive impacts are in scope. This is not a risk register. Companies underweight their positive impacts because they feel like marketing, then under-measure the things they are proud of."

**[Slide 6, 3:42-4:30]**
"Eight steps. One, understand the context: activities, products, geographies, sites, value chain tiers. This feels like a formality and it is where most of the quality comes from, because an impact you have not conceived of cannot be scored. Two, identify stakeholders in two separate groups, and this distinction gets collapsed constantly. Affected stakeholders are those your activities affect: your workers, supply chain workers, local communities, consumers, and nature and future generations, who cannot speak and need a proxy. Users of sustainability information are investors, lenders, customers, regulators. The first group informs impact materiality, the second financial materiality. Engage only the second, which is the easy option because they are reachable by email, and you produce a financially slanted assessment and call it double."

**[Slide 7, 4:30-5:20]**
"Three, build the long list from several sources, because each has a blind spot. Sector guidance gives a taxonomy and is generic. Hotspot analysis shows where impacts concentrate using spend or volume as a proxy, and is weak on social topics. Internal interviews give operational reality and internal politics. Affected stakeholder input gives you impacts you would never have thought of, slowly. Peer and litigation review tells you what has already gone wrong, backward-lookingly. And your existing risk, health and safety and grievance registers already document issues, framed as risk, so the impacts are hidden inside them. Aim for breadth and resist scoring as you go: sixty IROs reduced with evidence beats fifteen reflecting what the team already believed. Then engage, score, set a threshold, and validate, document and date it."

**[Slide 8, 5:20-6:32]**
"Now the technical heart, where most assessments fail. Impacts are scored on severity, which has three components. Scale: how grave. Scope: how widespread, how many people, how large an area. Irremediability: how hard to put right or compensate for. Then likelihood, but, and this is the rule most often broken, only for potential impacts. An actual negative impact is judged on severity alone. It is already happening; multiplying by a likelihood factor artificially shrinks a real harm. And now the most important technical point in this course: do not average the three components. A common consultancy practice scores each one to five and averages. Consider an impact catastrophic in scale, affecting few people, irreversible: five, one, five, averaging three point seven, which may fall below your threshold. But an impact that is grave and irreversible is severe whatever its scope. Take the highest, or at minimum treat a maximum on any single dimension as a flag requiring discussion rather than arithmetic. And for human rights, severity takes precedence over likelihood. A low-probability risk of forced labour does not become immaterial because it is unlikely."

**[Slide 9, 6:32-7:25]**
"Finally, the threshold. Nothing prescribes where it sits, so justify it. Set it before you see the results, because setting it afterwards means setting it to produce the list you wanted, and everyone will know. Expect a short list: twenty-three material topics is not a filter. Record the near-misses, because those are your watch list and the topics you will be asked about. And do not let the matrix do your thinking. The two-axis bubble chart is a communication device, not a method, and its danger is implying impact and financial materiality trade off against each other, when a topic qualifies on either axis alone. If you publish one, make sure the material region includes the high-impact-only corner and the high-financial-only corner, not just the top right. Next: connecting what you do to the change you cause."

### Slide Deck Specification: Module 3 (Family A prompts, no text in image)

| # | Slide title | On-slide text (max ~25 words) | Image prompt (append to STYLE PREFIX A) |
|---|-------------|-------------------------------|------------------------------------------|
| 1 | Module 3: Deciding What to Measure | Course: Impact Measurement. Module 3 of 8. The highest-leverage two weeks in your year. | "A sustainability manager at a wall covered in sorted cards, removing several and setting them aside, deliberate and unhurried, good natural light." |
| 2 | A Judgement You Can Defend | Not a ranking of what you care about. A significance test, with evidence. | "A pair of balance scales on a desk beside a stack of documents, one pan holding several items and the other a single heavier one." |
| 3 | Two Directions | Impact materiality: our effects on the world. Financial materiality: the world's effects on us. | "Two arrows of equal weight crossing between a stylised factory and a stylised landscape, forming a clean X, neither dominant." |
| 4 | Either, Not Both | A topic is material if it passes either test. Impact materiality is the early warning. | "A single door with two separate keys beside it, either of which clearly fits, resting on a plain surface." |
| 5 | Impacts Are Not Risks | Groundwater depletion is an impact. Losing access to water is a risk. | "A split image: on one side a depleted irrigation channel in a dry field, on the other a closed valve and a padlock on a pumping station." |
| 6 | Two Stakeholder Groups | Affected stakeholders inform impact. Information users inform finance. Do not conflate them. | "Two groups of people in the same frame but clearly separate: field workers and community members on one side, suited analysts with laptops on the other." |
| 7 | Six Sources, Six Blind Spots | Sector guidance, hotspotting, interviews, stakeholders, peers, existing registers. | "Six documents of different kinds fanned out on a table, each partly overlapping the next, one being picked up for closer reading." |
| 8 | Do Not Average Severity | Scale, scope, irremediability. Grave and irreversible is severe whatever the scope. | "Three vertical measuring cylinders of very different fill levels on a laboratory bench, a hand indicating the tallest rather than the middle." |
| 9 | Set the Threshold First | Twenty-three material topics is not a filter. Record the near-misses. | "A horizontal line drawn across a sorted row of cards on a table, with two cards just below the line set slightly apart and kept." |

## 4.4 Quiz: Module 3 (answer key included)

**Q1. A topic scores high on impact materiality and low on financial materiality. What follows?**
A. It is not material, because it fails one of the two tests
B. It is material, because a topic qualifies if it passes either test ✔
C. It should be reassessed until the two scores agree
D. It is material only if stakeholders request its inclusion
*Feedback: Double materiality means assessing both perspectives and treating a topic as material if it passes either. Requiring both is the most common misreading and it systematically excludes the impacts a company causes that do not rebound on it financially, which are often its most serious impacts. Note also that such topics frequently become financially material later: impact materiality is usually the early warning.*

**Q2. Which of these is an impact rather than a risk?**
A. Water allocation restrictions reducing contracted crop volumes
B. Loss of preferred-supplier status with a major retail customer
C. Groundwater depletion in the river basin supplying contracted growers ✔
D. Increased insurance premiums following a drought year
*Feedback: An impact is an effect the company has on people or the environment, pointing outward. Options A, B and D are all financial consequences for the company, pointing inward: they are risks. Confusing the two is the commonest vocabulary error in corporate materiality work, and a register containing only risks has no record of the company's actual effects on the world.*

**Q3. An ongoing negative impact is already occurring. How should its significance be assessed?**
A. Severity multiplied by likelihood
B. Severity alone ✔
C. Likelihood alone
D. Financial magnitude and time horizon
*Feedback: Likelihood applies only to potential impacts. For an actual impact, the event is already happening, so applying a likelihood factor is meaningless and has the effect of artificially shrinking a real harm into a comfortable mid-range score. Potential negative impacts are assessed on severity and likelihood together.*

**Q4. An impact is assessed as catastrophic in scale, affecting a small number of people, and irreversible. Scored 1 to 5, that is 5, 1 and 5. What is the defensible conclusion?**
A. Average the three to 3.7 and compare against the threshold
B. Treat it as severe, because a grave and irreversible impact is severe regardless of how many people it affects ✔
C. Exclude it, because scope is the primary determinant of severity
D. Score it as 5 only if stakeholders confirm the assessment
*Feedback: Averaging severity components is mathematically convenient and systematically hides the gravest impacts. The defensible reading, consistent with human rights due diligence practice, is that a high score on any one of scale, scope or irremediability can make an impact severe. Take the highest, or at minimum treat a maximum on any single dimension as a flag requiring explicit discussion rather than arithmetic.*

**Q5. A company surveys its investors, major customers and trade association for their views on sustainability priorities, and describes the result as stakeholder engagement for its double materiality assessment. What is wrong?**
A. Nothing; these are the stakeholders that matter most
B. Surveys are never an acceptable engagement method
C. All three groups are users of sustainability information, so the engagement informs only financial materiality while being presented as informing both ✔
D. Trade associations cannot be consulted on materiality
*Feedback: Affected stakeholders, such as own workers, value chain workers, local communities and consumers, inform impact materiality. Users of sustainability information, such as investors, lenders and customers, inform financial materiality. Engaging only the second group is the easy option because they are reachable by email, and it produces a financially slanted assessment presented as a double one. Where affected stakeholders cannot be reached directly, use a legitimate proxy and state what it was.*

## 4.5 Exercise 3: Your Double Materiality Assessment (Impact Measurement Workbook, artefact #3)

**Goal:** Produce a defensible, evidenced, documented materiality list for your organisation. Time: 4 to 6 hours spread over at least two sittings, plus any stakeholder contact you can arrange. This is the longest exercise in the course and the one everything afterwards depends on. Model answer provided for Meridian Foods.

**Instructions:**

1. **Write the context statement.** One page: what the organisation does, its products, business model, geographies, sites, value chain tiers, and significant business relationships. Reuse your Module 2 value web map rather than starting again.
2. **List your two stakeholder groups separately.** Affected stakeholders in one column, users of sustainability information in the other. For each affected stakeholder group, note how you could reach them, or name the proxy you would use and why it is legitimate. Mark any group you cannot reach at all; that is a documented limitation, not a reason to omit them from the column.
3. **Build the long list.** Use at least four of the six sources in the table. Target 40 or more IROs. Label each as impact, risk or opportunity, and label each impact as actual or potential, and positive or negative. Do not score anything yet. Reviewers should reject long lists under 25 entries or lists containing no positive impacts.
4. **Define your scoring scales in writing.** Before scoring, write definitions for each level of your scale for scale, scope, irremediability, likelihood, and financial magnitude. Use your own business's units and realities: what does "5" mean for scope at your company? If two colleagues cannot score the same impact to within one point using your definitions, the definitions are not finished.
5. **Score the impacts.** Severity on all three components, recorded separately and not averaged. Likelihood only for potential impacts. Flag any impact scoring maximum on a single dimension for explicit discussion and record that discussion's conclusion. Attach to each score a one-line note on the evidence behind it. Scores without evidence notes should be rejected.
6. **Score the risks and opportunities.** Magnitude, likelihood and time horizon. Express magnitude in money where possible, a range where not, an order of magnitude where not even that. Do not score everything as medium.
7. **Set your threshold, and record when you set it.** Write the threshold and the justification before you look at the sorted results. If you cannot resist looking first, say so in the documentation; an honest note about method is worth more than a tidy fiction.
8. **Produce the outputs.** A material topics list, ordered, with the reason for each. A watch list of near-misses. An exclusions note covering anything significant you assessed and dropped, with the reason. And a limitations note: what you could not assess, whom you could not reach, and what you would do differently with more time or budget.
9. **Sanity-check against the decision test.** For each material topic, name the decision in the next eighteen months that it informs. If a topic on your material list informs no decision and carries no legal obligation, that is not necessarily wrong, but write one sentence explaining why it is nonetheless material. If you cannot, reconsider the score.
10. **Plan the validation.** Name the people who must sign off, the forum, and the date. Name your review cycle.

**Deliverable:** 5 to 7 page "Double Materiality Assessment" including context statement, stakeholder table, scored long list, material topics list, watch list, exclusions note, limitations note and validation plan. Templates provided: use VISUAL 2 as the process checklist, VISUAL 3 as the scoring sheet, VISUAL 4 as the stakeholder table.

**Reviewer rubric:** context statement present and specific ✓ | both stakeholder groups populated separately, with reach method or named proxy for each affected group ✓ | long list of 25 or more IROs, correctly labelled, including positive impacts ✓ | scoring scales defined in writing with business-specific anchors ✓ | severity components recorded separately, not averaged ✓ | likelihood applied only to potential impacts ✓ | every score carries an evidence note ✓ | financial magnitude expressed in money or a stated range, not uniformly "medium" ✓ | threshold stated with justification and with timing disclosed ✓ | material list, watch list, exclusions note and limitations note all present ✓ | decision named for each material topic ✓ | validation forum and review cycle named ✓

**Model answer note for the build team:** the Meridian version should demonstrate (a) a long list of around 45 IROs; (b) water in the Spanish catchments scoring severe via irremediability despite moderate scope, which is the worked illustration of the do-not-average rule; (c) seasonal agricultural labour rights scoring severe on potential impact with severity taking precedence over a moderate likelihood; (d) packaging weight scoring below threshold and landing on the watch list, having been the team's assumed top priority at the outset; (e) an exclusions note covering employee commuting; (f) a limitations note recording that tier 2 and beyond for spot-market tomato paste could not be assessed at all; and (g) a threshold of 4.0 on a five-point scale, set and dated before scoring, returning 11 material topics. Note the threshold is deliberately set above the 3.7 average in the do-not-average worked example, so that the example demonstrates the problem for Meridian's own case.

---

# PART 5: MODULE 4, IMPACT LOGIC: THEORY OF CHANGE AND THE FIVE DIMENSIONS

**Module duration:** ~2.5 hours | **Prerequisites:** Modules 1, 2 and 3 | **Platform tool:** none

> **Build note for Claude Code.** The **Five Dimensions of Impact** introduced in section 6 is the methodological spine of the course and is reused in Modules 5, 6, 7 and 8 and in the capstone. Build VISUAL 2 to the highest production standard in the course and make it a persistent downloadable resource in the LMS sidebar on every page, not buried inside this module. The source for the Five Dimensions is the Impact Management Project, now carried forward by Impact Frontiers; attribute it.
>
> The Theory of Change content comes from the supplied *Developing your Theory of Change* deck, slides 1 to 13 only. Slides 14 to 31 and 35 to 37 of that deck duplicate *Introduction to Impact Measurement*, already harvested in Module 1. Slides 32 to 34 are harvested in Module 6. Do not use any of them twice.

**Learning objectives.** After this module you can: (1) explain why an impact logic must precede measurement; (2) build a Theory of Change from inputs through to impact with explicit causal pathways; (3) surface and test the assumptions each causal link rests on; (4) apply the Five Dimensions of Impact to interrogate any impact claim, including other people's; (5) design indicators at output, outcome and impact level and distinguish leading from lagging; (6) set a baseline, including choosing between a current and a future baseline; (7) write a target that means something; (8) recognise six common failure patterns.

## 5.1 Reading Content

### 1. Why you cannot skip this

You have a material topics list. The obvious next move is to start measuring, and it is the wrong one, because you do not yet know what to measure *about* each topic.

Take water at Meridian's Spanish sites. What is the number? Cubic metres abstracted? Cubic metres per tonne of product? Share of abstraction from stressed sources? Hectares under efficient irrigation? Number of growers with a water management plan? Depth to groundwater in the basin? Each of those is a legitimate water metric, each costs something different to obtain, and they answer entirely different questions. Choosing between them requires knowing what change you are trying to cause and through what mechanism.

> A **Theory of Change** is a roadmap connecting your activities to your outcomes and impact. It defines what you are trying to achieve and how you expect to achieve it, and it therefore determines which impacts you should measure and how you should articulate them.

Five things it gives you, and the fifth is the one that matters most for this course:

1. Clarity on goals and objectives, before implementation rather than after.
2. A strategy for achieving them.
3. A way of understanding your progress.
4. A way of communicating your work to stakeholders.
5. **An impact logic: an explicit, inspectable argument for why your activity causes the change you claim.**

That last one is what turns a number into a claim. Without it you have measurements. With it you have evidence.

### 2. The chain, with the arrows taken seriously

You met the five links in Module 1. Here they are again, with the part that was left out: the arrows.

| Link | The question it answers |
|---|---|
| **Inputs** | What human, physical and financial resources will you need? |
| **Activities** | Which services, activities and products will you deliver? |
| **Outputs** | What immediate, tangible results do you expect to see? |
| **Outcomes** | Which longer-term goals does this help achieve, and with what indicators? |
| **Impact** | What benefits are transferred to the wider system as a result? |

[VISUAL 1: The Theory of Change canvas]

**The arrows are the theory.** The boxes are description; the arrows are claims. Each arrow says "this causes that", and each is an assumption that may be false. A Theory of Change that lists five boxes without interrogating four arrows is a list, not a theory.

So write the arrows out explicitly, in this form:

> **IF** we deliver [output], **THEN** [outcome] will follow, **BECAUSE** [mechanism], **PROVIDED THAT** [assumption].

Worked for Meridian:

> **IF** we complete irrigation audits and water management plans with 40 contracted growers, **THEN** irrigation water use per tonne will fall, **BECAUSE** the audits identify specific recoverable losses and the plans commit growers to addressing them, **PROVIDED THAT** growers have the capital to implement the recommendations, the recommendations survive a dry year, and nothing in their contract rewards them for using more water.

Notice what that last clause did. Writing out the assumption surfaced the structural problem the Module 2 iceberg exercise found: Meridian's contracts pay growers on yield per hectare and say nothing about water. The Theory of Change has just told us that the engagement programme will probably underperform, and why, and what to change. That is the method earning its keep before a single measurement has been taken.

**Key Idea.** The most valuable output of a Theory of Change is usually not the diagram. It is the list of assumptions, because each assumption is either something to verify, something to manage, or a reason the plan will not work. Teams that produce a tidy diagram and no assumption list have done the decorative half of the exercise.

### 3. Causality needs a systems view

A Theory of Change drawn in isolation becomes a straight line from your activity to a world-scale benefit, which nobody believes. Two correctives, both carried from Module 2.

**Look at the wider system.** Your causal chain runs through a context that has its own drivers, structures and behaviours. Those either carry your intervention or absorb it. The iceberg is the tool: an intervention aimed at the outcome layer, in a system whose structures push the other way, produces a short-lived result and a disappointing year three.

**Build the roadmap on your current assumptions, and expect to revise.** A Theory of Change is a hypothesis about causation, dated. It is not a commitment device and it is not a communications asset first. Revisit it when the evidence disagrees with it, which it will.

### 4. Three worked impact pathways

Short, real-shaped examples, adapted from the Adaptation and Resilience Investors Collaborative (ARIC) framework. Note how compact a usable pathway is: one output, one or two outcomes, one or two impact areas.

**Pathway A: a direct operational intervention.**
*Output:* drip irrigation equipment installed on a defined number of farms. → *Outcome:* maintained or improved water availability in response to climate-driven increasing water scarcity. → *Impact:* people, through agricultural production and food security; planet, through reduced abstraction pressure.

**Pathway B: a new product line.**
*Output:* facilities established for a new product line of flood-warning technologies for wastewater treatment plants. → *Outcome:* increased provision of adaptation and resilience solutions. → *Impact:* planet, through reduced discharge of untreated wastewater during flood events.

**Pathway C: a change in internal practice, with multiple pathways.**
*Output:* commitment to a physical climate risk management regime. → *Outcomes:* maintained or improved water availability; improved business practices for adaptation and resilience. → *Impacts:* people and planet, through reduced abstraction improving freshwater ecosystem resilience; economy, through minimised production shutdowns during extreme drought.

[VISUAL 3: Three impact pathways]

**In practice.** Pathway C is the shape most corporate interventions actually take: a change in internal practice producing several outcomes across several impact areas, including one that is straightforwardly commercial. Do not be embarrassed by the commercial outcome. A pathway with a business benefit in it is a pathway that will still be funded in year three.

### 5. Indicators: choosing the number

Now you can choose what to measure, because the Theory of Change tells you where in the chain you need visibility.

**Indicators at three levels:**

| Level | Measures | Meridian water example | Character |
|---|---|---|---|
| **Output** | What you delivered | Number of audits completed; hectares with a water management plan | Lagging on delivery, leading on effect. Cheap, fully attributable |
| **Outcome** | What changed for the target group | Irrigation water per tonne of tomatoes, by grower, by season | The core measurement. Moderate cost, partly attributable |
| **Impact** | What changed in the system | Basin abstraction relative to renewable availability; groundwater level trend | Often secondary data. Expensive or impossible to attribute to you alone |

[VISUAL 4: The indicator ladder]

**What makes an indicator good.** Six tests, and a proposed indicator should pass all six:

1. **Relevant.** It measures the change in your Theory of Change, not a proxy you happen to have data for.
2. **Sensitive.** It moves when the thing you care about moves. An indicator that stays flat through real change is useless.
3. **Attributable, or honestly not.** You can say how much of the movement is yours. Where you cannot, say so rather than implying you can.
4. **Obtainable.** The data exists or can be collected at a cost proportionate to the decision it serves.
5. **Consistent.** Defined precisely enough that it means the same thing next year and when a different person calculates it. Write the definition down, including the denominator.
6. **Unmanipulable.** Hard to improve without improving the underlying reality. An indicator that can be improved by reclassification will be.

**Caution: the denominator is where most indicator trouble lives.** "Water use per tonne of product" falls if you shift your mix toward heavier products, with no change in behaviour. Intensity indicators are useful and they hide absolute increases. Report both an absolute and an intensity figure, always, and if you can only report one, report the absolute.

**Leading and lagging, again.** Outcome and impact indicators are lagging: they tell you about a period you can no longer affect. Output and structural indicators are leading. A usable indicator set has both. The pattern to aim for is two or three outcome indicators per material topic, each paired with one leading indicator that moves earlier.

### 6. The Five Dimensions of Impact

This is the spine of the course. It comes from the Impact Management Project, is widely used in impact investing, and works just as well inside a company. It is a quality framework: five questions to ask of any impact claim, including the ones you are about to make.

| Dimension | The question | What a weak answer looks like |
|---|---|---|
| **What?** | What outcome is occurring, is it positive or negative, and how important is that outcome to the people experiencing it? | The outcome is named in the company's language rather than the stakeholder's, and no one has asked whether they consider it important |
| **Who?** | Which stakeholders experience the outcome, and how underserved are they in relation to it? | "Communities", "farmers", "society". No specificity, no baseline position |
| **How much?** | How many stakeholders, what degree of change, and over what duration? | A number of beneficiaries with no depth and no duration. Scale only |
| **Contribution?** | Would this outcome have occurred anyway? Is the result better than the counterfactual? | No counterfactual considered. All observed change attributed to the intervention |
| **Risk?** | What is the likelihood that impact is different from expected? | No risk assessment. The plan is presented as the outcome |

[VISUAL 2: The Five Dimensions of Impact]

**Each dimension, with the corporate version spelled out.**

**What.** Name the outcome in terms of the change experienced, not the activity delivered, and establish its importance to the people experiencing it rather than to you. Importance is not self-evident: a community may rate reliable water supply far above the biodiversity outcome you are reporting, and if you have never asked, you do not know which you are improving.

**Who.** Specify the stakeholders and their starting position. "How underserved" is the critical and most-skipped part: delivering a given improvement to a group that already had good provision is a smaller impact than delivering the same improvement to a group that had none. Two interventions with identical outcome metrics can have very different impact because they reach different people.

**How much.** Three sub-questions, and most reporting answers only the first:
- **Scale:** how many, how much area, how large a share.
- **Depth:** how much change per unit. A 2% improvement for a million people and a 60% improvement for two thousand are both real and are not the same thing.
- **Duration:** for how long. An improvement that lasts one season is not the same as one embedded in infrastructure or contract.

**Contribution.** The hardest and the most important. Would it have happened anyway? This requires a counterfactual, which is a view of what would have occurred without you. Sometimes a counterfactual is straightforward: the technology did not exist in the region, nobody else was supplying it. Usually it is not, and you must construct one from a baseline, a trend, a comparison group, or a documented argument. Section 7 covers the mechanics.

**Risk.** The likelihood that the impact differs from expectation. Nine standard impact risk types are in common use; for a corporate practitioner the three that bite most often are **evidence risk** (insufficient data to know whether the impact is occurring), **external risk** (factors outside your control determine the outcome, such as rainfall), and **unexpected impact risk** (significant unintended consequences). Note that this last one is where maladaptation lives, and Module 8 treats it in depth.

**Key Idea: use this on other people's claims first.** The quickest way to internalise the Five Dimensions is to apply them to a supplier's sustainability claim, a competitor's report, or a consultancy's proposal. Most impact claims in circulation answer "what" and part of "how much" and are silent on "who", "contribution" and "risk". Once you have seen that pattern three or four times you will not be able to unsee it, which is exactly the intention.

### 7. Baselines and counterfactuals

A **baseline** is the state against which change is measured. A **counterfactual** is what would have happened without your intervention. They are related and not the same: the baseline is a measurement, the counterfactual is an argument.

**Two kinds of baseline, and choosing wrongly is a common error.**

- A **current baseline** represents observable, present-day conditions. Appropriate when the system is stable.
- A **future baseline** represents projected conditions without your intervention. Necessary when the underlying trend is moving, which in climate and water contexts it usually is.

Why this matters: measuring against a current baseline in a deteriorating system understates your impact, sometimes to the point of showing failure where there was success. If basin water availability is declining 3% a year and your intervention holds a grower's availability flat, a current baseline shows no improvement while the honest counterfactual shows you prevented a 3% decline.

**A worked example, adapted from the ARIC framework.** A port operator is considering upgraded coastal flood drainage. Historical data shows the port floods about three times a year. Climate projections estimate that without investment it would flood ten times a year within thirty years. With the investment, the operator assesses that flood-prone areas would flood five times a year even with climate change. The impact is the difference between the two futures, ten against five, not the difference from today's three. Comparing with and without the investment is what allows the operator to quantify the value of adapting, and it also sets a measurable target for the asset's lifespan.

[VISUAL 5: Baseline and counterfactual]

**Caution.** A future baseline is a projection and therefore contestable, which makes it the single easiest place to flatter your results. Two rules: construct it from an external, citable source rather than your own assumption wherever possible, and state it explicitly so a reader can disagree with your projection rather than with your arithmetic.

### 8. Targets that mean something

A target converts a Theory of Change into a commitment. Five properties, and a target missing any of them is decoration:

1. **A stated metric**, defined precisely, with its denominator if it has one.
2. **A baseline value and baseline year**, stated. A target with no baseline cannot be assessed.
3. **A target value and target year.**
4. **A boundary.** Which entities, which sites, which value chain stages. A target whose boundary is unstated can be met by changing the boundary.
5. **A stated basis.** Why this value: what makes it achievable, and what makes it sufficient. These are different tests and most corporate targets answer neither.

**In practice.** Meridian's existing 2030 emissions target was set three years ago without a Scope 3 baseline. It therefore has properties 1, 3 and partly 4, and is missing 2 and 5 for the great majority of its emissions. This is extremely common and it is not a scandal, but it does mean the target currently cannot be managed, only hoped for. The honest move once a Scope 3 baseline exists is to restate the target with its full boundary and basis, and to explain the restatement rather than quietly replacing the number.

### 9. Six ways this goes wrong

Adapted from the source material and translated to corporate practice. Five of the six map directly to the source deck; the sixth, on skipping the assumptions, replaces a source pitfall about rapid prototyping that does not transfer to a corporate audience:

1. **Impact goals left vague.** "Being a responsible water user" cannot be tested, so it cannot be managed or disproved.
2. **Only short-term outcomes considered.** Produces a logic that terminates at the first measurable step and never reaches impact.
3. **Operational reality ignored.** A Theory of Change requiring behaviour nobody in operations has agreed to, resourced or been incentivised for.
4. **Context disregarded.** No systems view, so the surrounding drivers and structures are assumed neutral when they are usually not.
5. **A single pathway treated as certain.** One route to success, no alternatives considered, no plan for the assumption failing.
6. **The diagram produced, the assumptions skipped.** The commonest of all, and the reason so many corporate Theories of Change are beautiful and useless.

## 5.2 Concept Visuals: Module 4 (Family B prompts)

**VISUAL 1, The Theory of Change canvas.** Prompt (append to STYLE PREFIX B): "A landscape canvas template. Five large empty columns run left to right, headed 'INPUTS', 'ACTIVITIES', 'OUTPUTS', 'OUTCOMES', 'IMPACT'. Beneath each header is a small prompt question: under INPUTS 'what resources will you need?', under ACTIVITIES 'what will you deliver?', under OUTPUTS 'what immediate results?', under OUTCOMES 'what longer-term change?', under IMPACT 'what benefit to the wider system?'. Between each pair of columns sits a large rightward arrow, and each arrow carries a small empty label box marked 'ASSUMPTION'. A narrow full-width strip beneath all five columns is divided into four labelled boxes: 'Suppliers', 'Operations', 'Products', 'Society'. Caption at the bottom: 'The boxes are description. The arrows are the theory.'"

**VISUAL 2, The Five Dimensions of Impact.** *Highest production priority in the course.* Prompt: "A pentagon diagram with five equal segments radiating from a central circle labelled 'ANY IMPACT CLAIM'. The five segments are labelled around the outside: 'WHAT?', 'WHO?', 'HOW MUCH?', 'CONTRIBUTION?', 'RISK?'. Each segment carries a small italic question beneath its label: under WHAT 'which outcome, and how important to those experiencing it?', under WHO 'which stakeholders, and how underserved?', under HOW MUCH 'scale, depth, duration', under CONTRIBUTION 'would it have happened anyway?', under RISK 'how likely is impact to differ from expectation?'. Caption at the bottom: 'Apply it to other people's claims first'. 1:1 square aspect ratio."

**VISUAL 3, Three impact pathways.** Prompt: "Three stacked horizontal pathway diagrams, each with three connected boxes left to right under shared column headers 'OUTPUT', 'OUTCOME', 'IMPACT'. Pathway A is labelled at its left edge 'A' and reads: 'Drip irrigation installed on x farms' / 'Maintained or improved water availability' / 'People, Planet'. Pathway B is labelled 'B' and reads: 'New product line facilities established' / 'Increased provision of adaptation solutions' / 'Planet'. Pathway C is labelled 'C' and reads: 'Physical climate risk management regime committed' / two stacked outcome boxes 'Maintained or improved water availability' and 'Improved business practices' / three stacked impact boxes 'People', 'Planet', 'Economy'. Caption at the bottom: 'Pathway C is the shape most corporate interventions actually take'."

**VISUAL 4, The indicator ladder.** Prompt: "A three-rung ladder diagram rising from bottom left to top right. The bottom rung is labelled 'OUTPUT INDICATOR' with sub-label 'what you delivered. Cheap, fully attributable'. The middle rung is labelled 'OUTCOME INDICATOR' with sub-label 'what changed for the target group. The core measurement'. The top rung is labelled 'IMPACT INDICATOR' with sub-label 'what changed in the system. Often secondary data'. Alongside the ladder, a vertical arrow pointing up is labelled 'INCREASING COST AND DIFFICULTY OF ATTRIBUTION'. To the left of the ladder, two small brackets: one spanning the bottom rung labelled 'LEADING', one spanning the top two rungs labelled 'LAGGING'. Caption at the bottom: 'Two or three outcome indicators per topic, each paired with one leading indicator'."

**VISUAL 5, Baseline and counterfactual.** Prompt: "A line chart on a clean grid. The horizontal axis is labelled 'TIME' with three marks: 'Today', 'Year 15', 'Year 30'. A single point at Today on the left is marked with a dot labelled 'Current baseline: 3 flood events per year'. From that point two lines diverge rightward: an upper line rising steeply to a point labelled 'Without investment: 10 events per year', and a lower line rising gently to a point labelled 'With investment: 5 events per year'. The vertical gap between the two end points is marked with a bracket labelled 'THE IMPACT'. A separate bracket from Today's dot up to the lower line's end point is marked with a cross and labelled 'NOT the impact'. Caption at the bottom: 'In a deteriorating system, a current baseline understates your result'."

## 5.3 Video Script & Slide Deck (Video 4: "From Material Topic to Measurable Claim", target 7:41)

> Production note: narration below is final copy, roughly 1,191 words.

**[Slide 1, 0:00-0:30]**
"Module 4. You have a material topics list, so the obvious next move is to start measuring. It is the wrong move, because you do not yet know what to measure about each topic. Take water at Meridian's Spanish sites. Cubic metres abstracted? Per tonne of product? Share from stressed sources? Hectares under efficient irrigation? Growers with a water plan? Depth to groundwater? Every one is a legitimate water metric, each costs something different, and they answer completely different questions."

**[Slide 2, 0:30-1:09]**
"Choosing between them requires knowing what change you are trying to cause and by what mechanism. That is a Theory of Change: a roadmap connecting your activities to your outcomes and impact. It gives you clarity on goals before implementation rather than after, a strategy for achieving them, a way of understanding progress, a way of communicating to stakeholders, and the one that matters most here: an explicit, inspectable argument for why your activity causes the change you claim. That last one is what turns a number into a claim. Without it you have measurements. With it you have evidence."

**[Slide 3, 1:09-1:41]**
"You met the five links in Module 1. Here is the part I left out: the arrows. The boxes are description; the arrows are claims. Each arrow asserts that this causes that, and each is an assumption that might be false. A Theory of Change listing five boxes without interrogating four arrows is a list, not a theory. So write the arrows out explicitly: if we deliver this output, then this outcome follows, because of this mechanism, provided that these assumptions hold."

**[Slide 4, 1:41-2:44]**
"Watch what happens when Meridian does that. If we complete irrigation audits and water plans with forty growers, then water per tonne will fall, because the audits identify recoverable losses and the plans commit growers to fixing them, provided that growers have the capital, the recommendations survive a dry year, and nothing in their contract rewards them for using more water. Look at that last clause. Writing out the assumption just surfaced the structural problem the iceberg exercise found: Meridian's contracts pay growers on yield per hectare and say nothing about water. The Theory of Change has told us the programme will probably underperform, why, and what to change, before a single measurement. Which is why the most valuable output here is almost never the diagram. It is the assumption list. Every assumption is either something to verify, something to manage, or a reason the plan will not work. A tidy diagram and no assumption list is the decorative half of the exercise."

**[Slide 5, 2:44-3:37]**
"Now you can choose indicators, because the Theory of Change tells you where you need visibility. Three levels. Output indicators measure what you delivered: audits completed, hectares with a plan. Cheap, fully attributable. Outcome indicators measure what changed for the target group: water per tonne, by grower, by season. The core measurement. Impact indicators measure what changed in the system: basin abstraction against renewable availability. Usually secondary data, often impossible to attribute to you alone. Six tests for a good indicator: relevant, sensitive, honestly attributable, obtainable, consistently defined, hard to improve without improving reality. And one warning: the denominator is where most indicator trouble lives. Water per tonne of product falls if your mix gets heavier, with no change in behaviour. Report absolute and intensity together, and if you can only report one, report the absolute."

**[Slide 6, 3:37-4:37]**
"Here is the framework that is the spine of this course, and you will use it in every remaining module. The Five Dimensions of Impact, from the Impact Management Project. Five questions for any impact claim, including your own. What: which outcome, positive or negative, and how important is it to the people experiencing it, not to you. Who: which stakeholders, and how underserved were they to begin with. How much: how many, how much change each, for how long. Contribution: would this have happened anyway? Risk: how likely is the impact to differ from expectation? And the fastest way to internalise this is to apply it to somebody else's claim. A supplier's statement. A competitor's report. A consultant's proposal. Most impact claims in circulation answer what, and part of how much, and are silent on who, contribution and risk. Once you have seen that three or four times you cannot unsee it, which is the intention."

**[Slide 7, 4:37-5:25]**
"Two deserve a moment. Who, because the underserved part is what everyone skips: delivering a given improvement to a group that already had good provision is a smaller impact than the same improvement to a group that had none. Two interventions with identical outcome metrics can have very different impact because they reach different people. And how much, because most reporting answers only scale. Scale is how many. Depth is how much change each one got, and a two percent improvement for a million people and a sixty percent improvement for two thousand are both real and not remotely the same. Duration is how long it lasts, and an improvement embedded in infrastructure or a contract is worth more than one lasting a season."

**[Slide 8, 5:25-6:39]**
"Then contribution, the hardest of the five. Would it have happened anyway? That needs a counterfactual: a view of what would have occurred without you. And a baseline, which is not the same thing. A baseline is a measurement; a counterfactual is an argument. A current baseline is today's observable conditions, fine when the system is stable. A future baseline is projected conditions without your intervention, and you need it whenever the trend is moving, which in climate and water contexts it almost always is. Take a port flooding three times a year today. Projections say that without investment it floods ten times a year within thirty years. With investment, five. The impact is the difference between those two futures, ten against five, not the difference from today's three. Measure against a current baseline in a deteriorating system and you understate your result, sometimes showing failure where there was success. One caution: a future baseline is a projection and the easiest place in this method to flatter yourself. Build it from an external citable source and state it explicitly, so a reader can disagree with your projection rather than your arithmetic."

**[Slide 9, 6:39-7:41]**
"Last: targets. A target converts your Theory of Change into a commitment, and needs five properties. A precisely defined metric with its denominator. A baseline value and year. A target value and year. A stated boundary, because a target whose boundary is unstated can be met by changing the boundary. And a stated basis: why this number, what makes it achievable, and separately what makes it sufficient. Those last two are different tests and most corporate targets answer neither. Meridian's 2030 target was set three years ago with no Scope 3 baseline, so it is missing the baseline and the basis for the overwhelming majority of its emissions. Extremely common, not a scandal, but it does mean the target can only be hoped for, not managed. The honest move once a baseline exists is to restate it with its full boundary and basis, and explain the restatement rather than quietly swapping the number. Next: the numbers themselves. Carbon."

### Slide Deck Specification: Module 4 (Family A prompts, no text in image)

| # | Slide title | On-slide text (max ~25 words) | Image prompt (append to STYLE PREFIX A) |
|---|-------------|-------------------------------|------------------------------------------|
| 1 | Module 4: Impact Logic | Course: Impact Measurement. Module 4 of 8. Six legitimate water metrics, six different questions. | "Six different measuring instruments laid out on a workbench, all clearly for measuring water in different ways, a hand hovering undecided above them." |
| 2 | A Roadmap, Not a Report | What change are you causing, and by what mechanism? | "A hand-drawn route sketched on paper beside a site map, with alternative branches pencilled in, working document rather than finished artefact." |
| 3 | The Arrows Are the Theory | Five boxes without four interrogated arrows is a list, not a theory. | "Five blocks on a table connected by drawn arrows, with one arrow circled and question-marked in pencil." |
| 4 | The Assumption List Is the Prize | Writing it out found the contract clause that will defeat the programme. | "A contract document on a desk with one clause highlighted, an irrigation audit report beside it, a pen resting between the two." |
| 5 | Report the Absolute | Intensity indicators fall when your product mix gets heavier. Nothing changed. | "Two charts side by side on a screen, one trending down and one trending up, an analyst pointing at the upward one." |
| 6 | Five Questions for Any Claim | What · Who · How much · Contribution · Risk. | "Five cards fanned in a hand, held up against a report lying open on a desk, as though checking one against the other." |
| 7 | Scale Is Not Depth | 2% for a million people. 60% for two thousand. Both real. Not the same. | "Two groups shown at different scales in one frame: a large sparse crowd and a small dense cluster, each with a different degree of visible change." |
| 8 | Two Futures, Not One Past | The impact is ten floods against five. Not five against today's three. | "A coastal port facility with drainage works under construction, storm clouds on one horizon and clear sky on the other." |
| 9 | Five Properties of a Real Target | Metric. Baseline and year. Target and year. Boundary. Basis. | "A target document pinned to a board with five annotations in the margin, two of them left blank and marked with question marks." |

## 5.4 Quiz: Module 4 (answer key included)

**Q1. What does the module identify as the most valuable output of a Theory of Change exercise?**
A. The diagram, because it communicates the strategy to stakeholders
B. The list of assumptions behind each causal arrow ✔
C. The list of indicators
D. The impact statement
*Feedback: The boxes are description; the arrows are claims, and each arrow rests on an assumption that may be false. Every assumption is either something to verify, something to manage, or a reason the plan will not work. In the worked example, writing the assumptions out surfaced the fact that grower contracts reward yield per hectare and say nothing about water, which predicts the programme's underperformance before any measurement is taken.*

**Q2. A company reports "water use per tonne of product fell 7% this year". What should a careful reader check first?**
A. Whether the figure was assured
B. Whether the product mix changed, since a shift toward heavier products reduces intensity with no change in behaviour ✔
C. Whether the figure covers all sites
D. Whether the baseline year was restated
*Feedback: The denominator is where most indicator trouble lives. Intensity indicators are useful and they can fall while absolute use rises. The rule is to report absolute and intensity together, and if only one can be reported, report the absolute. The other options are all reasonable checks, but the mix effect is the specific trap this indicator sets.*

**Q3. Which of the Five Dimensions of Impact is most often missing from corporate impact claims?**
A. What, because outcomes are rarely named
B. How much, because scale is rarely quantified
C. Contribution and risk, because claims rarely consider the counterfactual or the chance the impact differs from expectation ✔
D. Who, because stakeholders are always specified
*Feedback: Most impact claims in circulation answer "what" and part of "how much", and are silent on "who", "contribution" and "risk". Contribution asks whether the outcome would have occurred anyway; risk asks how likely it is that the impact differs from expectation. Applying the five dimensions to other organisations' claims is the fastest way to learn to spot the pattern, and then to avoid it in your own work.*

**Q4. In a catchment where water availability is declining 3% a year, an intervention holds a grower's availability flat. Measured against a current baseline, what does this show, and why is that a problem?**
A. A 3% improvement, which overstates the result
B. No improvement, which understates the result, because the honest counterfactual is a 3% decline prevented ✔
C. A 3% decline, which correctly reflects the trend
D. Nothing measurable, because flat results cannot be assessed
*Feedback: A current baseline represents present-day observable conditions and is appropriate when the system is stable. Where the underlying trend is moving, a future baseline representing projected conditions without the intervention is necessary. Measuring against a current baseline in a deteriorating system understates impact and can show failure where there was success. The caution is that projections are contestable, so build the future baseline from an external citable source and state it explicitly.*

**Q5. Which target is managed rather than merely hoped for?**
A. "Net zero by 2050."
B. "Reduce emissions 50% by 2030."
C. "Reduce absolute Scope 1 and 2 market-based emissions 50% from a 2024 baseline of 12,600 tCO2e by 2030, covering all three manufacturing sites and the owned fleet, based on a modelled abatement pathway costing €X per tonne." ✔
D. "Become a leader in responsible water stewardship."
*Feedback: A real target states the metric precisely with its denominator, a baseline value and year, a target value and year, a boundary, and a basis covering both achievability and sufficiency. Option C has all five. Option B is missing baseline, boundary and basis. Option A is missing all of them, and option D is not a target at all, since it cannot be tested and therefore cannot be managed or disproved.*

## 5.5 Exercise 4: Your Theory of Change and Indicator Set (Impact Measurement Workbook, artefact #4)

**Goal:** Build an inspectable impact logic for your highest-priority material topic, and derive an indicator set and a target from it. Time: 3 hours. Model answer provided for Meridian Foods.

**Instructions:**

1. **Pick one material topic** from your Module 3 list. Your highest-ranked one, unless it is impossible to work with, in which case your second.
2. **Draft the Theory of Change.** Complete all five columns for that topic. Keep it compact: one to three items per column. A sprawling Theory of Change is usually several Theories of Change that have not been separated.
3. **Write out all four arrows** in the IF / THEN / BECAUSE / PROVIDED THAT form. One per arrow, in full sentences. This is the core of the exercise and reviewers should return submissions that skip it.
4. **Extract and classify the assumption list.** Pull every "provided that" clause into a list. Classify each as: *verify* (we can test this with data we could get), *manage* (we must actively make this true), or *fatal* (if this is false the logic collapses). For every fatal assumption, write what you will do about it.
5. **Map it onto the value web.** Mark which of the four areas from Module 2 each activity and outcome sits in. If everything sits in operations, check whether you have chosen a topic that matters.
6. **Design the indicator set.** Two or three outcome indicators, each with one paired leading indicator, plus one impact indicator even if it relies on secondary data. For each: write the full definition including the denominator, the data source, the collection frequency, the owner by role, and an honest note on attribution.
7. **Run the six indicator tests** on each proposed indicator. Relevant, sensitive, attributable or honestly not, obtainable, consistent, unmanipulable. Any indicator failing two or more should be replaced, and the failure recorded.
8. **Establish your baseline.** State the baseline value, the baseline year, and whether you are using a current or a future baseline. If future, state the projection and cite its external source. If you do not have baseline data, say so and state how and when you will get it; "to be established" with a date is acceptable, "to be established" alone is not.
9. **Construct the counterfactual.** Write one paragraph on what would have happened without the intervention, and name the evidence it rests on: a trend, a comparison group, a documented argument, or a cited projection. Then write one sentence on the strongest objection to your counterfactual.
10. **Write the target.** All five properties: metric with denominator, baseline value and year, target value and year, boundary, and basis covering both achievability and sufficiency separately.
11. **Apply the Five Dimensions to your own logic.** Answer all five questions about your own Theory of Change. Be hardest on "who" and "contribution". Note any dimension you cannot currently answer; that is your next piece of work, not a reason to soften the claim.

**Deliverable:** 3 to 4 page "Theory of Change and Indicator Set", including the canvas, the four written arrows, the classified assumption list, the indicator table, the baseline and counterfactual statement, the target, and the Five Dimensions self-assessment. Templates: VISUAL 1 as the canvas, VISUAL 2 as the self-assessment sheet, VISUAL 4 for the indicator table.

**Reviewer rubric:** one topic only, compactly scoped ✓ | all four arrows written in full in IF/THEN/BECAUSE/PROVIDED THAT form ✓ | assumptions extracted and classified, with an action for every fatal assumption ✓ | value web mapping done, and not everything in operations ✓ | indicator set includes outcome, leading and impact levels, each fully defined with a denominator, source, frequency and owner ✓ | six tests applied and failures recorded ✓ | baseline value, year and type stated, or a dated plan to obtain it ✓ | counterfactual constructed with named evidence and its strongest objection stated ✓ | target has all five properties, with achievability and sufficiency answered separately ✓ | Five Dimensions self-assessment completed, with unanswerable dimensions declared rather than finessed ✓

**Model answer note for the build team:** the Meridian version takes water in the Spanish catchments. It should show (a) a compact five-column canvas; (b) four written arrows, with the contract-incentive assumption classified as *fatal* and an action to add a water clause at the Murcia renewal; (c) outcome indicators of irrigation water per tonne by grower and share of abstraction from stressed sources, paired with leading indicators of hectares under drip irrigation and share of contracts containing a water clause; (d) an impact indicator of basin abstraction against renewable availability, sourced from the river basin authority and explicitly not attributable to Meridian alone; (e) a future baseline citing a published basin availability projection; (f) a counterfactual whose stated strongest objection is that two of the forty growers were already installing drip irrigation for their own commercial reasons; and (g) a Five Dimensions self-assessment in which "who" is answered weakly because Meridian has never spoken to the other abstractors in the basin, recorded as the next piece of work.

---

# PART 6: MODULE 5, MEASURING ENVIRONMENTAL IMPACT: CARBON AND FOOTPRINTS

**Module duration:** ~3 hours | **Prerequisites:** Modules 1 to 4 | **Platform tool:** Carbon calculator

> **Build note for Claude Code.** Sections 1 to 3 come closely from *Introduction to Impact Measurement* slides 9 to 18. **Sections 4 to 7 are written for this course.** The GHG Protocol, Scopes 1, 2 and 3 and the fifteen Scope 3 categories are entirely absent from the supplied material, which cites only ISO 14064. For a corporate audience this is the single largest technical gap in the source set: corporate carbon accounting runs on the GHG Protocol, and a sustainability manager who does not know the fifteen categories cannot hold a conversation with a consultant, a customer or an assurance provider. Do not compress it.

**Learning objectives.** After this module you can: (1) explain what a unit of measure does and why it enables comparison and aggregation; (2) explain what an ISO standard is and why it matters for comparability; (3) choose between the five footprint methodologies for a given question; (4) define Scopes 1, 2 and 3 and name the fifteen Scope 3 categories; (5) distinguish location-based from market-based Scope 2 accounting; (6) select emission factors using the data quality hierarchy and justify the choice; (7) assess and communicate data quality and uncertainty; (8) scope and run a first-pass organisational footprint in the platform tool, and state what would make it wrong.

## 6.1 Reading Content

### 1. Units of measure

A **unit of measure** for environmental impact quantifies the impact of a particular environmental factor. Using a single unit lets you compare and aggregate otherwise incomparable things, which is the whole point.

| Unit | What it measures |
|---|---|
| **Carbon dioxide equivalent (CO2e)** | Greenhouse gas emissions, standardised across gases |
| **Kilowatt-hour (kWh)** | Electricity consumption or production |
| **Cubic metres (m3)** | Volume of water consumed to produce goods or services |
| **Hectares (ha)** | Land required to support a particular activity |

**CO2e deserves a note, because the "equivalent" is doing real work.** Greenhouse gases differ enormously in how much warming they cause per tonne and in how long they persist. CO2e converts them all into the amount of carbon dioxide that would cause the same warming, using a global warming potential factor over a stated time horizon, conventionally 100 years. This is why you can add a methane leak to a diesel burn and get one number.

It is also why two caveats follow. The conversion depends on the time horizon chosen, and methane looks very different over 20 years than over 100. And the published factors are periodically revised, so a figure calculated on an older set is not directly comparable with a newer one. State which set you used.

**Key Idea: a single unit is an enormous convenience and a quiet loss of information.** Aggregating to CO2e lets you compare a refrigerant leak with a lorry journey, and it also conceals that one of them is a one-off event you can engineer away and the other is a structural feature of your distribution model. Aggregate for comparison, disaggregate for decisions.

### 2. What an ISO standard is, and why you should care

ISO is the International Organization for Standardization, a global body that develops and publishes standards to ensure consistency, quality and safety across industries. ISO standards are internationally recognised guidelines providing requirements, recommendations and best practice for a particular field.

The source material's analogy is a good one: **think of an ISO standard as a recipe.** It ensures everyone follows the same procedure and generates a comparable result.

Why this matters practically. Without a standard, two companies can both report "our product footprint is 2.1 kg CO2e" having made entirely different choices about boundaries, allocation and data, and the numbers cannot be compared. The standard constrains the choices, or at minimum requires you to declare them. When a customer asks which standard you followed, they are not being bureaucratic. They are asking whether your number can be compared to anyone else's.

**Caution.** Following a standard makes a number comparable. It does not make it accurate. A rigorously standard-compliant footprint built on spend-based estimates for 80% of its mass is both compliant and highly uncertain. Standards govern method, not data quality, and section 6 deals with the latter.

### 3. Five methodologies, and choosing between them

There are many methodologies for measuring and projecting environmental impact. Different methods have different strengths and limitations, and there is no perfect one. Most include a unit of measure and many are governed by standards and frameworks.

Five you need to know:

| Methodology | What it measures | Unit | Standard |
|---|---|---|---|
| **Organisation-level carbon footprinting** | Total greenhouse gas emissions produced by a business. Sets the basis for reduction targets and tracks decarbonisation progress | kg or tonnes CO2e | ISO 14064 |
| **Product-level carbon footprinting** | Greenhouse gas emissions associated with the production, use and disposal of a product or service. Identifies reduction opportunities in design and manufacturing | kg or tonnes CO2e | ISO 14067 |
| **Product environmental footprinting** | The broader environmental impact of an activity, which may include land use, water footprint or pollution. Wider scope than carbon-only methods | Depends on the aspect: ha, m3, CO2e | Depends. At EU level, Commission Recommendation (EU) 2021/2279 on the use of the Environmental Footprint methods |
| **Ecological footprinting** | The demand humans place on the Earth's ecosystems, showing whether activity sits within ecological limits. Operates at a much larger scale, so individual products do not have an ecological footprint | Global hectares (gha) or hectares | No specific ISO standard; guided by the Global Footprint Network |
| **Life Cycle Assessment** | Environmental impact of a product or service across its entire life cycle, quantifying a range of impacts | Depends on the aspect | ISO 14040 and ISO 14044 |

[VISUAL 1: Choosing a methodology]

**Choosing between them is a question about your question.** The selection logic:

- *"How much do we emit, and are we reducing it?"* → Organisation-level carbon footprint. This is the backbone metric for any company with a target.
- *"What is the footprint of this specific product, and where in its life can we improve it?"* → Product-level carbon footprint, or full LCA if you need more than carbon.
- *"Is our environmental impact wider than carbon, and where?"* → Product environmental footprint or multi-indicator LCA. Necessary for any company whose material topics include water, land or pollution, which from Module 3 is most of them.
- *"Is humanity living within planetary limits?"* → Ecological footprint. This is a macro-level question and a communications tool. It is not an operational metric and you cannot manage your business with it.
- *"How does our product compare with the alternative?"* → Comparative LCA. Module 6.

**Caution: the ecological footprint is frequently misused in corporate contexts.** Because the phrase "ecological footprint" sounds like a general-purpose term, companies sometimes claim one for a product or a site. Individual products do not have ecological footprints, the method does not operate at that scale, and a claim of this kind will be picked apart by anyone who knows the field.

### 4. The GHG Protocol and the three scopes

Here is the framework corporate carbon accounting actually runs on. ISO 14064 is a standard for greenhouse gas accounting; the **GHG Protocol Corporate Standard** is the methodology almost every company, customer, investor and reporting framework expects you to have used. Learn the scopes properly: they are the common language of the whole field.

The GHG Protocol divides an organisation's emissions into three scopes.

**Scope 1: direct emissions.** From sources the company owns or controls. Combustion in boilers and ovens, company-owned vehicles, process emissions, and fugitive emissions such as refrigerant leaks.
*Meridian:* gas for cooking and sterilisation at three sites; the owned Benelux chilled fleet; refrigerant losses from the cold stores, which for a chilled food manufacturer are often larger than people expect.

**Scope 2: indirect emissions from purchased energy.** Electricity, steam, heating and cooling bought and consumed by the company.
*Meridian:* purchased electricity for refrigeration, which for chilled food is the dominant site load.

**Scope 3: all other indirect emissions** across the value chain, upstream and downstream, in fifteen defined categories.
*Meridian:* overwhelmingly agricultural raw materials, plus packaging, contracted logistics, and the retail and domestic cold chain.

[VISUAL 2: The three scopes and fifteen categories]

**The fifteen Scope 3 categories.** Eight upstream, seven downstream. You do not need to memorise the numbers, but you do need to recognise them, because every consultant, customer questionnaire and software tool uses them.

| # | Category | Typical relevance |
|---|---|---|
| **Upstream** | | |
| 1 | Purchased goods and services | Usually the largest category for manufacturers and retailers |
| 2 | Capital goods | Significant for asset-heavy and fast-growing companies |
| 3 | Fuel- and energy-related activities not in Scope 1 or 2 | Upstream production and transmission losses of the energy you buy |
| 4 | Upstream transportation and distribution | Inbound freight, and outbound where you do not pay for it |
| 5 | Waste generated in operations | Usually small |
| 6 | Business travel | Usually small, disproportionately discussed |
| 7 | Employee commuting | Usually small, disproportionately surveyed |
| 8 | Upstream leased assets | Where leases fall outside your Scope 1 and 2 boundary |
| **Downstream** | | |
| 9 | Downstream transportation and distribution | Outbound freight you pay for, plus distribution beyond |
| 10 | Processing of sold products | For intermediate goods processed by someone else |
| 11 | Use of sold products | Dominant for energy-using and fuel products |
| 12 | End-of-life treatment of sold products | Packaging and product disposal |
| 13 | Downstream leased assets | Assets you own and lease to others |
| 14 | Franchises | Franchisor emissions from franchisee operations |
| 15 | Investments | Dominant for financial institutions |

**Key Idea: the pattern across almost all manufacturers.** Scope 1 and 2 are small, well-measured and under your control. Scope 3 is large, poorly measured and mostly outside your control, and within Scope 3 one or two categories dominate everything else. For Meridian, Category 1 is the overwhelming majority, because agricultural raw materials carry high emissions intensity. This is the Module 2 insight, that impact and control run in opposite directions, reappearing as an accounting fact.

**In practice: screen before you build.** The correct first move on Scope 3 is not to calculate all fifteen categories. It is a **screening exercise**: a rough, fast, spend-based or volume-based estimate of all fifteen, to find out which two or three matter. You then invest your data effort there and document the rest as screened and immaterial. A team that attempts fifteen categories at full rigour in year one will produce nothing usable in year one.

**Caution: reporting Scope 1 and 2 only, without saying so clearly, is the most common misleading carbon disclosure there is.** It is not a lie, it is standard practice for some purposes, and for a manufacturer it typically omits well over 80% of the total. If you report Scope 1 and 2 only, say what you have excluded and give an order-of-magnitude estimate of it.

### 5. Scope 2, and why there are two numbers

A technical point that confuses many practitioners and matters commercially.

Scope 2 can be calculated two ways, and the GHG Protocol expects both to be available:

- **Location-based.** Uses the average emissions intensity of the grid where consumption physically occurs. It tells you the physical reality of the electricity you drew.
- **Market-based.** Uses the emissions intensity of the electricity you contractually purchased, reflecting instruments such as renewable energy certificates, guarantees of origin and power purchase agreements.

Both are legitimate and they answer different questions. Location-based answers "what did the grid emit to serve us". Market-based answers "what did we pay for". A company buying guarantees of origin can have a market-based Scope 2 near zero while its location-based figure is unchanged.

**Caution.** Reporting only the market-based figure, in a market where certificates are cheap and plentiful, produces a near-zero number that reflects a procurement decision rather than a physical change. This is legal, common, and the single fastest way to lose credibility with a technically literate reader. Report both. Where a target is set on the market-based figure, say so, and track the location-based figure alongside it so you can see whether anything physical is happening.

[VISUAL 4: Two Scope 2 numbers]

### 6. Emission factors and the data quality hierarchy

An **emission factor** describes the amount of CO2e associated with one unit of a specific activity or product: mass of CO2e per reference flow, or more loosely per unit of activity. You multiply your activity data by the factor to get emissions.

> emissions = activity data × emission factor

Simple arithmetic. All the difficulty is in the two inputs, and particularly in the factor.

**The data quality hierarchy.** Factors are not equal. From best to worst:

| Tier | What it is | Example | Uncertainty |
|---|---|---|---|
| **1. Primary, supplier-specific** | Measured or calculated by the actual supplier for the actual product you bought | Your tomato paste supplier's own verified product carbon footprint | Lowest |
| **2. Secondary, activity-based** | Published factor for the specific material or process, matched by physical quantity | A database factor for "tomato paste, Spain, kg" | Moderate |
| **3. Secondary, average** | Published factor for a broader category | A factor for "processed vegetables, EU average, kg" | High |
| **4. Spend-based** | Emissions per unit of currency spent in an industry sector | Emissions per euro spent on "food manufacturing inputs" | Highest |

[VISUAL 3: The emission factor hierarchy]

**Spend-based factors are the beginning, not the end.** They are genuinely useful: fast, complete, and good enough to tell you which categories matter, which is exactly what a screening exercise needs. They are also close to useless for managing reductions, because a spend-based figure falls when you negotiate a discount and rises when prices increase, with no physical change whatsoever. A company whose Scope 3 is entirely spend-based cannot demonstrate a reduction. It can only demonstrate that it spent less.

**In practice: the sequence that works.** Screen everything spend-based. Identify the two or three dominant categories. Within those, move to activity-based physical factors. Within the largest contributors in those categories, pursue primary supplier data, starting with the suppliers where you have most leverage, which Module 2 told you is at contract renewal. Document your tier for every category so a reader can see which parts of your number are solid.

**The factor source matters and must be stated.** Published databases differ, sometimes substantially, for the same material. Whichever you use, name it, name the version and name the year, and do not mix sources within a category without saying so. A footprint whose factor sources are undocumented cannot be assured and cannot be recalculated.

### 7. Data quality, uncertainty and honesty

Your footprint is an estimate. Communicating that properly is a professional skill and it protects you.

**Assess quality explicitly.** For each significant category, record: the data source, the tier from the hierarchy above, the proportion of the category covered by primary data, and your confidence. A simple high, medium, low rating per category, with a one-line reason, is far better than nothing and takes an afternoon.

**Report a range where the uncertainty is material.** "Approximately 118,000 tCO2e, with Scope 3 Category 1 estimated within a range of plus or minus 30%" is more useful and more defensible than a single confident figure. Readers who matter will trust you more, not less.

**Expect to restate, and say so in advance.** As data quality improves, your number will move, sometimes a lot, and usually upward as previously missing items are captured. If you have not warned your audience that early figures will be restated, every improvement in your data looks like a deterioration in your performance. Warn them now, in the first disclosure, in writing.

**Which decision does this serve?** An organisational footprint serves three decisions and you should know which one is driving yours: where to invest abatement capital, whether your target is on track, and what to tell a customer or regulator. The first needs disaggregation and physical factors. The second needs consistency over time more than precision in any year. The third needs the boundary and method the audience specified. Build for the dominant one.

### 8. Note on the GHG Protocol and ISO convergence

One thing in motion that affects the vocabulary of this module. The GHG Protocol and ISO have been working to converge their greenhouse gas accounting standards into a single co-branded standard, bringing together the Corporate Standard, the Scope 2 and Scope 3 guidance and ISO 14064-1. Consultation and publication were expected over the following years at the time of writing, and existing standards remain in force until stated otherwise. A separate Land Sector and Removals Standard also applies from 2027, which is directly relevant to food and agriculture businesses.

**For the build team: this is the fastest-moving content in the module and must be re-verified before each cohort.** The detail above comes substantially from secondary commentary. Check ghgprotocol.org and iso.org directly. For learners, the practical message is stable: the scopes are not going away, the fifteen categories are not going away, and convergence reduces rather than increases the number of frameworks you must satisfy.

### 9. Using the carbon calculator

The platform tool does the arithmetic. It does not do the judgement, and the judgement is where the number is won or lost.

**What the tool handles.** Activity data entry by site and category, factor selection from its embedded database, scope classification, unit conversion, aggregation, and year-on-year comparison.

**What you must bring to it.** Your organisational boundary and the reason for it, from Module 2. Your value chain boundary and the basis for the cut. Your materiality screen, from Module 3, so that you know which categories deserve effort. Your choice of factor tier per category, and your reason.

**The four sanity checks to run on any output, before you circulate it.**

1. **Does the shape look right?** For a chilled food manufacturer, Scope 3 Category 1 should dominate and Scope 2 should be substantial because of refrigeration. If business travel appears in your top three, something is wrong, most likely a missing category rather than a travel problem.
2. **Does the intensity look right?** Divide by a physical unit, tonnes of product or square metres or employees, and compare with any published sector figure you can find. An order-of-magnitude discrepancy is a data error until proven otherwise.
3. **What is the largest single line, and do you believe it?** Open the biggest contributor and check its activity data and factor by hand. Large errors hide in large lines.
4. **What is missing?** List the categories you excluded and estimate them roughly. If the excluded set could plausibly exceed the included set, you do not yet have a footprint, you have a partial inventory, and you should say so.

[VISUAL 5: Four sanity checks]

**Caution.** Automated calculators produce confident, well-formatted numbers from bad inputs, and the formatting is persuasive. You will be asked to defend these figures in a meeting where you are the only person who understands how they were produced. Run the four checks.

## 6.2 Concept Visuals: Module 5 (Family B prompts)

**VISUAL 1, Choosing a methodology.** Prompt (append to STYLE PREFIX B): "A decision table with two columns and five rows. The left column is headed 'YOUR QUESTION' and the right column 'THE METHOD'. Row 1: 'How much do we emit, and are we reducing it?' / 'Organisation-level carbon footprint (ISO 14064)'. Row 2: 'What is this product's footprint, and where can we improve it?' / 'Product carbon footprint (ISO 14067)'. Row 3: 'Is our impact wider than carbon, and where?' / 'Product environmental footprint (EU Recommendation 2021/2279) or multi-indicator LCA'. Row 4: 'Is humanity within planetary limits?' / 'Ecological footprint (global hectares)'. Row 5: 'How does our product compare with the alternative?' / 'Comparative LCA (ISO 14040, 14044)'. A clay-coloured note beside row 4 reads 'Macro scale only. Products do not have ecological footprints.'"

**VISUAL 2, The three scopes and fifteen categories.** Prompt: "A horizontal diagram in three vertical bands. The central band is narrow, deep slate blue, and labelled 'SCOPE 1: direct' above and 'SCOPE 2: purchased energy' below, with small icons of a flame, a vehicle and a power line. The left band is wide, teal, headed 'SCOPE 3 UPSTREAM' and contains eight small numbered labels stacked vertically: '1 Purchased goods and services', '2 Capital goods', '3 Fuel and energy related', '4 Upstream transport', '5 Waste', '6 Business travel', '7 Commuting', '8 Upstream leased assets'. The right band is wide, leaf green, headed 'SCOPE 3 DOWNSTREAM' and contains seven small numbered labels: '9 Downstream transport', '10 Processing of sold products', '11 Use of sold products', '12 End of life', '13 Downstream leased assets', '14 Franchises', '15 Investments'. The width of each band is drawn roughly proportional to typical manufacturer emissions, so the central band is visibly narrow. Caption at the bottom: 'Screen all fifteen. Invest effort in the two that matter.'"

**VISUAL 3, The emission factor hierarchy.** Prompt: "A four-step descending staircase diagram. The top and widest step is labelled 'PRIMARY, SUPPLIER-SPECIFIC' with sub-label 'the actual supplier, the actual product'. The second step is labelled 'SECONDARY, ACTIVITY-BASED' with sub-label 'published factor for the specific material, by physical quantity'. The third step is labelled 'SECONDARY, AVERAGE' with sub-label 'published factor for a broader category'. The bottom step is labelled 'SPEND-BASED' with sub-label 'emissions per unit of currency by sector'. A vertical arrow beside the staircase points downward, labelled 'INCREASING UNCERTAINTY'. A clay-coloured note beside the bottom step reads 'Falls when you negotiate a discount. Cannot demonstrate a reduction.' Caption at the bottom: 'Screen at the bottom. Manage at the top.'"

**VISUAL 4, Two Scope 2 numbers.** Prompt: "A side-by-side comparison of two vertical bars of very different heights, both labelled beneath as 'THE SAME ELECTRICITY'. The left bar is tall and teal, labelled above 'LOCATION-BASED' with sub-label 'what the grid emitted to serve us'. The right bar is very short and green, labelled above 'MARKET-BASED' with sub-label 'what we contractually purchased'. Between them a double-headed arrow labelled 'A PROCUREMENT DECISION, NOT A PHYSICAL CHANGE'. Caption at the bottom: 'Report both. Target on one, track the other.'"

**VISUAL 5, Four sanity checks.** Prompt: "A checklist card titled 'BEFORE YOU CIRCULATE THE NUMBER' with four numbered lines, each with an empty checkbox: '1. Does the shape look right? Which categories dominate?', '2. Does the intensity look right against a sector benchmark?', '3. Open the largest single line. Do you believe it?', '4. What is missing, and could it exceed what is included?'. Beneath the four lines, a clay-coloured bar reads 'Automated tools produce confident numbers from bad inputs. The formatting is persuasive.'"

## 6.3 Video Script & Slide Deck (Video 5: "Counting Carbon", target 8:04)

> Production note: narration below is final copy, roughly 1,252 words.

**[Slide 1, 0:00-0:28]**
"Module 5, and from here we are producing numbers. This is organisational carbon: how much your company emits, how it is structured, and where the figures come from. The most technical module in the course and the most immediately useful, because the three scopes are the common language of this field. If you cannot talk fluently about Scope 3 categories, you cannot hold a conversation with a consultant, a customer or an assurance provider."

**[Slide 2, 0:28-1:13]**
"Units first. A unit of measure lets you compare and aggregate things otherwise incomparable: CO2 equivalent for greenhouse gases, kilowatt-hours for energy, cubic metres for water, hectares for land. And equivalent is doing real work. Gases differ enormously in warming per tonne and in how long they persist, so CO2e converts them all into the carbon dioxide causing the same warming over a stated horizon, conventionally a hundred years. That is why you can add a refrigerant leak to a diesel burn. Two caveats: the answer depends on the horizon, and methane looks very different over twenty years than a hundred; and the factors get revised, so different vintages are not comparable. State which set you used."

**[Slide 3, 1:13-1:54]**
"On standards: an ISO standard is essentially a recipe, ensuring everyone follows the same procedure and gets a comparable result. Without one, two companies can both report a product footprint of two point one kilos having made completely different choices about boundaries, allocation and data. So when a customer asks which standard you followed, they are asking whether your number is comparable to anybody else's. But the caution matters: following a standard makes a number comparable, not accurate. A rigorously compliant footprint built on spend-based estimates for eighty percent of its mass is both compliant and highly uncertain. Standards govern method, not data quality."

**[Slide 4, 1:54-2:49]**
"Five methodologies, and choosing is really a question about your question. How much do we emit and are we reducing it? Organisation-level carbon footprint, the backbone metric for any company with a target. What is this product's footprint and where can we improve it? Product carbon footprint, or full LCA if you need more than carbon. Is our impact wider than carbon? Product environmental footprint or multi-indicator LCA, which you need if your material topics include water, land or pollution, and from Module 3 most of yours probably do. Is humanity within planetary limits? Ecological footprint, in global hectares, a macro question and a communications tool you cannot manage a business with. One warning: individual products do not have ecological footprints. The method does not operate at that scale, and the claim will be taken apart by anyone who knows the field."

**[Slide 5, 2:49-3:45]**
"Now the framework corporate carbon accounting actually runs on: the GHG Protocol and its three scopes. Scope 1, direct emissions from sources you own or control: boilers and ovens, your own vehicles, process emissions, and fugitive emissions like refrigerant leaks, which for a chilled food business are often bigger than people expect. Scope 2, indirect emissions from energy you buy and consume, which for Meridian is dominated by refrigeration. And Scope 3, everything else across your value chain in fifteen categories. Eight upstream: purchased goods and services, capital goods, fuel and energy related activities, upstream transport, waste, business travel, commuting, upstream leased assets. Seven downstream: downstream transport, processing of sold products, use of sold products, end of life, downstream leased assets, franchises, investments. You do not need to memorise the numbers. You do need to recognise them, because every consultant, questionnaire and software tool uses them."

**[Slide 6, 3:45-4:39]**
"And here is the pattern across almost every manufacturer. Scope 1 and 2 are small, well-measured and under your control. Scope 3 is large, badly measured and mostly outside it. And within Scope 3, one or two categories dominate everything else. For Meridian, purchased goods and services is the overwhelming majority, because agricultural raw materials carry high emissions intensity. That is the Module 2 insight, impact and control running in opposite directions, showing up as an accounting fact. Which gives you the right first move, and it is not to calculate all fifteen categories. Screen: a fast, rough, spend-based estimate of all fifteen to find which two or three matter. Then put your data effort there and document the rest as screened and immaterial. Teams attempting fifteen categories at full rigour in year one produce nothing usable in year one."

**[Slide 7, 4:39-5:34]**
"One technical point that confuses practitioners and matters commercially: Scope 2 has two numbers. Location-based uses the average intensity of the grid where you physically consumed the electricity, which is what the grid emitted to serve you. Market-based uses the intensity of what you contractually purchased, reflecting certificates and power purchase agreements, which is what you paid for. Both legitimate, answering different questions. A company buying guarantees of origin can show a market-based Scope 2 near zero while its location-based figure has not moved at all. Reporting only the market-based number, where certificates are cheap, gives you a near-zero figure reflecting a procurement decision rather than a physical change. Legal, common, and the fastest way to lose credibility with a technically literate reader. Report both, and if your target is on the market-based figure, say so and track the other alongside."

**[Slide 8, 5:34-6:40]**
"Where do the numbers come from? Emissions equal activity data times an emission factor. Simple arithmetic; all the difficulty is in the inputs. Four tiers of factor. Best: primary, supplier-specific, measured by the actual supplier for the actual product. Then secondary activity-based, a published factor for the specific material by physical quantity. Then secondary average, for a broader category. Worst: spend-based, emissions per euro spent in a sector. Spend-based factors are genuinely useful: fast, complete, and perfectly good for telling you which categories matter, which is what screening needs. They are also nearly useless for managing reductions, because a spend-based figure falls when you negotiate a discount and rises when prices go up, with no physical change. A company whose Scope 3 is entirely spend-based cannot demonstrate a reduction. It can only demonstrate that it spent less. So screen at the bottom of the hierarchy and manage at the top. And name your factor source, version and year every time, because a footprint with undocumented factors cannot be assured or recalculated."

**[Slide 9, 6:40-8:04]**
"Your footprint is an estimate, and communicating that protects you. For each significant category record the data source, the tier, how much is primary, and your confidence. High, medium, low with a one-line reason takes an afternoon and beats nothing. Report a range where uncertainty is material: approximately a hundred and eighteen thousand tonnes, with category one plus or minus thirty percent, is more defensible than a single confident figure, and readers who matter will trust you more for it. And expect to restate: as data improves the number moves, usually upward as you capture what you were missing. If you have not warned your audience in advance, every improvement in your data looks like a deterioration in your performance. Warn them in the first disclosure, in writing. Then, before you circulate anything from the calculator, four checks. Does the shape look right, meaning do the right categories dominate? Does the intensity look right against a sector benchmark? Open the largest single line by hand and ask whether you believe it. And what is missing, and could it exceed what is included? Automated tools produce confident, beautifully formatted numbers from bad inputs, and you will be the only person in the room who knows how they were made. Next: the same discipline, applied to a single product."

### Slide Deck Specification: Module 5 (Family A prompts, no text in image)

| # | Slide title | On-slide text (max ~25 words) | Image prompt (append to STYLE PREFIX A) |
|---|-------------|-------------------------------|------------------------------------------|
| 1 | Module 5: Carbon and Footprints | Course: Impact Measurement. Module 5 of 8. The common language of the field. | "An analyst at a dual-monitor desk with a factory visible through a window, a site energy schematic on one screen and a spreadsheet on the other." |
| 2 | One Unit, Many Gases | CO2e converts every gas into the carbon dioxide causing the same warming. | "Several differently shaped glass vessels of varying size being poured into one single larger measuring vessel on a laboratory bench." |
| 3 | A Standard Is a Recipe | It makes numbers comparable. It does not make them accurate. | "An open recipe book on a stainless steel counter beside precisely measured ingredients in identical containers, industrial kitchen setting." |
| 4 | Five Methods, One Question Each | Match the method to the question you are actually asking. | "Five different measuring tools hung in a row on a workshop wall, each clearly for a different purpose, one being lifted down." |
| 5 | Three Scopes | Scope 1 direct. Scope 2 purchased energy. Scope 3 everything else, in fifteen categories. | "A cutaway view of a food manufacturing site with its supply chain sketched faintly to the left and its distribution and retail to the right, the site itself small in the middle." |
| 6 | Screen All Fifteen. Build Two. | Scope 3 is large, badly measured and mostly outside your control. | "Fifteen small boxes arranged in a grid, two of them opened and their contents being examined closely, the rest left sealed and labelled." |
| 7 | Scope 2 Has Two Numbers | Location-based: what the grid emitted. Market-based: what you bought. | "An electricity meter on a factory wall beside a framed renewable energy certificate, both in the same frame, deliberately deadpan." |
| 8 | Screen at the Bottom, Manage at the Top | A spend-based figure falls when you negotiate a discount. | "A descending four-step staircase built of stacked documents, the top step crisp and the bottom step faded and loosely stacked." |
| 9 | Four Checks Before You Circulate | Shape. Intensity. Largest line. What is missing. | "A printed report on a desk with four handwritten ticks in the margin and one circled question, a calculator and a coffee cup nearby." |

## 6.4 Quiz: Module 5 (answer key included)

**Q1. A chilled food manufacturer reports its Scope 1 and Scope 2 emissions and describes this as its carbon footprint. What is the principal problem?**
A. Scope 1 and 2 cannot be verified without Scope 3
B. For a manufacturer, Scope 3 typically accounts for well over 80% of the total, so the disclosure omits most of the footprint without saying so ✔
C. Scope 2 should not be reported separately from Scope 1
D. Carbon footprints must always cover all fifteen Scope 3 categories
*Feedback: Reporting Scope 1 and 2 only is standard practice for some purposes and is not a lie, but for a manufacturer it typically omits the overwhelming majority of emissions, concentrated in Scope 3 Category 1, purchased goods and services. The requirement is transparency: state what has been excluded and give an order-of-magnitude estimate. Option D is wrong because full fifteen-category calculation is not required; screening with documented exclusions is accepted practice.*

**Q2. Which emission factor tier is appropriate for a Scope 3 screening exercise, and why?**
A. Primary supplier-specific, because screening requires the highest accuracy
B. Spend-based, because it is fast and complete and sufficient to identify which categories dominate ✔
C. Secondary average, because it balances cost and accuracy for all purposes
D. No factors are needed for screening
*Feedback: Spend-based factors are the right tool for screening: fast, complete across all categories, and good enough to rank them. They are close to useless for managing reductions, because a spend-based figure falls when you negotiate a discount and rises with prices, with no physical change. The sequence is to screen at the bottom of the hierarchy and then move to activity-based and primary data within the categories that turn out to matter.*

**Q3. A company's market-based Scope 2 is near zero while its location-based Scope 2 is unchanged year on year. What has most likely happened?**
A. A calculation error, since the two figures should converge
B. The company has reduced its electricity consumption significantly
C. The company has purchased energy attribute certificates, which changes the contractual position without changing the physical electricity drawn ✔
D. The grid has decarbonised
*Feedback: Location-based accounting reflects the average emissions intensity of the grid serving the site; market-based reflects what was contractually purchased. Both are legitimate and answer different questions. Reporting only the market-based figure yields a near-zero number reflecting a procurement decision rather than a physical change. Report both, and if the target is set on the market-based figure, track the location-based figure alongside it.*

**Q4. Which claim about ecological footprinting is correct?**
A. It is the most rigorous method for product-level environmental assessment
B. It is governed by ISO 14067
C. It operates at a macro scale, measures demand on the Earth's ecosystems in global hectares, and individual products do not have one ✔
D. It is the standard method for organisational carbon accounting
*Feedback: Ecological footprinting evaluates the demand humans place on the Earth's ecosystems, expressed in global hectares, and is guided by the Global Footprint Network rather than a specific ISO standard. It operates at a much larger scale than products or sites. Because the phrase sounds general-purpose, companies sometimes claim a product ecological footprint, which is a misuse the field recognises immediately.*

**Q5. The carbon calculator returns a footprint in which business travel appears as the third largest contributor for a food manufacturer. What is the most likely explanation?**
A. The company travels unusually heavily and should prioritise travel reduction
B. A significant category is missing or understated, most plausibly purchased goods and services ✔
C. Business travel factors are inherently overstated
D. The calculation is correct and the shape expectation is wrong
*Feedback: This is sanity check one: does the shape look right? For a food manufacturer, purchased goods and services should dominate and purchased energy should be substantial because of refrigeration. Business travel appearing in the top three indicates a missing or understated category rather than a travel problem. Automated tools produce confident, well-formatted output from incomplete inputs, which is why the shape, intensity, largest-line and what-is-missing checks are run before any number is circulated.*

## 6.5 Exercise 5: Your Organisational Footprint Scoping Note (Impact Measurement Workbook, artefact #5)

**Goal:** Scope a defensible organisational footprint, produce a first-pass Scope 1 and 2 calculation and a Scope 3 screen in the platform tool, and state honestly what is weak. Time: 3 to 4 hours including tool work. Model answer provided for Meridian Foods.

**Instructions:**

1. **State your boundaries.** Carry forward the organisational boundary and value chain boundary from Module 2, restated here in the specific language of the footprint. Name the entities and sites included and excluded.
2. **Choose your methodology and say why.** From the five, state which you are using for this exercise and which question it answers. For almost all learners this will be organisation-level carbon footprinting; if you choose otherwise, justify it.
3. **Build the Scope 1 and 2 inventory in the tool.** Enter activity data by site and source. Include fugitive emissions if you have any refrigeration, air conditioning or process gases; these are commonly forgotten and for some businesses are significant.
4. **Calculate Scope 2 both ways.** Produce the location-based and market-based figures. If you hold no energy attribute certificates, the two will be identical and you should note that explicitly rather than omitting the market-based figure.
5. **Screen all fifteen Scope 3 categories.** For each: mark relevant or not relevant, and for every relevant category produce a rough estimate using whatever data you have, including spend. For any category marked not relevant, write one line of justification. A screen with unexplained blanks is not a screen.
6. **Rank and select.** Order the categories by estimated magnitude. Identify the two or three that dominate, and state what proportion of your estimated total they represent. These are your data investment priorities for the next cycle.
7. **Record your data quality.** For every scope and significant category: data source, factor tier, factor source with version and year, proportion covered by primary data, and a high, medium or low confidence rating with a one-line reason.
8. **Run the four sanity checks** on the tool output, in writing. Shape, intensity against a sector benchmark you have found and cited, the largest single line checked by hand, and what is missing with a rough estimate of its size.
9. **State what would make this wrong.** This step is mandatory. Write the three most likely ways your footprint is materially incorrect, in order of likelihood. Then write what you would do to test each. A learner who cannot do this does not yet understand their own number.
10. **Draft the restatement warning.** One short paragraph, written as it would appear in a disclosure, warning readers that figures will be restated as data quality improves and explaining why that is a sign of progress rather than deterioration.

**Deliverable:** 3-page "Organisational Footprint Scoping Note" plus the tool output, in the Impact Measurement Workbook. Templates: VISUAL 2 as the screening sheet, VISUAL 3 for factor tier recording, VISUAL 5 as the sanity check list.

**Reviewer rubric:** both boundaries restated in footprint-specific terms, with entities named ✓ | methodology chosen with a stated reason ✓ | Scope 1 includes fugitive emissions or explains their absence ✓ | Scope 2 reported both location-based and market-based, with identical figures explained if applicable ✓ | all fifteen Scope 3 categories screened, with justification for every "not relevant" ✓ | dominant categories identified with an estimated share of total ✓ | data quality recorded per category including factor source, version and year ✓ | all four sanity checks completed in writing, with a cited sector benchmark ✓ | three specific failure modes identified with tests ✓ | restatement warning drafted in disclosure-ready language ✓

**Model answer note for the build team:** the Meridian version should show (a) Scope 1 of roughly 9,400 tCO2e including a surprisingly large refrigerant line; (b) location-based Scope 2 of roughly 14,100 tCO2e against market-based of roughly 3,200 tCO2e following guarantee-of-origin purchases at the Dutch site only, with that asymmetry noted; (c) a fifteen-category screen in which Category 1 is estimated at roughly 78% of total, Category 4 at 4%, Category 12 at 2.5%, and employee commuting at under 0.3%, giving a Scope 3 share of roughly 80% and a total of roughly 118,000 tCO2e against Scope 1 and 2 of 23,500 tCO2e on a location basis, which closes the loop on the Module 1 decision to stop the commuting survey; (d) Category 1 almost entirely spend-based, flagged as the dominant uncertainty; (e) the largest single line being tomato paste from spot-market traders whose tier 2 is unknown, which closes the loop on the Module 2 and 3 threads; and (f) three failure modes led by "our spend-based Category 1 factor may understate dairy by a factor of two".

---

# PART 7: MODULE 6, LIFE CYCLE ASSESSMENT AND AVOIDED IMPACT

**Module duration:** ~3 hours | **Prerequisites:** Modules 1 to 5 | **Platform tool:** LCA calculator

> **Build note for Claude Code.** This module draws closely on the supplied *Life Cycle Assessment* deck, which is the best methodology material in the source set. Two translations are required. First, the seven-step flow in section 6 was written for a startup submitting a pre-assessment through an accelerator application; here it is a corporate product assessment run in this platform's own tool, so remove all submission mechanics and application URLs. Second, the source treats avoided emissions loosely; **section 8 is rewritten against current guidance** because this is the single highest legal and reputational risk topic in the course.

**Learning objectives.** After this module you can: (1) describe the four ISO phases of an LCA and what each produces; (2) name the five life-cycle stages and choose between cradle-to-gate, cradle-to-grave and cradle-to-cradle models; (3) define a functional unit correctly and explain why it is the hardest and most consequential step; (4) select a business-as-usual reference and explain why that choice is the contribution dimension from Module 4; (5) distinguish emission factors from reference flows and apply both; (6) run the seven-step flow in the platform tool and project impact forward; (7) present avoided impact in line with current guidance and state what you may not claim; (8) describe the three principal limitations of LCA.

## 7.1 Reading Content

### 1. What an LCA is for

Module 5 gave you the organisation. This module gives you the product.

> A **Life Cycle Assessment (LCA)** is a comprehensive methodology that accounts for the environmental impact of a product or service across its entire life cycle. It can quantify a range of impacts, including greenhouse gas emissions, energy consumption and water use.

The unit of measure depends on the aspect being assessed: hectares for land use, cubic metres for water, CO2e for greenhouse gases. The governing standards are **ISO 14040** and **ISO 14044**, which set out the framework and the principles. The source material makes a point worth repeating: LCA is not a method you reinvent. It has a standard, and you follow it.

**Why a corporate practitioner needs this.** Three reasons, in ascending order of urgency. It tells you where in a product's life the impact actually sits, which is where design and sourcing effort should go. It answers customer and tender questions that organisational footprints cannot. And it is the only rigorous basis for a comparative claim, which is to say for any statement that your product is better than something else. Meridian's retail customer asking for product-level carbon data within twelve months is asking for this module.

### 2. The four phases

An LCA has four phases, and all four are mandatory. They are iterative in practice: findings in phase 2 routinely send you back to phase 1.

| Phase | What happens | What it produces |
|---|---|---|
| **1. Goal and scope definition** | Decide why you are doing this, what system you are assessing, where the boundary sits, and define the functional unit | A scope statement, a boundary, and the functional unit |
| **2. Inventory analysis** | Compile every input and output across the system: each material, each transport leg, each transformation step, each waste stream | A life cycle inventory: a quantified list of flows |
| **3. Impact assessment** | Apply characterisation factors to the inventory to convert flows into impact categories, and sum | Impact results by category |
| **4. Interpretation** | Analyse the results, test their sensitivity, identify limitations, draw conclusions | Conclusions, limitations and recommendations |

[VISUAL 1: The four ISO phases]

**In practice: phase 1 determines everything and gets the least time.** Teams rush the scope and functional unit in an afternoon, then spend three months on inventory, then discover in phase 4 that the functional unit was wrong and the results cannot answer the question that was asked. Spend disproportionate effort on phase 1. It is cheap to change there and expensive to change anywhere else.

### 3. The five stages of the product life cycle

The life cycle spans five stages, sometimes described as "cradle to grave":

| Stage | What it covers |
|---|---|
| **1. Raw material extraction** | Obtaining the raw materials: mining, logging, farming, and other processes that extract the materials required for manufacture |
| **2. Manufacturing and processing** | Processing and transforming the extracted materials into the final product: manufacturing, shaping, assembling, packaging |
| **3. Transportation** | Moving the product from the manufacturing facility to distribution centres, retailers and end users, by road, rail, air or sea |
| **4. Usage** | The period in which the consumer uses the product for its intended purpose, including the energy consumption and other impacts of use |
| **5. End of life** | Disposal, including waste handling through recycling, landfill, incineration or other means |

[VISUAL 2: The life cycle and three models]

**Note that transportation appears at several stages, not only stage 3.** Materials move from extraction to processing, between processing steps, and from the gate onward. A common beginner error is to count only the final outbound leg.

**For Meridian specifically, the stage weighting is instructive and counter-intuitive to newcomers.** Stage 1, agriculture, dominates. Stage 4, usage, is larger than people expect for chilled products, because the cold chain continues in the retailer's cabinet and the customer's refrigerator, and in a ready meal it includes the energy to heat it. Stage 2, Meridian's own factory, where all the company's attention and data naturally sit, is a modest share. This is the Module 2 pattern once more.

### 4. Three models: how much of the life cycle to include

Depending on the data available and your purpose, you may legitimately leave out stages:

- **Cradle-to-gate.** Stages 1 and 2 only: material extraction and manufacturing, up to the factory gate. The most common corporate choice, because it covers what you can measure reliably and it is what many customers request.
- **Cradle-to-grave.** All five stages, from extraction to end of life. The complete picture, and necessary wherever usage or disposal is significant.
- **Cradle-to-cradle.** All five stages, with the end-of-life stage replaced by a recycling process that closes the loop and makes the materials available for another product.

**Caution: the model you choose can decide the answer.** For a product whose impact is concentrated in use, a cradle-to-gate assessment will show a product that looks excellent and performs badly. For a product whose impact is concentrated in materials, cradle-to-gate captures nearly everything. Neither model is dishonest; choosing the one that flatters you, without declaring it, is. State the model in the same sentence as the number, every time.

### 5. The functional unit, and why it is everything

This is the hardest step in LCA and the one that most often invalidates a result.

> A **functional unit** defines the impact results for a certain level of service provided by the product. It is not the product. It is the job the product does, quantified.

The distinction matters because it is what makes comparison possible. To build a functional unit, the source material gives four components, and a fifth consideration:

1. **The definition and type of what you are assessing.** Product, service, or both?
2. **The function** it performs.
3. **A quantity** describing the function.
4. **A unit**, implicit or explicit, that can be connected to emission factors.
5. **And think about the business-as-usual comparison now**, because the structure of the sentence must work for both your product and the reference.

[VISUAL 3: Building a functional unit]

**Worked examples, carried from the source:**

- The innovation is an efficient smartphone battery. The function is to power the smartphone. The quantity is 100 hours. **Functional unit: a battery that powers the smartphone for 100 hours.**
- The innovation is a shelf made of recycled polypropylene. The function is to store books. The quantity is five books. **Functional unit: a shelf made of recycled polypropylene that stores five books.**
- For insulation: **one square metre of insulation guaranteeing a thermal resistance of 1.5 m²K/W for 50 years.** (The source deck writes this unit as m²/WK, which is a transcription slip; the corrected form is used here.) Note how much work this one does: it fixes the performance level and the lifetime, without which two insulation products cannot be compared at all.

**And a Meridian example, because food functional units have a particular trap:**

- Weak: one kilogram of lasagne.
- Better: one 400 gram single-serve chilled lasagne, as sold, delivered to the consumer and heated for consumption.

Why the second is better: it fixes the portion, the format, the point of delivery and the preparation, all of which materially affect the result and all of which differ between competing products. "One kilogram" invites comparison between a 400 gram chilled ready meal and a one kilogram frozen family pack, which have different packaging per gram, different cold chains, different waste rates and different cooking energy. That comparison is meaningless, and it will be made if you leave the door open.

**Key Idea.** Most invalid LCA comparisons you will encounter are not fraud. They are two legitimate assessments with incompatible functional units, placed side by side by someone who did not notice. Your protection is to read the functional unit before the result, and to write yours so precisely that nobody can misuse it.

### 6. The seven-step practical flow

The four ISO phases are the standard. In a simplified corporate assessment, run through a tool, they unpack into seven practical steps, with the comparison folded directly into the process flow. This is the flow the platform tool implements.

| Step | What you do | ISO phase (mapping supplied by this course; the source leaves it blank) |
|---|---|---|
| **1. Name and type** | Describe the product or intervention being assessed, and whether it is a product, a service or both | 1 |
| **2. Category: where the impact sits** | Identify which life-cycle stage your product most affects. You may test several if uncertain | 1 |
| **3. Define the functional unit** | Write the sentence, per section 5 | 1 |
| **4. Comparative analysis: set the reference** | Describe the product or service your product replaces, and establish the business-as-usual reference against which savings are calculated | 1 and 2 |
| **5. Identify emission factors and reference flows** | Quantify emissions for the relevant stage using emission factors, and establish the reference flow for both your product and the reference | 2 and 3 |
| **6. Growth factors** | Quantify how the impact evolves over time, consistent with your business plan | 3 |
| **7. Impact projection** | Produce the synthesis: impact per unit, and at year 1, year 5 and year 10 | 3 and 4 |

**On step 2.** Focusing on the stage where your product has its greatest effect is a legitimate simplification and it is what makes a simplified assessment possible at all. In most cases this produces something close to a cradle-to-gate analysis. Declare the simplification.

**On step 4, and this is the most important paragraph in the module.** The business-as-usual reference should be:

- The product or service most similar to yours in function.
- Something currently available on the market.
- Something covering a comparable functional unit.

And one rule the source states explicitly and which you must internalise: **the reference does not have to be the equivalent product with the worst carbon impact.** Choosing the worst available comparator inflates your saving and is the commonest form of quiet dishonesty in comparative assessment. The defensible choice is the market average, or the product your customer would genuinely buy instead. If you can only make your case against the worst performer on the market, you do not have much of a case.

**Key Idea: step 4 is the contribution dimension from Module 4.** The business-as-usual reference *is* your counterfactual. Everything Module 4 said about counterfactuals applies here: build it from external, citable sources, state it explicitly so a reader can disagree with your reference rather than your arithmetic, and name the strongest objection to it. The Five Dimensions are not a separate exercise from your LCA. They are the quality check on it.

**On step 5, two concepts that get conflated.**

- An **emission factor** describes the CO2e associated with one unit of a specific activity or material: mass of CO2e per unit. For example, cotton fibre at approximately 1 kg CO2e per kg.
- A **reference flow** describes the number of units of a product or activity required to fulfil the functional unit.

Both your product and the reference need a reference flow, and they can differ. If a material is identical in both, you can focus on the avoided material only. Not every factor you want will exist; find the most representative available and declare the substitution.

**On step 6.** Growth factors must be consistent with your business plan. An impact projection built on volume assumptions that contradict the commercial forecast will be dismantled by the first person from finance who reads it.

### 7. The comparative LCA

A **comparative LCA** compares the environmental impacts of your product or service with another similar or comparable one. For an improved product this usually means comparing against the status quo, the market leader, or the industry average. It is what allows you to differentiate your product credibly.

The cardinal rule: **compare apples with apples.** Products must have similar functionality. The source gives the clearest possible illustration: you cannot compare a lighter with a single match, because a match is designed for single use. A better comparison is a lighter against a box of matches.

[VISUAL 4: Comparative LCA and reference flows]

**In practice, four tests before you publish a comparison.** Are the functional units identical, word for word? Are the system boundaries identical? Are the data vintages and factor sources comparable? And is the reference a product your customer would actually choose instead? A comparison failing any of these is not a comparison.

### 8. Avoided impact, and what you may not claim

This section carries the highest legal and reputational risk in the course, so it is prescriptive.

**Avoided emissions** are the difference between the emissions of your product and those of the business-as-usual reference it displaces. They are a genuine and important category: a company selling a lower-impact alternative creates real climate value that its own inventory does not capture.

They are also the most abused metric in corporate sustainability. Current guidance, principally from the World Business Council for Sustainable Development (WBCSD), sets out the rules clearly, and you should treat them as hard constraints:

1. **Do not call it "Scope 4".** The term is rejected in the guidance because it implies avoided emissions sit at the same level as your inventory emissions, and invites the idea that one can compensate for the other. It cannot.
2. **Report it separately, outside the scopes.** Avoided emissions are a distinct metric reported alongside and outside your Scope 1, 2 and 3 inventory. Never netted against it.
3. **They cannot support a carbon-neutral or net-zero claim.** No quantity of avoided emissions makes an inventory smaller. This is the rule most often broken and the one most likely to attract regulatory attention.
4. **They are not offsets and not carbon credits.** Different mechanisms, different rules, not interchangeable.
5. **Apply conservativeness.** Where data is weak or a judgement could go either way, choose the assumption producing the *lower* avoided-emissions figure. This is a formal principle, not a courtesy, and it is the discipline that makes the metric credible.

[VISUAL 5: Reporting avoided impact]

**Caution: the asymmetry here is deliberate and you should explain it to colleagues who find it unfair.** Your inventory counts emissions you cause. Avoided emissions count emissions somebody else did not cause because of you. These are different kinds of claim with different evidential standards, and the second depends entirely on a counterfactual you constructed. That is why it is reported separately and why conservativeness applies. The commercial pressure to blur this will come from marketing, and the person who has to defend the number is you.

### 9. The limitations of LCA

LCA is not a perfect solution for measuring environmental impact, and it has attracted substantive criticism in three areas. Know these, because a credible practitioner volunteers them before an opponent raises them.

**It is not systemic.** LCAs measure the environmental impact of products in isolation, without accounting for the implications and interactions of the wider system. A product can show a lower footprint per unit while enabling greater total consumption. The Module 2 iceberg is the corrective: LCA operates at the outcome layer and says nothing about structures or drivers.

**It does not capture social implications.** LCA does not measure the social or human consequences of the product or service it assesses. A product can have an excellent LCA and a supply chain with serious labour abuses. Module 7 exists for this reason. Social LCA methods exist and are considerably less mature.

**Calculations often rest on averages or samples.** LCAs frequently rely on industry-average database figures, which drives criticism of their accuracy. The same tomato paste can carry materially different factors in different databases. This is the Module 5 data quality hierarchy appearing again: an LCA built on secondary averages is a useful indication and not a measurement of your actual supply chain.

**Key Idea.** None of these limitations is a reason not to do LCA. They are reasons to state your limitations in phase 4, as the standard requires, and to resist the pressure to present a single confident number from a method that produces a range.

### 10. Using the LCA calculator

**What the tool handles.** The seven-step flow, functional unit prompting with examples by category, factor lookup, reference flow calculation, business-as-usual comparison, growth factor application, and projection to years 1, 5 and 10.

**What you must bring.** A clear question the assessment is meant to answer. A product chosen because it matters, not because data was available. A defensible business-as-usual reference with a source. Volume assumptions reconciled with the commercial plan.

**Sanity checks on any output.**

1. **Read your own functional unit back.** Does it fix the format, the quantity, the delivery point and the performance level? Could a competitor's different product be compared against it unfairly?
2. **Is the reference honest?** Is it the market average or the realistic alternative, or did you pick the worst performer? Would you be comfortable if the reference's manufacturer read your report?
3. **Test the sensitivity.** Change your two most uncertain inputs by a plausible margin and see whether the conclusion flips. If it does, you have a range, not a result, and you must report it as such.
4. **Does the stage weighting match expectation?** If your factory dominates the footprint of an agricultural product, suspect a missing upstream stage.
5. **Run the Five Dimensions.** Particularly contribution, which is your reference choice, and risk, which is your sensitivity result.

**In practice: test several scenarios before you settle.** The source material's recommendation is sound and transfers directly: try different categories and different emission factors, and only finalise once the assessment genuinely reflects your product's position. Record the scenarios you rejected and why, because that record is what distinguishes an analysis from an advocacy document.

## 7.2 Concept Visuals: Module 6 (Family B prompts)

**VISUAL 1, The four ISO phases.** Prompt (append to STYLE PREFIX B): "A diagram of four boxes arranged in a vertical sequence with downward arrows, and a return arrow curving from the bottom box back up to the top box. The boxes are labelled in order: 'PHASE 1: GOAL AND SCOPE DEFINITION', 'PHASE 2: INVENTORY ANALYSIS', 'PHASE 3: IMPACT ASSESSMENT', 'PHASE 4: INTERPRETATION'. Beside each box a small output label: beside phase 1 'scope, boundary, functional unit', beside phase 2 'quantified inventory of flows', beside phase 3 'impact results by category', beside phase 4 'conclusions and limitations'. The return arrow is labelled 'iterative in practice'. A clay-coloured note beside phase 1 reads 'Determines everything. Gets the least time.' Caption at the bottom: 'Cheap to change in phase 1. Expensive anywhere else.'"

**VISUAL 2, The life cycle and three models.** Prompt: "A horizontal chain of five numbered boxes left to right, labelled '1 RAW MATERIAL EXTRACTION', '2 MANUFACTURING AND PROCESSING', '3 TRANSPORTATION', '4 USAGE', '5 END OF LIFE'. Small lorry icons appear between several of the boxes, not only at box 3, with a small note reading 'transport occurs at multiple stages'. Beneath the chain, three horizontal brackets of different lengths: the first spanning boxes 1 to 2 labelled 'CRADLE-TO-GATE'; the second spanning boxes 1 to 5 labelled 'CRADLE-TO-GRAVE'; the third spanning boxes 1 to 5 with a return arrow from box 5 back to box 1, labelled 'CRADLE-TO-CRADLE'. Caption at the bottom: 'State the model in the same sentence as the number'."

**VISUAL 3, Building a functional unit.** Prompt: "A diagram showing four stacked input boxes on the left feeding rightward into one long output box. The four input boxes are labelled 'TYPE: product, service or both', 'FUNCTION: what job does it do?', 'QUANTITY: how much of that function?', 'UNIT: connectable to emission factors'. The output box on the right is labelled 'THE FUNCTIONAL UNIT' and contains the example sentence 'one 400g single-serve chilled lasagne, as sold, delivered to the consumer and heated for consumption'. Beneath the output box a second, weaker example is shown crossed out: 'one kilogram of lasagne'. A fifth input box sits below the other four, shaded differently, labelled 'AND: the sentence must work for the comparison too'. Caption at the bottom: 'Read the functional unit before the result'."

**VISUAL 4, Comparative LCA and reference flows.** Prompt: "A side-by-side comparison diagram. Two identical-width columns, the left headed 'YOUR PRODUCT' and the right headed 'BUSINESS-AS-USUAL REFERENCE'. A single band spans both column headers, labelled 'THE SAME FUNCTIONAL UNIT'. Within each column, three stacked rows labelled 'Reference flow: units needed to fulfil the functional unit', 'Emission factors applied', 'Result'. Between the two Result rows, a double-headed arrow labelled 'AVOIDED EMISSIONS'. Below both columns, a four-item checklist: 'Identical functional units, word for word', 'Identical system boundaries', 'Comparable data vintage and factor sources', 'A reference your customer would actually choose'. Caption at the bottom: 'A lighter against a box of matches, not against one match'."

**VISUAL 5, Reporting avoided impact.** Prompt: "A diagram with two clearly separated zones divided by a heavy vertical line. The left zone is headed 'YOUR INVENTORY' and contains three stacked bars labelled 'Scope 1', 'Scope 2', 'Scope 3'. The right zone is headed 'REPORTED SEPARATELY' and contains one bar labelled 'Avoided emissions'. A large crossed-out arrow attempts to cross the dividing line from right to left, labelled 'never netted'. Beneath, four short rules each with a cross mark: 'Not Scope 4', 'Not an offset', 'Cannot support a net-zero claim', 'Cannot reduce your inventory'. A fifth rule with a tick mark reads 'Where data is weak, choose the lower figure'. Caption at the bottom: 'The person who has to defend the number is you'."

## 7.3 Video Script & Slide Deck (Video 6: "Measuring a Product", target 8:06)

> Production note: narration below is final copy, roughly 1,256 words.

**[Slide 1, 0:00-0:28]**
"Module 6. Module 5 gave you the organisation; this gives you the product. A life cycle assessment accounts for the environmental impact of a product or service across its entire life, governed by ISO 14040 and 14044. LCA is not something you reinvent: it has a standard and you follow it. And for Meridian this is the module with a deadline attached, because their retail customer wants product carbon data within twelve months."

**[Slide 2, 0:28-1:18]**
"Four phases, all mandatory, iterative in practice. Phase one, goal and scope: why you are doing this, what system you are assessing, where the boundary sits, and the functional unit. Phase two, inventory analysis: every input and output, each material, transport leg, transformation step and waste stream. Phase three, impact assessment: apply characterisation factors and sum. Phase four, interpretation: analyse, test sensitivity, state limitations, conclude. And here is the practical failure pattern. Phase one determines everything and gets the least time. Teams rush the scope and functional unit in an afternoon, spend three months on inventory, then discover in phase four that the functional unit was wrong and the results cannot answer the question asked. Spend disproportionate effort on phase one. It is cheap to change there and expensive everywhere else."

**[Slide 3, 1:18-2:06]**
"Five stages, cradle to grave. Raw material extraction: mining, logging, farming. Manufacturing and processing, including packaging. Transportation to distribution centres, retailers and end users. Usage, including the energy consumption that takes. And end of life: recycling, landfill, incineration. Note transport appears at several stages, not just stage three, and counting only the final outbound leg is a classic beginner error. For Meridian the stage weighting is instructive. Stage one, agriculture, dominates. Stage four is bigger than people expect, because for a chilled ready meal the cold chain continues in the retailer's cabinet and the customer's fridge, and then it has to be heated. And stage two, Meridian's own factory, where all the attention and all the good data naturally sit, is a modest share."

**[Slide 4, 2:06-2:50]**
"You can legitimately leave stages out. Cradle-to-gate covers stages one and two, up to the factory gate: the most common corporate choice, because it covers what you can measure reliably and it is what many customers ask for. Cradle-to-grave covers all five. Cradle-to-cradle covers all five but replaces end of life with a recycling process that closes the loop. Be careful, though, because the model can decide the answer. For a product whose impact is concentrated in use, cradle-to-gate shows you a product that looks excellent and performs badly. Neither model is dishonest. Choosing the flattering one without declaring it is. State the model in the same sentence as the number, every time."

**[Slide 5, 2:50-4:06]**
"Now the hardest step, and the one that most often invalidates a result: the functional unit. It defines the impact results for a certain level of service provided by the product. It is not the product. It is the job the product does, quantified. Four components: the type, product or service; the function it performs; a quantity describing that function; and a unit that connects to emission factors. An efficient smartphone battery, function to power the phone, quantity a hundred hours: the functional unit is a battery that powers the smartphone for a hundred hours. Or for insulation: one square metre guaranteeing a thermal resistance of one point five for fifty years, which fixes performance and lifetime, without which two insulation products cannot be compared at all. And for Meridian: not one kilogram of lasagne, but one four-hundred-gram single-serve chilled lasagne, as sold, delivered to the consumer and heated. Why? Because one kilogram invites a comparison between a four-hundred-gram chilled ready meal and a one-kilogram frozen family pack, which have different packaging per gram, cold chains, waste rates and cooking energy. That comparison is meaningless, and it will be made if you leave the door open."

**[Slide 6, 4:06-4:30]**
"Which gives you the single most useful habit in this field. Most invalid LCA comparisons you will meet are not fraud. They are two perfectly legitimate assessments with incompatible functional units, placed side by side by somebody who did not notice. So read the functional unit before you read the result, always. And write yours precisely enough that nobody can misuse it."

**[Slide 7, 4:30-5:37]**
"In a simplified corporate assessment the four phases unpack into seven steps, and this is what the tool implements. Name and type. Identify which life cycle stage your product most affects, a legitimate simplification that usually lands close to cradle-to-gate. Define the functional unit. Set the business-as-usual reference. Identify emission factors and reference flows. Apply growth factors consistent with your business plan. And produce the projection: per unit, and at years one, five and ten. Step four is the most important of these. Your reference should be the most similar product in function, currently on the market, covering a comparable functional unit. And the rule to internalise: it does not have to be the equivalent product with the worst carbon impact. Picking the worst available comparator inflates your saving and is the commonest form of quiet dishonesty in comparative assessment. Choose the market average, or what your customer would genuinely buy instead. If you can only make your case against the worst performer on the market, you do not have much of a case."

**[Slide 8, 5:37-6:22]**
"And notice what step four actually is. The business-as-usual reference is your counterfactual, which makes step four the contribution dimension from Module 4. Everything said there applies: build it from external citable sources, state it explicitly so a reader can disagree with your reference rather than your arithmetic, and name the strongest objection yourself. The Five Dimensions are not separate from your LCA; they are the quality check on it. Two definitions that get conflated, while we are here: an emission factor is CO2e per unit of material or activity. A reference flow is the number of units needed to fulfil the functional unit. Both your product and your reference need one, and they can differ."

**[Slide 9, 6:22-8:06]**
"Finally, avoided emissions, the highest-risk topic in the course, so I will be prescriptive. Avoided emissions are the difference between your product and the reference it displaces. They are real and they matter: a company selling a lower-impact alternative creates genuine climate value its inventory does not capture. They are also the most abused metric in corporate sustainability. Five hard rules. Do not call it Scope 4; the term is rejected because it implies these sit level with inventory emissions and invites the idea that one compensates the other. Report them separately, outside the scopes, never netted. They cannot support a carbon-neutral or net-zero claim, because no quantity of avoided emissions makes your inventory smaller. They are not offsets or carbon credits. And apply conservativeness: where data is weak, choose the assumption producing the lower avoided figure. A formal principle, not a courtesy, and what makes the metric credible. And on limitations, because a credible practitioner volunteers these before an opponent raises them. LCA is not systemic: it measures products in isolation, so a product can have a lower footprint per unit while enabling greater total consumption. It does not capture social impact at all, which is why Module 7 exists. And it often rests on industry-average figures, so an LCA built on secondary data is a useful indication, not a measurement of your actual supply chain. None of that is a reason not to do it. It is a reason to state limitations in phase four, as the standard requires, and to resist pressure to present one confident number from a method that produces a range."

### Slide Deck Specification: Module 6 (Family A prompts, no text in image)

| # | Slide title | On-slide text (max ~25 words) | Image prompt (append to STYLE PREFIX A) |
|---|-------------|-------------------------------|------------------------------------------|
| 1 | Module 6: Life Cycle Assessment | Course: Impact Measurement. Module 6 of 8. The module with a customer deadline attached. | "A product development bench with a packaged chilled food product at its centre, surrounded by component samples, packaging materials and a tablet showing a flow diagram." |
| 2 | Four Phases, One Bottleneck | Phase one determines everything and gets the least time. | "An hourglass on a desk beside four stacked folders of visibly unequal thickness, the thinnest at the top." |
| 3 | Five Stages | Extraction · Manufacturing · Transport · Use · End of life. | "A circular arrangement of five small scenes: a field, a production line, a lorry, a domestic kitchen, a recycling facility." |
| 4 | The Model Can Decide the Answer | Cradle-to-gate flatters a product whose impact is in use. Declare it. | "Two identical product boxes on a shelf, one with a short measuring tape beside it and one with a long tape extending out of frame." |
| 5 | Not the Product. The Job It Does. | One 400g chilled lasagne, delivered and heated. Not "one kilogram of lasagne". | "A single-serve chilled meal package beside a large family-size frozen pack, deliberately shown at true relative scale, on a plain counter." |
| 6 | Read the Functional Unit First | Most invalid comparisons are two valid studies placed side by side carelessly. | "Two technical reports lying open side by side on a table, a hand covering the headline figures and pointing instead to a line in the methodology section." |
| 7 | Seven Steps | Name · Category · Functional unit · Reference · Factors · Growth · Projection. | "A tablet on a workbench displaying a seven-step progress bar, a hand mid-interaction, product samples around it." |
| 8 | The Reference Is Your Counterfactual | Not the worst product on the market. The one your customer would actually buy. | "Three competing products on a retail shelf, a shopper's hand reaching toward the middle one rather than the cheapest." |
| 9 | Avoided Is Not Deducted | Report separately. Never netted. Cannot support a net-zero claim. | "Two separate ledgers on a desk, clearly not combined, a pen resting between them, nothing crossing from one to the other." |

## 7.4 Quiz: Module 6 (answer key included)

**Q1. Which functional unit is best specified for a chilled ready meal?**
A. One kilogram of lasagne
B. One pack of lasagne
C. One 400g single-serve chilled lasagne, as sold, delivered to the consumer and heated for consumption ✔
D. One lasagne product line
*Feedback: A functional unit is the job the product does, quantified, not the product itself. Option C fixes the portion, the format, the delivery point and the preparation, all of which materially affect the result and all of which differ between competing products. Option A invites comparison between a chilled single serve and a frozen family pack, which have different packaging per gram, cold chains, waste rates and cooking energy. That comparison is meaningless, and leaving the door open means it will be made.*

**Q2. A company selects the highest-emitting equivalent product on the market as its business-as-usual reference. What does the module say?**
A. This is correct, since it demonstrates the maximum possible benefit
B. This is acceptable provided it is disclosed
C. The reference does not have to be the worst-performing equivalent; choosing it inflates the saving, and the defensible choice is the market average or the realistic alternative ✔
D. References must always be the market leader
*Feedback: The source guidance states explicitly that the business-as-usual reference need not be the equivalent product with the worst impact. Choosing the worst comparator is the commonest form of quiet dishonesty in comparative assessment. The reference should be the most functionally similar product, currently on the market, covering a comparable functional unit, and ideally the one your customer would genuinely buy instead. If the case only works against the worst performer, there is not much of a case.*

**Q3. What is the relationship between the business-as-usual reference and the Five Dimensions of Impact?**
A. They are unrelated; the Five Dimensions apply only to social impact
B. The reference is the counterfactual, so step 4 of the LCA flow is the contribution dimension ✔
C. The reference determines the "who" dimension
D. The Five Dimensions replace the need for a reference
*Feedback: The business-as-usual reference is a counterfactual: a view of what would have happened without your product. That makes it the contribution dimension from Module 4, and everything said there applies: build it from external citable sources, state it explicitly so a reader can contest the reference rather than the arithmetic, and name the strongest objection yourself. The Five Dimensions are the quality check on an LCA, not a separate exercise.*

**Q4. A company reports Scope 1, 2 and 3 totalling 118,000 tCO2e, and avoided emissions of 140,000 tCO2e from a lower-impact product line. Which presentation is compliant with current guidance?**
A. Net emissions of negative 22,000 tCO2e
B. Carbon neutral, since avoided exceeds emitted
C. Inventory of 118,000 tCO2e, and separately, avoided emissions of 140,000 tCO2e, with the two not netted ✔
D. Scope 4 emissions of 140,000 tCO2e
*Feedback: Avoided emissions are reported separately from and outside the Scope 1, 2 and 3 inventory, and are never netted against it. No quantity of avoided emissions makes an inventory smaller, so they cannot support a carbon-neutral or net-zero claim. The term "Scope 4" is rejected in the guidance precisely because it implies equivalence with inventory emissions and invites this netting error. Note also the conservativeness principle: where data is weak, choose the assumption producing the lower avoided figure.*

**Q5. Which of these is NOT one of the three principal limitations of LCA identified in the module?**
A. It is not systemic, measuring products in isolation from wider system interactions
B. It does not capture social or human implications
C. It frequently relies on industry-average database figures
D. It cannot be applied to services, only to physical products ✔
*Feedback: LCA applies to services as well as products; the functional unit simply describes the service's function. The three substantive limitations are the absence of a systems view, meaning a product can have a lower per-unit footprint while enabling greater total consumption; the absence of social impact, which is why Module 7 exists; and reliance on averages and samples, which means an LCA built on secondary data is a useful indication rather than a measurement of your actual supply chain. A credible practitioner volunteers all three before an opponent raises them.*

## 7.5 Exercise 6: Your Comparative LCA and Avoided Impact Calculation (Impact Measurement Workbook, artefact #6)

**Goal:** Produce a simplified comparative product assessment in the platform tool, with a defensible functional unit, an honest reference, a tested sensitivity and a compliant avoided-impact statement. Time: 4 hours including tool work. Model answer provided for Meridian Foods.

**Instructions:**

1. **Choose a product, and justify the choice on materiality.** Name the product and state why it, rather than another, using your Module 3 material topics and Module 5 footprint. Choosing a product because its data was conveniently available is a legitimate practical decision and must be declared as such.
2. **Write the question.** One sentence: what will this assessment be used to decide? Reuse the decision test.
3. **Complete phase 1 properly, and spend real time here.** Scope statement, system boundary, declared model (cradle-to-gate, cradle-to-grave or cradle-to-cradle) with a reason, and the functional unit.
4. **Write the functional unit using all four components,** then stress-test it: write down one unfair comparison somebody could make against your functional unit as currently worded, and tighten it until they cannot.
5. **Identify where the impact sits.** Which life-cycle stage does your product most affect? Test at least two candidate stages in the tool and record both results before settling.
6. **Set the business-as-usual reference.** Describe it, cite its source, and state in one sentence why it is the realistic alternative rather than the worst available. Then write the strongest objection to your choice of reference.
7. **Establish emission factors and reference flows** for both your product and the reference. Record every factor with its source, version and year. Where you substituted a non-ideal factor, declare the substitution and your reasoning.
8. **Apply growth factors,** reconciled explicitly with your organisation's commercial forecast. State the volume assumption and where it came from.
9. **Produce the projection:** impact per functional unit, and at years 1, 5 and 10.
10. **Run a sensitivity test.** Identify your two most uncertain inputs. Vary each by a plausible margin and record whether the conclusion changes. If it does, your result is a range and must be reported as one.
11. **Write the avoided impact statement, compliant with the five rules.** It must present avoided emissions separately from any inventory figure, must not use the term "Scope 4", must not imply any netting or neutrality claim, and must state where conservative assumptions were applied.
12. **State the limitations,** as phase 4 requires: the three generic LCA limitations as they specifically apply to your assessment, plus any specific to your data.
13. **Record the scenarios you rejected** and why. This record is what distinguishes an analysis from an advocacy document, and reviewers should check for it.

**Deliverable:** 4-page "Comparative LCA and Avoided Impact Calculation" plus the tool output, in the Impact Measurement Workbook. Templates: VISUAL 3 for the functional unit worksheet, VISUAL 4 for the comparison sheet, VISUAL 5 as the avoided-impact compliance checklist.

**Reviewer rubric:** product choice justified on materiality, or convenience declared ✓ | decision stated in one sentence ✓ | model declared with a reason ✓ | functional unit uses all four components and has been stress-tested against a named unfair comparison ✓ | at least two candidate stages tested and both recorded ✓ | reference cited, justified as realistic, with its strongest objection stated ✓ | every factor recorded with source, version and year, and substitutions declared ✓ | growth factors reconciled with the commercial forecast, with the source named ✓ | projection produced for per unit, year 1, year 5 and year 10 ✓ | sensitivity test run on two inputs, with conclusion stability recorded ✓ | avoided impact statement compliant with all five rules ✓ | limitations stated specifically, not generically ✓ | rejected scenarios recorded ✓

**Model answer note for the build team:** the Meridian version assesses the single-serve chilled lasagne, chosen because it is the product the retail customer named. It should show (a) a cradle-to-grave model, declared, because the consumer heating step is significant for this product and a cradle-to-gate assessment would have flattered it; (b) the stress-tested functional unit from section 5; (c) agriculture identified as the dominant stage, with the factory at roughly 11%; (d) a business-as-usual reference of the category market average rather than the worst-performing competitor, with the stated strongest objection being that the market average includes frozen formats whose cold chain differs; (e) a sensitivity test on the dairy emission factor and the consumer heating assumption, in which varying the dairy factor within its plausible range does not flip the conclusion but does move the result by 19%, so the figure is reported as a range; and (f) an avoided impact statement of the compliant form, reporting the reformulated recipe's saving separately, with conservative assumptions noted on the heating step.

---

# PART 8: MODULE 7, MEASURING SOCIAL IMPACT

**Module duration:** ~2.5 hours | **Prerequisites:** Modules 1 to 6 | **Platform tool:** Social assessment

> **Build note for Claude Code.** This module draws closely on the supplied *Social Assessment* deck, which is the most directly reusable material in the source set: seven goals, each structured Ambition / Action / Assessment, with usable checklists. Reproduce the checklists faithfully, since they are the content of the platform tool.
>
> **Sections 2, 7, 8 and 9 are written for this course.** The source deck is a strong compliance-style self-assessment and does not address human rights due diligence, severity and salience, the distinction between policy and outcome, or how to build social indicators. Those additions are what turn a checklist into measurement, and section 7 in particular is the module's intellectual spine.

**Learning objectives.** After this module you can: (1) explain why social impact is harder to measure than environmental impact and what to do about it; (2) use the seven social goals and the Ambition / Action / Assessment structure; (3) complete a structured social self-assessment and interpret its results honestly; (4) apply severity and salience to prioritise human rights impacts; (5) distinguish policy, practice and outcome indicators, and explain why most social reporting never leaves the first; (6) map to the SDGs without SDG-washing; (7) design at least one outcome-level social indicator.

## 8.1 Reading Content

### 1. Why this is harder

Modules 5 and 6 had a universal unit. Social impact does not, and the absence is structural rather than a gap waiting to be filled.

Four reasons:

**No common denominator.** There is no social equivalent of CO2e. You cannot add a wage improvement to a reduction in discrimination and get a number. Any attempt to do so requires monetisation, which is a live and contested field, and which Part 10.6 notes as further reading rather than teaching here.

**The important things resist counting.** Dignity, fairness, psychological safety, the experience of being able to raise a concern without fear. These are real, consequential, and measurable only through what people report about their own experience, which is slow and sensitive to collect.

**The people affected are often least able to tell you.** Workers deep in a supply chain, on short contracts, in jurisdictions without effective labour protection, speaking a different language from your auditors, with a material interest in not jeopardising their employment. The measurement difficulty and the vulnerability have the same root cause.

**Absence of evidence is systematically misread.** Zero reported grievances can mean a healthy workplace or a mechanism nobody trusts. Zero recorded discrimination incidents can mean no discrimination or no reporting channel. In environmental measurement a zero usually means zero. In social measurement a zero is a question.

**Key Idea.** The appropriate response is not to give up or to retreat to counting training hours. It is to measure a smaller number of things properly, to treat qualitative evidence as evidence rather than as colour, and to be explicit about which of your social numbers describe the company's intentions and which describe people's experience. Those are very different claims.

### 2. What a social assessment is

> A **social assessment** is a guide for companies to understand better their opportunities to contribute to a better society, and to evaluate their own role from a systems innovation perspective.

Note the two halves of that definition, because they map onto Module 2. The first half is the positive pursuit: opportunities to contribute. The second half is the break-even question: an honest evaluation of your own role, including the harms. A social assessment that only produces the first half is a communications exercise.

The source material opens this section with a line from Peter Drucker that is worth keeping:

> "Objectives can be compared to a compass bearing by which a ship navigates. Without a compass bearing, a ship would neither find its port nor be able to estimate the time required to get there."

### 3. The seven social goals

The framework organises social performance into seven goals. Four concern your own workforce, two concern your products, and one concerns conduct.

| Goal | What it covers | Primary stakeholder |
|---|---|---|
| **Employee and community health** | Physical safety, physical health and mental wellbeing of workers; anticipating and addressing concerns from affected communities | Workers; neighbours |
| **Living wage and employment terms** | Pay sufficient to meet basic needs; fair contractual terms including no child labour, freedom of association, fair hours and leave | Workers |
| **Employee non-discrimination** | Freedom from direct and indirect discrimination across recruitment, pay, performance assessment and promotion | Workers |
| **Employee concerns** | A functioning mechanism to raise concerns and flag damaging or unethical practice | Workers |
| **Product communications** | Users informed of negative impacts; no false or misleading claims; marketing only to those able to make informed decisions | Customers and users |
| **Products repurposed** | Components separable, recovery accessible, recovery environmentally safe. Physical goods only | Customers; waste systems |
| **Business ethics** | Identifying high-risk areas for ethical breach, public commitment, and internal controls to live up to it | All |

[VISUAL 1: The seven social goals]

### 4. Ambition, Action, Assessment

Each goal is worked through three layers, and the structure is the most useful thing in the framework because it separates three things companies habitually conflate.

- **Ambition.** What does this goal mean? The statement of what good looks like.
- **Action.** How do you pursue it? The practices, policies and mechanisms required.
- **Assessment.** How do you assess it? The specific, checkable criteria, answered yes, no or in progress.

[VISUAL 2: Ambition, Action, Assessment]

**In practice.** Teams jump straight to assessment because it produces a score. The ambition layer is what makes the score mean anything: without it, a yes on a checklist item is a statement that a box is ticked, not that an outcome is achieved. Read the ambition before completing the assessment for each goal.

### 5. The seven goals in detail

What follows is the substance of each goal, reproduced from the framework. The assessment criteria are the content of the platform tool.

**5.1 Employee and community health.**

*Ambition.* To ensure the safety of all workers, foster physical health, and foster mental wellbeing. Separately, to anticipate and avoid concerns from communities potentially affected by the company's activities, to assess impartially any concerns that arise, and to manage those concerns effectively and transparently.

*Action.* All employees must be subject to effective health policies covering physical safety, physical health, and mental wellbeing, with support for lost time. On the community side, the company must identify the communities likely to be affected by its operations and take steps to anticipate, avoid and address issues through an effective concerns mechanism. An effective community concerns mechanism should: ensure accessibility, ensure transparency, reduce uncertainty, ensure fairness, improve continuously, and engage actively.

*Assessment, employee health.* Physical safety: controls in place to identify, assess and eliminate or control hazards; a risk assessment and mitigation programme implemented; all staff have access to information, training and where applicable tools addressing the workplace risks affecting them. Physical health: breaks permitted during working hours to ensure vigilance and physical fitness; access to healthy eating options on site or within reasonable distance; all work environments and communal areas, inside and outside, smoke free. Mental wellbeing: a zero-tolerance policy on bullying and harassment; flexible working conditions available.

*Assessment, community concerns mechanism.* Accessibility: information on the mechanism is available and easily accessible. Transparency: users are fully informed throughout the process, and any complaint and its response is available for public viewing. Reduced uncertainty: an individual is assigned responsibility for developing and implementing the mechanism. Fairness: where the company has a conflict of interest in managing a concern, complainants have access to neutral and independent advice and expertise. Active engagement: communities are proactively consulted on issues of potential concern. Continuous improvement: performance is monitored and regularly assessed, and users can give feedback on how to improve it.

**5.2 Living wage and employment terms.**

*Ambition.* All workers in all regions are paid enough to meet their basic needs and secure essential services for themselves and their families. All workers are treated fairly: no child labour, freedom of association, contracts structured to include fair working hours, and appropriate periods of leave.

*Action.* The company must determine whether amounts received by employees equal or exceed the living wage in their respective regions, using credible third-party living wage databases. Overtime pay, productivity bonuses and allowances must be excluded from the comparison. Fair employment terms require, at a minimum: no child labour, fair employment status, freedom of association, fair working hours, holiday, and maternity, paternity and parental leave.

*Assessment, salary and living wage.* A living wage goal defined through a credible third party; specific to the region and kept updated; where no third-party figure is available, calculated internally considering minimum expenses for basic needs and unexpected events; gross salary meets or exceeds it; net salary meets or exceeds it; all calculations exclude overtime pay and productivity bonuses and allowances; workers receive benefits helping them meet basic needs, such as free healthcare or meals.

*Assessment, fair employment terms.* No underage workers employed. Part-time employees hired with protections and conditions proportionate to full-time workers. Freedom of association: employees can form and join trade unions and have the right to bargain collectively. Fair working hours: a maximum of 40 hours per week, compensation for overtime, and no obligation to accept schedule changes without reasonable notice. Holiday: annual paid leave of at least three working weeks, and at least one unpaid rest day for every six consecutive days worked. Leave: a minimum of 14 weeks of maternity or paternity leave paid at a minimum of two thirds, and parental leave.

**5.3 Employee non-discrimination.**

*Ambition.* Discrimination in the workplace takes many forms and discriminatory behaviour can go unnoticed and unchallenged. Companies must be proactive in investigating and monitoring key practices, including recruitment, pay structures, hiring, performance assessment and promotions, to ensure no discrimination occurs, however unintentional.

*Action.* Consider both direct and indirect discrimination. Discrimination can rest on multiple personal characteristics with various manifestations in the workplace. The anti-discrimination policy and its supporting controls must satisfy four criteria: an anti-discrimination commitment, directive and preventive measures, corrective measures, and monitoring.

*Assessment.* The policy unequivocally communicates commitment to a workplace free from discrimination; it is actively disseminated to all employees and is readily accessible and visible; it is integrated into recruitment and training practices, performance evaluations, promotion decisions and compensation guidelines; a confidential mechanism is established to report potential instances of discrimination or breaches of the policy; regular assessments evaluate the effectiveness of the measures.

**5.4 Employee concerns.**

*Ambition.* Companies depend on the commitment and motivation of their employees, and shall put in place appropriate mechanisms to identify and manage employee concerns, so that potentially serious issues and legitimate grievances do not go unaddressed.

*Action.* All employees need access to a well-functioning mechanism enabling them to raise general concerns and bring attention to potentially damaging or unethical practices. Eight principles: ensure legitimacy, ensure accessibility, reduce uncertainty, ensure fairness, ensure transparency, ensure positive outcomes, engage actively, improve continuously.

*Assessment.* Legitimacy: employees are actively involved in designing the mechanism so it accommodates all conceivable issues. Accessibility: the existence and use of the mechanism is actively communicated, and it allows confidentiality and protects employees from reprisal. Positive outcomes: concerns are resolved in a timely manner and without negatively affecting other social goals. Fairness: where necessary, employees have access to neutral and independent advice and expertise. Transparency: employees are fully informed throughout the process. Active engagement: employees are proactively consulted on changes to the mechanism and ahead of any major change in company activity that could affect their wellbeing. Continuous improvement: users are asked for feedback and performance is monitored and regularly assessed.

**5.5 Product communications.**

*Ambition.* Users are informed about any negative impacts of the company's products. Users are not subject to false or misleading claims about product benefits. Products are marketed only to those capable of making informed purchasing decisions.

*Action.* Identify product users and how they are currently reached by the company's communications, and use that as the starting point for improvement. Ensure target customers are equipped to make responsible and informed decisions about purchase, use and post-use processing. The process requires that all major user groups are identified, communication plans are in place, and communications support informed purchase decisions, proper use, and proper post-use treatment of goods.

*Assessment.* All major user groups identified. Chosen channels well suited to the requirements of their intended user group. Straightforward, concise information on crucial product features likely to affect buying choices, including materials used for physical goods and the nature and quantities of resources such as water and energy required to use the product. Clarity of information: no ambiguous terms such as "green", evidence-based claims, and clarity on the nature of the transaction. Comprehensive information on how to use the product safely, effectively and efficiently. Communications facilitate appropriate post-use treatment.

**Note the explicit prohibition on ambiguous terms such as "green" and the requirement for evidence-based claims.** This connects directly to the avoided-emissions rules in Module 6. Product communications is where a measurement failure becomes a legal exposure.

**5.6 Products repurposed.** *Physical goods only.*

*Ambition.* Repurposing eliminates the financial, environmental and human costs associated with waste disposal. Remaining materials from supplied goods can be separated at end of useful life, maximising their value for post-use recovery. Customers should have easy access to recovery services capable of extracting that value.

*Action.* Eliminating product waste requires systemic change and long-term effort. Companies should first identify product usage and transformation across the lifecycle, then improve through innovation, business model adjustments and collaboration with others in the value web. Three principles: component separation, accessible recovery, environmentally safe recovery.

*Assessment, per component.* If necessary for recovery, it can be separated from other components. The user has ready access to appropriate recovery services, such as local public recycling infrastructure or a take-back service. The provider of the recovery service can recover the component to be reused or recycled as a new raw material.

**5.7 Business ethics.**

*Ambition.* Identify high-risk areas for ethical issues within the business, adopt a public commitment to ethical conduct, and establish internal controls to ensure the company lives up to that commitment.

*Action.* The pressure to find a competitive edge means companies must remain constantly vigilant. Four steps: identify all risk areas; scrutinise the current approach to avoiding and addressing breaches; set a corporate ethics policy; and facilitate effective responses to issues that do arise.

*Assessment.* A hotspots assessment identifying potential ethical breaches the company could be vulnerable to, contribute to, or potentially cause. A corporate ethics policy that identifies ethical issues and defines what ideal outcomes look like, and reduces ambiguity for employees on potentially unclear or difficult topics. Employees informed, trained and guided to anticipate and avoid potential ethical conflicts and to address effectively any issues that arise.

### 6. The SDGs, used properly

The **Sustainable Development Goals** are 17 interconnected global goals adopted by the United Nations to address social, economic and environmental challenges, aiming to promote prosperity, protect the planet and ensure peace and wellbeing for all by 2030. The framework links each social goal to the relevant SDGs.

SDG mapping has two legitimate uses and one illegitimate one.

**Legitimate: positioning and partner identification.** Mapping your material topics to SDGs reveals which governments, development institutions, NGOs and corporates are already working toward the same goal. Those are your potential partners, pilot customers and funders.

**Legitimate: communication shorthand.** The SDGs are widely understood, so they translate your work for audiences who do not share your vocabulary.

**Illegitimate: SDG-washing.** Claiming contribution to a goal without measuring the contribution. The characteristic form is a report page carrying twelve SDG icons, where the company has no indicator for eleven of them. Three tests before you claim an SDG:

1. Can you name the specific target under that goal, not just the goal number? Goals have numbered targets, and the targets are where the substance is.
2. Do you have an indicator that moves when your contribution to that target moves?
3. Would you be willing to report the figure annually, including when it goes the wrong way?

If the answer to any of these is no, remove the icon.

[VISUAL 5: SDG mapping, done properly]

### 7. From policy to practice to outcome

Here is the module's most important point, and the one the source framework does not make.

Read the assessment criteria in section 5 again and notice what they ask about. "The policy unequivocally communicates commitment." "A confidential mechanism is established." "Information on the mechanism is available and easily accessible." Almost every criterion asks whether the company has a **policy, a mechanism or a process.**

Almost none asks what happened to a person.

This is not a flaw in the framework, which is explicitly a self-assessment of management practice and a good one. It is a limitation you must understand, because the gap between having a mechanism and people being safe is exactly where corporate social failures happen. Virtually every company found to have serious labour abuses in its supply chain had a supplier code of conduct.

So think of social measurement as a three-rung ladder:

| Rung | What it measures | Example | What it tells you |
|---|---|---|---|
| **1. Policy** | Whether a commitment exists | An anti-discrimination policy exists and is accessible | Your intentions |
| **2. Practice** | Whether the policy is operating | Share of employees who received training; number of grievances received and closed within target time; share of suppliers audited | Your management system |
| **3. Outcome** | What is actually happening to people | Gender pay gap by grade; share of workers who say they could raise a concern without fear; share of workers paid at or above a credible living wage benchmark; share of workers on contracts meeting all six fair-terms criteria | Reality |

[VISUAL 4: Policy, practice, outcome]

**Key Idea.** Most corporate social reporting consists entirely of rung one and some rung two, presented as though it were rung three. The discipline is to have at least one rung-three indicator for each of your material social topics. One is enough to start, and one is infinitely better than none.

And note the connection back to Module 1: policy is an input, practice is an output, outcome is an outcome. The impact chain has been quietly present in this module the whole time.

**In practice, three rung-three indicators worth considering, because they are obtainable.** Share of own workers paid at or above a credible third-party living wage benchmark for their region, gross and net, excluding overtime and bonuses: this is calculable from payroll data you already hold. Gender pay gap by grade, not in aggregate, because the aggregate figure conceals occupational segregation. And the proportion of workers who, when surveyed anonymously, say they believe they could raise a concern without negative consequences: the single most informative social question a company can ask, and the one most likely to produce an uncomfortable answer.

### 8. Severity and salience: prioritising human rights impacts

Module 3 gave you severity: scale, scope and irremediability. Human rights due diligence, under the UN Guiding Principles on Business and Human Rights (UNGPs), applies it to people and adds a vocabulary you will meet constantly.

**Salience.** Your most salient human rights issues are those that stand out as most at risk of severe negative impact through your activities and business relationships. Salience is judged on severity and likelihood, **with severity dominant.** Repeating the Module 3 rule because it matters most here: a low-probability risk of forced labour does not become immaterial because it is unlikely.

**Three consequences for measurement.**

**Prioritise by severity to people, not by exposure to the company.** These give different answers. The issue most likely to generate a news story is not necessarily the issue causing the most severe harm, and a salience assessment driven by reputational exposure will systematically miss harms to people with no voice.

**Look where the leverage is lowest.** The most severe human rights impacts in a value chain are typically furthest from the company, among the people it has never met, in the tiers it cannot name. Meridian's seasonal agricultural labour force, and the unknown tier 2 behind the spot-market tomato paste, are both in this category. The measurement difficulty is not an excuse; a documented inability to assess is itself a finding, and it should appear in your limitations note.

**Expect to use proxies, and name them.** Where you cannot reach affected workers, legitimate proxies include worker organisations and trade unions, credible local civil society organisations, sector-level human rights assessments, academic research, and grievance data from comparable operations. Module 3's rule applies: state who your proxy was and why it is legitimate.

[VISUAL 3: Salience]

### 9. The Five Dimensions, applied to social

Running the spine against this module:

- **What.** Name the outcome as experienced by the person, not as delivered by you. "Workers can raise concerns without fear" rather than "a grievance mechanism was implemented". And ask whether the people affected consider the outcome important, which may not match your priority order.
- **Who.** Specify which workers, in which tier, in which geography, and how underserved they were to begin with. "Employees" is not an answer when a large share of the people touched by your operations are somebody else's employees.
- **How much.** Scale: how many people. Depth: how much change each. Duration: whether it persists beyond the programme, the audit cycle or the contract.
- **Contribution.** Would the improvement have happened anyway? Minimum wage legislation, union negotiation and labour market tightening all raise wages without you. Be honest about which part is yours.
- **Risk.** Evidence risk dominates in social measurement: you frequently do not know whether the impact is occurring. Name that explicitly rather than reporting your management system as though it were an outcome.

### 10. Using the social assessment tool

**What the tool handles.** The seven goals, the assessment criteria as yes / no / in progress with a "need help" flag, scoring and gap identification, and a prioritised action list.

**What you must bring.** Honest answers, which is harder than it sounds. The tool's output is only as good as your willingness to record a "no".

**How to use it well.**

1. **Read the Ambition for each goal before answering its criteria.** Otherwise you are ticking boxes rather than assessing against an intention.
2. **Answer from evidence, not from belief.** For each "yes", note where the evidence sits: the document, the system, the data. A "yes" you cannot evidence should be "in progress".
3. **Treat "in progress" as a real answer and date it.** "In progress" with no owner and no date is a "no" wearing a better suit.
4. **Do not aggregate into a single score and celebrate it.** A composite social score is almost meaningless, because the goals are not commensurable and a severe failure on one cannot be offset by excellence on another. This is the Module 2 break-even logic applied to social performance.
5. **Have somebody else complete it independently.** Ideally someone from HR or operations, separately, without comparing notes first. The divergences are the most informative output the exercise produces.
6. **Then add one outcome indicator per material goal.** The tool measures your management system. Section 7 is how you find out what is actually happening.

**Caution.** This assessment covers your own operations well and your value chain barely at all. For most companies, the severe social risks are in the value chain. The tool is a starting point for the easiest part of the problem, and the honest output includes a statement of what it did not look at.

## 8.2 Concept Visuals: Module 7 (Family B prompts)

**VISUAL 1, The seven social goals.** Prompt (append to STYLE PREFIX B): "A wheel diagram with seven equal segments around a central circle labelled 'SOCIAL ASSESSMENT'. The segments are labelled clockwise from the top: 'Employee & community health', 'Living wage & employment terms', 'Employee non-discrimination', 'Employee concerns', 'Product communications', 'Products repurposed', 'Business ethics'. Three brackets outside the wheel group the segments: one spanning the first four labelled 'YOUR WORKFORCE', one spanning the next two labelled 'YOUR PRODUCTS', one spanning the last labelled 'YOUR CONDUCT'. A small note beside 'Products repurposed' reads 'physical goods only'."

**VISUAL 2, Ambition, Action, Assessment.** Prompt: "A vertical three-tier diagram. The top tier is widest and labelled 'AMBITION' with the sub-label 'what does good look like?'. The middle tier is labelled 'ACTION' with the sub-label 'what practices, policies and mechanisms are required?'. The bottom tier is narrowest and labelled 'ASSESSMENT' with the sub-label 'specific checkable criteria: yes, no, in progress'. A downward arrow runs through all three on the left. On the right, an upward curved arrow labelled 'teams start here' points at the bottom tier, with a clay-coloured note reading 'Read the ambition first, or a tick means only that a box is ticked'."

**VISUAL 3, Salience.** Prompt: "A two-axis diagram. The horizontal axis is labelled 'LIKELIHOOD' from 'Low' to 'High'. The vertical axis is labelled 'SEVERITY TO PEOPLE' from 'Low' to 'High', and is drawn visibly taller and heavier than the horizontal axis to signal its dominance. The top-left and top-right regions are both shaded and labelled 'SALIENT'. A single plotted point sits in the top-left region labelled 'Forced labour risk: low likelihood, severe' with an arrow and the note 'still salient'. Caption at the bottom: 'Severity is dominant. Prioritise by harm to people, not by exposure to the company.'"

**VISUAL 4, Policy, practice, outcome.** Prompt: "A three-rung ladder diagram rising left to right. The bottom rung is labelled 'POLICY' with sub-label 'does a commitment exist? Tells you your intentions'. The middle rung is labelled 'PRACTICE' with sub-label 'is the policy operating? Tells you about your management system'. The top rung is labelled 'OUTCOME' with sub-label 'what is actually happening to people? Tells you reality'. Beside the bottom two rungs, a bracket labelled 'where most social reporting stops'. Beside the top rung, a bracket labelled 'where the claim actually lives'. A clay-coloured note at the bottom reads 'Virtually every company found to have serious labour abuses had a supplier code of conduct'."

**VISUAL 5, SDG mapping, done properly.** Prompt: "A comparison diagram with two panels. The left panel is headed 'SDG-WASHING' and shows a grid of twelve small numbered squares, with only one marked by a small tick and the other eleven blank, and a cross mark beside the panel. The right panel is headed 'DEFENDABLE' and shows two numbered squares only, each accompanied by three small ticked lines labelled 'specific target named', 'indicator that moves', 'willing to report annually, including bad years', and a tick mark beside the panel. Caption at the bottom: 'If you cannot name the target, remove the icon'."

## 8.3 Video Script & Slide Deck (Video 7: "Measuring Impact on People", target 7:46)

> Production note: narration below is final copy, roughly 1,204 words.

**[Slide 1, 0:00-0:29]**
"Module 7. The last two modules had a universal unit: carbon dioxide equivalent, with everything converted into it. Social impact does not have one, and that absence is structural rather than a gap waiting to be filled. You cannot add a wage improvement to a reduction in discrimination and get a number. So this module is partly a framework and partly how to be rigorous in a domain where rigour is harder to come by."

**[Slide 2, 0:29-1:22]**
"Four reasons this is harder. No common denominator. Second, the important things resist counting: dignity, fairness, psychological safety, the experience of being able to raise a concern without fear. Real, consequential, and measurable only through what people report about their own experience, which is slow and sensitive to collect. Third, the people affected are often least able to tell you: workers deep in a supply chain, on short contracts, in jurisdictions without effective labour protection, speaking a different language from your auditors, with a material interest in not jeopardising their job. The measurement difficulty and the vulnerability have the same root cause. And fourth, absence of evidence gets systematically misread. Zero reported grievances can mean a healthy workplace or a mechanism nobody trusts. In environmental measurement a zero usually means zero. In social measurement a zero is a question."

**[Slide 3, 1:22-2:06]**
"The framework organises social performance into seven goals. Four concern your workforce: employee and community health; living wage and employment terms; non-discrimination; and employee concerns. Two concern your products: product communications, and products repurposed, for physical goods only. One concerns conduct: business ethics. Each is worked through three layers, and that structure is the most useful thing here because it separates three things companies habitually conflate. Ambition: what does good look like? Action: what practices and mechanisms are required? Assessment: the checkable criteria, answered yes, no or in progress. Teams jump straight to assessment because it produces a score. Read the ambition first, or a tick means only that a box has been ticked."

**[Slide 4, 2:06-2:57]**
"A few things are more specific than people expect. Living wage is assessed against a credible third-party benchmark for the region, kept updated, and crucially the calculation excludes overtime pay and productivity bonuses and allowances. Fair employment terms have six components with real numbers: no child labour, fair employment status, freedom of association including collective bargaining, a maximum of forty hours a week with overtime compensated, annual paid leave of at least three working weeks, and a minimum of fourteen weeks of maternity or paternity leave paid at a minimum of two thirds. And product communications explicitly prohibits ambiguous terms such as green and requires evidence-based claims, which connects straight back to the avoided-emissions rules in Module 6. Product communications is where a measurement failure turns into a legal exposure."

**[Slide 5, 2:57-3:44]**
"Now the most important point in this module, and the framework does not make it. Read those assessment criteria again and notice what they ask. The policy unequivocally communicates commitment. A confidential mechanism is established. Information is accessible. Almost every criterion asks whether the company has a policy, a mechanism or a process. Almost none asks what happened to a person. That is not a flaw: it is explicitly a self-assessment of management practice, and a good one. But it is a limitation you must understand, because the gap between having a mechanism and people being safe is exactly where corporate social failures happen. Virtually every company found to have serious labour abuses in its supply chain had a supplier code of conduct."

**[Slide 6, 3:44-4:44]**
"So think of social measurement as a three-rung ladder. Rung one, policy: does a commitment exist? That tells you your intentions. Rung two, practice: is the policy operating? Training delivered, grievances closed in time, suppliers audited. That tells you about your management system. Rung three, outcome: what is actually happening to people? Gender pay gap by grade. Share of workers paid at or above a credible living wage benchmark. Share who say they could raise a concern without fear. That tells you reality. Most corporate social reporting is entirely rung one and some rung two, presented as though it were rung three. The discipline is at least one rung-three indicator for every material social topic. One is enough to start, and infinitely better than none. And notice: policy is an input, practice is an output, outcome is an outcome. The impact chain from Module 1 has been quietly present here the whole time."

**[Slide 7, 4:44-5:24]**
"Three rung-three indicators worth considering, because they are obtainable. Share of your own workers paid at or above a credible third-party living wage benchmark for their region, gross and net, excluding overtime and bonuses: calculable from payroll data you already hold. Gender pay gap by grade, not in aggregate, because the aggregate conceals occupational segregation. And the proportion of workers who, surveyed anonymously, say they believe they could raise a concern without negative consequences. That last one is the single most informative social question a company can ask, and the one most likely to produce an answer nobody wants in the annual report."

**[Slide 8, 5:24-6:30]**
"Prioritising. Module 3 gave you severity: scale, scope, irremediability. Human rights due diligence applies that to people and adds a word you will meet constantly: salience. Your most salient human rights issues are those most at risk of severe negative impact through your activities and relationships, judged on severity and likelihood with severity dominant. The Module 3 rule again, and it matters most here: a low-probability risk of forced labour does not become immaterial because it is unlikely. Three consequences. Prioritise by severity to people, not exposure to the company, because those give different answers and an assessment driven by reputational exposure will systematically miss harms to people with no voice. Second, look where your leverage is lowest: the most severe impacts are typically furthest away, among people you have never met, in tiers you cannot name. For Meridian that is the seasonal agricultural labour force and the unknown tier behind the spot-market tomato paste. Third, expect to use proxies, and name them: worker organisations, credible local civil society, sector assessments, academic research."

**[Slide 9, 6:30-7:46]**
"On using the tool, six rules. Read the ambition before answering the criteria. Answer from evidence, not belief, and note where the evidence sits for every yes; a yes you cannot evidence is an in-progress. Treat in-progress as a real answer with an owner and a date, because in-progress with neither is a no wearing a better suit. Do not aggregate into a single social score and celebrate it: the goals are not commensurable and a severe failure on one cannot be offset by excellence on another, which is the break-even logic from Module 2. Have somebody from HR or operations complete it independently without comparing notes, because the divergences are the most informative output the exercise produces. And add one outcome indicator per material goal, because the tool measures your management system, not reality. One last caution: this assessment covers your own operations well and your value chain barely at all, and for most companies the severe social risks are in the value chain. So the honest output includes a clear statement of what it did not look at. Next, and last: measuring resilience, where there is no tonne of carbon to count."

### Slide Deck Specification: Module 7 (Family A prompts, no text in image)

| # | Slide title | On-slide text (max ~25 words) | Image prompt (append to STYLE PREFIX A) |
|---|-------------|-------------------------------|------------------------------------------|
| 1 | Module 7: Measuring Impact on People | Course: Impact Measurement. Module 7 of 8. No universal unit, and that is structural. | "A factory floor at shift change with workers in protective equipment talking, a supervisor with a tablet nearby, ordinary working life rather than a posed scene." |
| 2 | A Zero Is a Question | Zero grievances can mean a healthy workplace or a mechanism nobody trusts. | "An empty suggestion box mounted on a wall in a corridor, slightly dusty, people walking past it without stopping." |
| 3 | Seven Goals, Three Layers | Ambition. Action. Assessment. Read them in that order. | "Three stacked clear trays on a desk, the top one full of handwritten notes, the middle with printed procedures, the bottom with a completed checklist." |
| 4 | More Specific Than You Expect | 40 hours. Three weeks' leave. 14 weeks at two thirds pay. Excluding overtime. | "A payroll document and an employment contract side by side on a desk, specific lines highlighted, a calculator and a reference guide nearby." |
| 5 | Policy Is Not Protection | Virtually every company found with serious labour abuses had a supplier code of conduct. | "A bound code of conduct document on a shelf, visibly unopened, with a working site visible through a window behind it." |
| 6 | Three Rungs | Policy: intentions. Practice: your system. Outcome: reality. | "A three-rung step ladder standing open in a warehouse, a person on the top step reaching for something on a high shelf." |
| 7 | The Most Informative Question | "Could you raise a concern without negative consequences?" Ask it anonymously. | "A worker completing an anonymous survey on a tablet in a quiet break area, no supervisor present, privacy evident." |
| 8 | Severity Dominates | Unlikely does not mean immaterial. Prioritise harm to people, not exposure to you. | "A seasonal harvesting crew working in a field at distance, seen from the edge of the field, individuals not identifiable, matter-of-fact framing." |
| 9 | What the Tool Did Not Look At | It covers your operations well and your value chain barely at all. | "A map on a wall with the local area in sharp detail and the wider region faded and partly unmarked, a hand resting on the faded portion." |

## 8.4 Quiz: Module 7 (answer key included)

**Q1. A company reports zero grievances raised through its employee concerns mechanism. How should this be interpreted?**
A. As strong evidence of a healthy workplace
B. As ambiguous, since it may indicate either an absence of problems or a mechanism nobody trusts ✔
C. As a reporting error, since some grievances always occur
D. As evidence that the mechanism is working as designed
*Feedback: In environmental measurement a zero usually means zero. In social measurement a zero is a question. Zero reported grievances is consistent with a healthy workplace and equally consistent with a channel that is inaccessible, not confidential, or not trusted to protect people from reprisal. The assessment criteria for the concerns mechanism exist precisely to distinguish these: accessibility, confidentiality, protection from reprisal, and whether users are asked for feedback.*

**Q2. Which of these is an outcome indicator rather than a policy or practice indicator?**
A. An anti-discrimination policy exists and is accessible to all employees
B. 94% of employees completed anti-discrimination training this year
C. Gender pay gap by grade ✔
D. A confidential reporting mechanism has been established
*Feedback: Options A and D are policy indicators: they tell you about your intentions. Option B is a practice indicator: it tells you your management system is operating. Option C describes what is actually happening to people. Most corporate social reporting consists of rungs one and two presented as though it were rung three. The discipline is at least one outcome indicator per material social topic. Note the specification "by grade": an aggregate gender pay gap conceals occupational segregation.*

**Q3. In assessing living wage compliance, which elements must be excluded from the calculation?**
A. Benefits such as free healthcare or meals
B. Net salary figures
C. Overtime pay, productivity bonuses and allowances ✔
D. Regional cost-of-living adjustments
*Feedback: The assessment requires that overtime pay and productivity bonuses and allowances are excluded, because a wage that only reaches the living wage threshold through overtime is not a living wage for standard hours. Benefits that help workers meet basic needs, such as free healthcare or meals, are assessed as a separate positive criterion. Both gross and net salary are assessed against the benchmark, which should come from a credible third party, be region-specific and be kept updated.*

**Q4. A company identifies a low-probability risk of forced labour three tiers down its supply chain. How should this be prioritised?**
A. As low priority, because the likelihood is low
B. As high priority, because severity is dominant in assessing salience, so an unlikely risk of severe harm remains salient ✔
C. As out of scope, because the company has no direct relationship with tier 3
D. As a reputational risk to be managed by communications
*Feedback: Salience is judged on severity and likelihood with severity dominant. A low-probability risk of forced labour does not become immaterial because it is unlikely. Note also the related points: the most severe human rights impacts in a value chain are typically furthest from the company, among people it has never met; prioritising by exposure to the company rather than severity to people systematically misses harms to those with no voice; and where affected workers cannot be reached, a named legitimate proxy is required rather than silence.*

**Q5. Why does the module advise against aggregating the seven social goals into a single composite score?**
A. Because the goals have different numbers of criteria
B. Because scoring is subjective
C. Because the goals are not commensurable, and a severe failure on one cannot be offset by excellence on another ✔
D. Because composite scores cannot be externally assured
*Feedback: This is the break-even logic from Module 2 applied to social performance. A company failing on living wage cannot net that against strong product communications, because avoiding harm is a threshold rather than a point on a scale. A composite score invites exactly that netting and obscures the failure. Report goal by goal. Related guidance: treat "in progress" as a real answer only if it carries an owner and a date, and have a colleague from HR or operations complete the assessment independently, since the divergences are the most informative output.*

## 8.5 Exercise 7: Your Social Goals Self-Assessment (Impact Measurement Workbook, artefact #7)

**Goal:** Complete a structured social self-assessment, identify the gaps honestly, and design at least one outcome-level indicator. Time: 3 hours plus the independent second assessment. Model answer provided for Meridian Foods.

**Instructions:**

1. **Read the Ambition for all seven goals before answering anything.** Record, in one sentence per goal, what good would look like at your organisation specifically.
2. **Complete the assessment in the platform tool.** All criteria, all seven goals, answered yes, no or in progress. Use the "need help" flag where you genuinely do not know, and note that "do not know" is distinct from "no" and more actionable.
3. **Evidence every yes.** For each affirmative answer, record where the evidence sits: the document, the system, the dataset, the person who holds it. Any "yes" you cannot evidence must be downgraded to "in progress".
4. **Date and own every "in progress".** Name the owner by role and the target date. Unowned, undated entries should be recorded as "no".
5. **Arrange an independent second assessment.** Ask a colleague in HR, operations or a works council to complete the same assessment without seeing your answers. Then compare and record every divergence, with a one-line note on which answer you think is right and why. The divergences are the most valuable output of this exercise and reviewers should check that they have been recorded rather than reconciled away.
6. **Produce a prioritised gap list.** Order the gaps by severity of the potential harm to people, not by ease of fixing. Note separately which gaps are quick to close, because that is a useful second list and must not be allowed to become the first one.
7. **Run the salience assessment.** Identify your three most salient human rights issues, judged on severity to people with severity dominant over likelihood. For each: where in the value web it sits, which affected stakeholder group, and your evidence or the named proxy you relied on. At least one of the three should be in your value chain rather than your own operations; if none is, say why not.
8. **Design one outcome indicator.** For your highest-priority material social topic, design a rung-three indicator. Full specification: definition, data source, collection method, frequency, owner, and an honest note on what it will not tell you. The living wage share, gender pay gap by grade and anonymous concern-raising confidence indicators in section 7 are all legitimate starting points.
9. **Map to the SDGs, defensibly.** Identify the SDGs you will claim. For each, name the specific numbered target, name the indicator that moves with your contribution, and confirm you are willing to report it annually including in bad years. Remove any SDG failing one of the three tests, and record what you removed.
10. **Write the limitations statement.** What did this assessment not look at? Name the parts of your value chain and the stakeholder groups not covered, and the single thing you would most want to assess next.

**Deliverable:** 4-page "Social Goals Self-Assessment" including the completed assessment, the evidence register, the divergence log, the prioritised gap list, the salience assessment, one fully specified outcome indicator, the SDG mapping and the limitations statement. Templates: VISUAL 2 for the goal structure, VISUAL 3 as the salience grid, VISUAL 4 for indicator classification.

**Reviewer rubric:** ambition recorded in the organisation's own terms for all seven goals ✓ | full assessment completed with no unanswered criteria ✓ | every "yes" evidenced with a location ✓ | every "in progress" owned and dated ✓ | independent second assessment obtained and divergences recorded, not reconciled away ✓ | gap list ordered by severity of harm, with the quick-wins list kept separate ✓ | three salient human rights issues identified, at least one in the value chain, each with evidence or a named proxy ✓ | one outcome indicator fully specified including what it will not tell you ✓ | SDG claims pass all three tests, with removals recorded ✓ | limitations statement names uncovered value chain parts and stakeholder groups ✓ | no composite score presented ✓

**Model answer note for the build team:** the Meridian version should show (a) strong performance on own-operations health and safety and on employee concerns at the Dutch site, weaker at the two Spanish sites; (b) a significant divergence between the sustainability team's assessment and the HR assessment on whether flexible working is genuinely available to shift staff, recorded rather than resolved; (c) three salient human rights issues led by seasonal agricultural labour conditions among contracted growers, with the named proxy being a regional agricultural workers' organisation and a published sector assessment; (d) an outcome indicator of share of own workers paid at or above the regional living wage benchmark, gross and net, with the honest note that it covers only direct employees and so misses the agency and seasonal workforce entirely, which is where the risk is concentrated; (e) SDG 8 retained with target 8.8 named and an indicator attached, and four other SDG icons removed from the current report, recorded as such; and (f) a limitations statement naming the unknown tier 2 behind spot-market tomato paste for the fourth time in the workbook, now as a social as well as an environmental gap.

---

# PART 9: MODULE 8, ADAPTATION, RESILIENCE AND NATURE

**Module duration:** ~3 hours | **Prerequisites:** Modules 1 to 7 | **Platform tool:** Adaptation and resilience tool

> **Build note for Claude Code.** This module draws on the *Adaptation & Resilience Impact: A measurement framework for investors* paper and the *A&R Validation* deck. One substantial translation is required: the ARIC paper is written for **investors assessing a portfolio**, and the learner here is a **company assessing itself and its value chain**. Convert throughout: "investment" becomes "activity, site, product or supplier relationship"; "investee" becomes "business unit or supplier"; "portfolio" becomes "operations and value chain"; "at exit" becomes "at review". The conceptual content transfers almost without loss, and the "enabling versus adapted" distinction in section 4 is, if anything, more useful to a company than to an investor.
>
> **Reconcile the capacity frameworks honestly.** The ARIC paper gives three resilience dimensions (absorptive, adaptive, transformative). The A&R Validation deck gives four (anticipatory, absorptive, adaptive, transformative). Section 3 teaches four and explains the discrepancy rather than silently picking one. This is good practice and good teaching.
>
> Section 9 on nature is a short orientation only, consistent with the course's scope. Do not expand it into a nature module.

**Learning objectives.** After this module you can: (1) explain why adaptation and resilience impact resists measurement and what to do instead; (2) describe physical climate risk in terms of hazard, exposure and vulnerability, and trace the cascade from hazard to secondary impact; (3) classify resilience capacities; (4) distinguish enabling from adapted activity and explain why the distinction changes your metrics; (5) build a Climate Causality Framework; (6) apply the Five Dimensions of Impact to an adaptation claim; (7) select A&R metrics covering scale, depth and duration across people, planet and economy; (8) assess maladaptation risk; (9) place TNFD and SBTN in the nature landscape.

## 9.1 Reading Content

### 1. The measurement problem, stated plainly

Modules 5 and 6 had a tonne of CO2. Module 7 had no universal unit but did at least have countable people. Adaptation and resilience has neither, and the reasons are instructive because they are the same reasons the whole field is immature.

**You are measuring losses that did not happen.** The value of an adaptation measure is the damage avoided, which means measuring a counterfactual rather than an observation. Module 4 prepared you for this; here it is unavoidable rather than occasional.

**Benefits are lumpy in time.** A drainage upgrade, a drought-tolerant variety or a parametric insurance policy may deliver nothing measurable for four years and everything in year five. Annual reporting cycles handle this badly.

**Value is radically context-dependent.** The same intervention is worth very different amounts in two neighbouring catchments. There is no portable factor table, and there never will be, because the whole point is local exposure.

**And there is no agreed unit.** Where climate mitigation finance is relatively well understood and easy to measure against, the same is not yet true of adaptation. That asymmetry is explicitly the reason the ARIC framework exists.

**Key Idea.** The response is not to wait for a better unit. It is to use a structured framework, be explicit about your counterfactual, and combine a small number of collectable metrics across scale, depth and duration. Sections 5 to 7 are that method.

### 2. Physical climate risk: three determinants

Everything in this module starts from the risk context. The Intergovernmental Panel on Climate Change (IPCC) identifies three determinants of physical climate risk, and you need all three because any one alone is insufficient.

| Determinant | Definition | Meridian example |
|---|---|---|
| **Hazard** | The potential occurrence of a natural or human-induced physical climate event, trend or impact that may cause loss of life, injury or other health impacts, as well as damage and loss to property, infrastructure, livelihoods, service provision, ecosystems and environmental resources | Declining and more variable rainfall, and rising heat extremes, in south-eastern Spain |
| **Exposure** | The presence of people, livelihoods, species or ecosystems, environmental functions, services and resources, infrastructure, or economic, social or cultural assets in places and settings that could be adversely affected | Two manufacturing sites, 40 contracted growers, the irrigated hectares supplying them, and the workforce at those sites |
| **Vulnerability** | The propensity or predisposition to be adversely affected, encompassing sensitivity or susceptibility to harm and lack of capacity to cope and adapt | Growers on annual contracts with thin margins, no crop insurance and no alternative water source; a factory with no secondary supply |

**Key Idea.** A hazard without exposure is a weather report. Exposure without vulnerability is manageable. It is the combination of all three that produces risk, and the three have different owners inside a company: hazard belongs to climate science, exposure belongs to operations and procurement, vulnerability belongs to whoever can change contracts, capital allocation and supply strategy. That is why physical risk assessment that lives only in the sustainability team never changes anything.

**The cascade.** Hazards do not reach you directly; they reach you through two layers. Intensifying hazards produce primary impacts, which produce secondary impacts, and it is usually the secondary layer that shows up in your accounts.

| Layer | Examples |
|---|---|
| **Intensifying hazards** | Rainfall variability, drought, heat extremes, wildfires, storms, floods, sea-level rise |
| **Primary impacts** | Water stress and rising demand; heat stress on plants, animals, people and infrastructure; falling agricultural yields; pests and diseases; forest and ecosystem loss; damage to agriculture and infrastructure; transport and communications disruption; shifts in ecological ranges; loss of settlements; erosion, flooding and salinisation |
| **Secondary impacts** | Increased costs; pressure on incomes and livelihoods; supply chain disruption; food prices and insecurity; increased poverty; worsening health; migration; insecurity |

[VISUAL 1: Hazard, exposure, vulnerability and the cascade]

**In practice.** Most companies first notice climate change as a secondary impact appearing in a commercial variance: an input price spike, a harvest shortfall, a delivery failure. By then the hazard has passed through two layers and is unrecognisable as climate. Working the cascade backwards from a cost line you already have is often the most persuasive way to open this topic with a finance colleague.

### 3. Resilience capacities

Resilience can be understood as capacities that differ in the intensity of change they involve. The frameworks in your source material differ on how many there are, and it is worth knowing why.

| Capacity | Definition | Example |
|---|---|---|
| **Anticipatory** | The ability to foresee and act in advance of a hazard. *Definition supplied by this course: the source names the capacity without defining it* | Seasonal forecasts informing planting dates; early warning systems |
| **Absorptive** | A low level of change: the ability to cope with changing climate conditions | Savings; parametric insurance; buffer stocks; drainage that accommodates floodwater |
| **Adaptive** | A medium level of change: the ability to adjust incrementally and flexibly in anticipation of, or in response to, changing climate conditions | Early warning systems, capacity building, adapted practices, water storage, changed varieties |
| **Transformative** | A high level of change: the ability to make fundamental and structural changes in response to experienced or anticipated change | New infrastructure enabling alternative water sources; wholesale shifts to different agricultural production systems, such as growing different crops |

[VISUAL 2: Resilience capacities]

**On the discrepancy, because you will meet both versions.** The widely cited three-capacity formulation runs absorptive, adaptive, transformative, arranged along a spectrum from stability through flexibility to change. Some practitioner frameworks add **anticipatory** capacity at the front, on the grounds that foresight is a distinct capability requiring distinct investment, and that forecasting and early warning products do not fit comfortably inside "absorptive". Both are defensible. Use four when you are classifying products and services, because anticipatory offerings are a real and distinct commercial category. Use three when you are aligning with investor or development finance frameworks, which mostly use three. Say which you are using.

**Why this classification earns its place.** It tells you what kind of metric to look for. Anticipatory capacity is measured by whether a decision changed, which is a behavioural question. Absorptive capacity is measured by function maintained under stress. Adaptive capacity is measured by adjustment achieved. Transformative capacity is measured by whether the system is now different. Four capacities, four quite different measurement problems.

### 4. Enabling and adapted: the distinction that organises everything

This is the most useful idea in the ARIC framework, and it transfers to a corporate context better than almost anything else in the paper.

There are two ways an activity can confer adaptation and resilience benefit:

**Adapted.** The activity is itself made climate-resilient through effective management of physical climate risks, but does not necessarily make anyone else more resilient.
*Meridian example:* installing secondary water storage at the Murcia site so production continues through an allocation restriction. Meridian is more resilient. Nobody else is.

**Enabling.** In addition to being adapted itself, the activity makes other people, businesses, natural or physical assets more climate-resilient by providing adaptation and resilience solutions such as technologies, products or services.
*Meridian example:* the grower water-efficiency programme, which makes 40 independent businesses more able to withstand a dry season. Those growers are more resilient whether or not they keep supplying Meridian.

**Key Idea: most real activities are both, and the split matters for your metrics.** The ARIC framework gives the canonical example: an investment in a company developing cereal crop seeds had an *adapted* component financing a grain drying unit to minimise losses from changed precipitation patterns leading to severe flooding, and an *enabling* component financing expansion of crop breeding programmes to develop climate-smart maize varieties benefiting other growers. One activity, two kinds of benefit, two different measurement questions.

[VISUAL 3: Enabling and adapted]

**Why the distinction changes your metrics.** Adapted activity is measured by your own continuity: production maintained, assets protected, losses avoided to you. Enabling activity is measured by someone else's resilience: people supported, hectares improved, solutions adopted. Reporting enabling metrics for what is actually adapted activity is a recognisable form of overstatement, and the reverse understates genuine contribution. Classify before you measure.

**And there is a systems point worth carrying.** Resilient infrastructure operates at three levels: resilient assets, which are less costly to maintain and repair; resilient services, where an interconnected network provides reliable service before, during and after a disaster; and resilient users, where people and economies can cope with disruption. An activity can be adapted at asset level and enabling at service and user level. Meridian's chilled distribution fleet is a small example: hardened against heat, it keeps retailers supplied, which keeps food available.

### 5. The conceptual model

The assessment runs bottom-up through four layers.

| Layer | What you establish |
|---|---|
| **4. Impact** | Increased resilience of **people**, **planet** or the **economy** |
| **3. Outcomes** | A selection of aggregable A&R outcome metrics measuring the contribution to impact |
| **2. Activities** | Characterisation as adapted or enabling, and determination of the impact pathway |
| **1. Physical climate risk context** | Boundaries of assessment and the physical climate risk context |

Read it from the bottom. You start by defining the boundary and the risk context, characterise the activity, set out a credible impact pathway from outputs to outcomes, and then evaluate how those outcomes contribute to the resilience of people, planet or economy.

**The three aspects of impact.** This is the "who" dimension in A&R form:

- **People.** Individuals, households and communities supported to be more resilient to climate change impacts.
- **Planet.** Natural systems such as habitats, ecosystems and biodiversity protected in ways that make them more resilient.
- **Economy.** Economic activity conducted in ways that are more resilient, including climate-resilient physical assets and climate-resilient businesses.

An activity may deliver more than one. The framework's example: a food processing platform linking producers with technology and market access to reduce post-harvest losses delivered impact across people, through the number of people supported to be more climate resilient, and economy, through increased producer revenues and the economic value of avoided post-harvest losses.

### 6. The Climate Causality Framework

The practical tool for deriving adaptation activity from risk. Three columns, filled left to right.

| Climate hazard | Impacts of hazard | Adaptation and resilience innovation |
|---|---|---|
| Droughts and floods | Reduced water availability and destruction; lower crop yields; loss of livestock | *Climate adaptation intelligence:* data management and operations, including geo-information and mobile learning tools |
| Extreme weather events: storms, floods, heat stress | Loss of crops; loss of livestock; destruction of infrastructure | *Climate adaptation intelligence:* decision support tools, including weather forecasting services and software |
| Temperature increase | Certain crops grow less well; higher post-harvest losses; food insecurity | *Climate adaptation products and services:* physical climate risk management, such as soil health management tools; and physical climate risk transfer, such as crop insurance |

[VISUAL 4: The Climate Causality Framework]

**The order is not negotiable.** Hazard first, then impacts, then innovation. Filling the third column first, which is what happens when a company starts from a solution it already has, produces a plausible-looking chain that was never derived from the risk and does not survive scrutiny.

**Two families emerge in the third column, and the categorisation is useful:**

- **Climate adaptation intelligence:** data management and operational tools, and decision support tools.
- **Climate adaptation products and services:** physical climate risk management, and physical climate risk transfer.

Note that products, services and climate intelligence overlap and are frequently combined. Soil or crop monitoring systems bundled with advisory services. Data platforms sold with software subscriptions. Seed bundled with insurance against germination failure. The boundary between product and service is rarely clean.

**Why a corporate practitioner should care.** The framework was designed for characterising a venture, and it works just as well on a company's own activity portfolio. Run it on Meridian and the third column populates with the grower water programme, secondary storage at Murcia, a diversified sourcing strategy, and potentially a crop insurance arrangement with contracted growers. That is an adaptation portfolio, derived from risk rather than from enthusiasm.

### 7. The Five Dimensions, applied to adaptation

The spine, worked through one more time, and this is where it pays off most completely because the ARIC framework is explicitly built on it.

**What.** Start from the physical climate risk context: the hazards, exposure and vulnerability within your boundary. Then characterise the activity as adapted or enabling. Use authoritative external sources for hazard information rather than your own assumptions: IPCC reports and other authoritative sources for hazards and vulnerabilities by sector and region, and **Nationally Determined Contributions (NDCs) and National Adaptation Plans (NAPs)** to identify the climate resilience priorities and solutions relevant to a specific country, including downscaled regional information. These are free, public, and most companies have never opened them.

**Who.** People, planet or economy, and how vulnerable they were to begin with. The Module 4 rule about underserved populations applies with particular force: improving resilience for a well-capitalised commercial grower is a smaller impact than the same improvement for a smallholder with no insurance and no alternative water source.

**How much.** Three sub-dimensions, and the framework is specific about each:

| Sub-dimension | What it measures | Measured with |
|---|---|---|
| **Scale** | The extent of the system boundary within which climate vulnerability is reduced | Output-level metrics: number of people trained in climate-smart agricultural techniques; hectares fitted with efficient irrigation equipment |
| **Depth** | The extent of the reduction in climate vulnerability | Outcome-level metrics: number of farmers maintaining income levels during droughts; increased crop production per unit of water used |
| **Duration** | The length of time over which the outcome is experienced | Metrics measurable over a reasonable time horizon. Output metrics suit shorter frames; outcome metrics generally require longer |

And how scale and depth differ across the three aspects:

| Aspect | Assessing scale | Assessing depth |
|---|---|---|
| **People** | People-based metrics, often at output level, such as number of people given access to flood risk awareness training | The degree to which people are made more resilient, using outcome metrics such as number of people able to avoid income losses during flood events |
| **Planet** | More specific output metrics, such as hectares of protected habitat | Usually requires bespoke assessment, because climate impacts on different natural systems are highly context-specific |
| **Economy** | Scale and depth may be conflated through value-based metrics | Value-based metrics such as avoided climate-related losses per year in currency terms |

[VISUAL 5: Scale, depth and duration across people, planet and economy]

**Contribution.** The counterfactual, exactly as in Module 4. Assess against a "without the activity" counterfactual, supported by a credible baseline, and choose between a current baseline representing observable present-day conditions and a future baseline based on projected future conditions. The port drainage example in Module 4 was drawn from this framework; refer learners back to it rather than repeating it. One addition here: where you cannot construct a counterfactual yourself, external analysis and academic partnerships are a legitimate route, and saying "we commissioned this" is stronger than asserting it.

**Risk.** In adaptation, impact risk has a specific and serious name.

### 8. Maladaptation

> **Maladaptation** is actions that may lead to increased risk of adverse climate-related outcomes, including through increased greenhouse gas emissions, increased or shifted vulnerability to climate change, more inequitable outcomes, or diminished welfare, now or in the future. Most often, maladaptation is an unintended consequence.

Or, in the operational phrasing from the validation material: the implementation of policies, strategies or technologies that may have unintended negative consequences or fail to address climate impacts effectively, leading to wasted resources, increased vulnerability and the worsening of existing problems.

**The four ways it manifests.**

1. **Redistribution, reallocation or creation of new vulnerability.** The risk moves rather than reducing. The canonical example: strengthening riverside flood defences to protect a factory, where the defences increase flood risk for downstream communities whose needs were never considered.
2. **Damage to ecosystems.** An adaptation measure that degrades the natural systems providing the underlying resilience.
3. **Increased greenhouse gas emissions.** Adapting in a way that worsens the cause. Mechanical cooling is the everyday example.
4. **Resource depletion.** *This fourth category is this course's addition.* The source material names three ways maladaptation manifests: redistribution or creation of new vulnerability, damage to ecosystems, and increased greenhouse gas emissions. Resource depletion is constructed here from the ARIC paper's own worked example, which it presents as an illustration rather than a category, and which sits exactly on Meridian's territory: solar-powered irrigation pumps, which benefit some users through low-cost water abstraction but may increase overall water scarcity risk through excessive groundwater abstraction that reduces availability for others. It is separated out because for corporate practitioners in water-exposed sectors it is the most common failure mode, and burying it inside "shifted vulnerability" makes it easy to miss.

**And a fifth point that is about you rather than the intervention.** Declaring something maladaptive is an exercise of power and politics. Whoever gets to apply the label decides whose vulnerability counts. A company assessing its own adaptation measures as beneficial, using its own criteria, with no input from the people whose risk may have shifted, has not assessed maladaptation. It has assessed its own opinion.

**Caution: this is where adaptation measurement becomes genuinely dangerous to get wrong.** An adaptation measure shown to have increased someone else's vulnerability is worse than no measure: it consumed resources, created a false sense of security, and harmed a third party who had no say. Assess maladaptation at design stage, with the affected parties identified by name, and record who bears the residual risk.

**In practice, the four questions to ask of any adaptation measure before you commit:** Does it deplete a resource that the same or neighbouring users depend on over a longer horizon? Does it move risk to another group, place or time? Does it create a new risk that did not previously exist? Does it increase emissions? And then: who bears the downside, and have you spoken to them?

### 9. A worked validation example

The source material includes a complete adaptation and resilience validation for a Tanzanian company, and it is the single best worked example in the entire source set. Reproduce it in full as a case study, because it shows what a finished A&R characterisation actually looks like.

**LIMA Africa** (Tanzania, sub-Saharan African focus, B2B and B2C). Offers smallholder farmers an affordable alternative protein feed ingredient derived from black soldier fly larvae, and an organic fertiliser that lowers production costs and increases profitability while improving soil conditions and productivity, so that farmers become more resilient to climate variability and reduce their financial and crop losses. Simultaneously addresses organic waste pollution.

*Climate causality framework.* Hazards: land degradation, biodiversity loss, lack of food security. Impacts of hazard: unproductive degraded soil, farmers' livelihoods at risk. Adaptation innovation: the alternative protein feed and the organic fertiliser, as above.

*Resilience capacity.* The validation statement identifies **adaptive capacity**, defined as the ability of systems, institutions and humans to adjust to potential damage, take advantage of opportunities, or respond to consequences.

*Characterisation.* The validation concludes the innovation is equally an adaptation and resilience innovation as it is a mitigation innovation, and documents both. The mitigation benefits: the fertiliser substitutes for conventional fertiliser usually produced from petrochemical feedstocks, avoiding emissions; and the larvae-derived protein replaces protein that would otherwise come from fish or soy, with soy production considerably more emissions-intensive than digestion of organic waste by larvae.

*Metrics, with the Five Dimensions visible.* Projected direct benefit to 2,000 farmers in the assessment year, of whom 1,200 are women, constituting 60% of beneficiaries, derived from a credit financing scheme for farmers' associations with 60% female participation. Over 1,500 customers served since founding. Projection of 21 tonnes of fish stock brought under sustainable management, on the stated basis that one tonne of black soldier fly larvae sold conserves 2.5 tonnes of fish otherwise harvested for animal feed. Product units of one tonne of organic fertiliser and one tonne of larvae; 24 tonnes sold in the prior year, comprising 18 tonnes of fertiliser and 6 tonnes of larvae; a projected increase of at least 40% to 36 tonnes.

*Validation process.* The validation ran through six dated stages: validation request, first review, feedback call, receipt of revisions, final review, and wrap-up, each recorded with a date and a result. The process also included a training session, educational materials, an online characterisation and assessment tool, and a one-to-one coaching session. Validation involved structured assessment by a team member or an independent external consultant, with a dialogue between the company and the validator so that claims made by the company are verified.

**Three things to draw out for learners.**

First, note the **stated conversion basis**: one tonne of larvae conserves 2.5 tonnes of fish. That single sentence is the contribution dimension made explicit and auditable. Without it the 21-tonne figure is unverifiable; with it a reader can disagree with the ratio rather than with the whole claim. This is the standard to aim for in your own work.

Second, note the **disaggregation by gender** with its derivation stated. "1,200 of 2,000 beneficiaries are women, derived from a credit scheme with 60% female participation" is a "who" answer with its method attached.

Third, note what the validation statement says about its own limits: it acknowledges there may be supplementary information not furnished by the company and not evaluated. A credible assessment states what it did not see.

### 10. Nature: a short orientation

Nature is adjacent to this module and is a separate field with its own emerging architecture. A brief placement, consistent with this course's scope.

Two bodies matter most. The **Taskforce on Nature-related Financial Disclosures (TNFD)** provides an assessment approach known as **LEAP**: Locate your interface with nature, Evaluate your dependencies and impacts, Assess your material risks and opportunities, and Prepare to respond and report. The **Science Based Targets Network (SBTN)** provides methods for setting science-based targets for nature, and TNFD directs companies to SBTN for target setting. Both released updated versions during 2026 and have worked, together with the Nature Positive Initiative, to align definitions, terminology and assessment metrics across assessment, target setting and reporting.

**What a practitioner should take from this.** Nature assessment follows the same logic you have already learned: locate your interface, which is the value web from Module 2; evaluate dependencies and impacts, which is materiality from Module 3; assess risks and opportunities, which is double materiality again; and prepare to respond, which is your Theory of Change and action plan. If you can do Modules 2, 3 and 4, you can run LEAP. The vocabulary is new; the method is not.

**And a note on dependencies, which is the genuinely new idea.** Environmental impact assessment asks what you do to nature. Nature-related assessment adds the reverse question: what do you depend on nature for? Pollination, water regulation, soil fertility, climate regulation, flood buffering. For Meridian these dependencies are existential and entirely unpriced, and the Module 3 observation applies: a dependency that is impact-material today is frequently financially material in a few years.

**For the build team: re-verify this section before each cohort.** Nature frameworks moved substantially during 2026 and the detail above rests partly on secondary commentary.

### 11. Using the adaptation and resilience tool

**What the tool handles.** Climate hazard and impact selection, the Climate Causality Framework canvas, resilience capacity classification, enabling versus adapted characterisation, output clarification, and an initial metric set.

**What you must bring.** Your boundary. A physical climate risk context built from authoritative external sources, not from internal assumption. An honest classification. And a counterfactual.

**Sanity checks.**

1. **Did you fill the causality framework left to right?** If the third column was populated first from activities you already run, redo it from the hazard.
2. **Is your enabling claim genuinely enabling?** Check whether anyone outside your own boundary is measurably more resilient. If not, it is adapted, and should be reported as such.
3. **Do your metrics cover depth and duration, or only scale?** A metric set consisting entirely of people trained and hectares covered measures scale only, which is the commonest weakness in adaptation reporting.
4. **Have you assessed maladaptation, with named affected parties?** Not in the abstract. By name.
5. **Can a reader disagree with your counterfactual without disputing your arithmetic?** If your baseline and conversion assumptions are not stated, they cannot, and your claim is therefore unverifiable.

## 9.2 Concept Visuals: Module 8 (Family B prompts)

**VISUAL 1, Hazard, exposure, vulnerability and the cascade.** Prompt (append to STYLE PREFIX B): "A diagram in two parts. The upper part shows three overlapping circles in a Venn arrangement, labelled 'HAZARD', 'EXPOSURE', 'VULNERABILITY', with the central overlap shaded and labelled 'PHYSICAL CLIMATE RISK'. Beside each circle a small owner label: beside HAZARD 'climate science', beside EXPOSURE 'operations and procurement', beside VULNERABILITY 'contracts, capital, supply strategy'. The lower part shows three stacked horizontal bands with downward arrows between them: the top band labelled 'INTENSIFYING HAZARDS' containing 'Drought', 'Heat extremes', 'Floods', 'Storms', 'Sea-level rise'; the middle band labelled 'PRIMARY IMPACTS' containing 'Water stress', 'Falling yields', 'Infrastructure damage', 'Ecosystem loss'; the bottom band labelled 'SECONDARY IMPACTS' containing 'Increased costs', 'Supply chain disruption', 'Food insecurity', 'Migration'. A note beside the bottom band reads 'where it appears in your accounts'."

**VISUAL 2, Resilience capacities.** Prompt: "A horizontal spectrum bar divided into four segments, coloured from pale sand on the left through teal to deep slate blue on the right. The segments are labelled left to right: 'ANTICIPATORY', 'ABSORPTIVE', 'ADAPTIVE', 'TRANSFORMATIVE'. Beneath each segment a small sub-label: under ANTICIPATORY 'foresee and act in advance', under ABSORPTIVE 'cope with changing conditions', under ADAPTIVE 'adjust incrementally and flexibly', under TRANSFORMATIVE 'make fundamental structural change'. Above the bar, three labels mark the intensity of change: 'Stability' at the left, 'Flexibility' in the middle, 'Change' at the right. A dotted bracket spans the last three segments labelled 'the three-capacity version used by most investor frameworks'. Caption at the bottom: 'Four for classifying products. Three for aligning with finance. Say which.'"

**VISUAL 3, Enabling and adapted.** Prompt: "A diagram with a central rounded rectangle labelled 'YOUR ACTIVITY'. From it, one arrow curves back onto itself, labelled 'ADAPTED: the activity itself is made resilient' with a sub-label 'measured by your own continuity'. A second arrow points outward to three small boxes labelled 'Other businesses', 'People', 'Natural assets', with the arrow labelled 'ENABLING: makes others more resilient' and a sub-label 'measured by someone else's resilience'. A note beneath reads 'Most real activities are both. Classify before you measure.' Caption at the bottom: 'Reporting enabling metrics for adapted activity is overstatement'."

**VISUAL 4, The Climate Causality Framework.** Prompt: "A clean three-column canvas template in landscape format. The column headers read 'CLIMATE HAZARD', 'IMPACTS OF HAZARD', 'ADAPTATION AND RESILIENCE INNOVATION'. Each column contains four large empty rounded rectangles stacked vertically. Large rightward arrows sit between column 1 and 2, and between column 2 and 3. Beneath column 3, two labelled sub-boxes read 'Climate adaptation intelligence: data and operations, decision support' and 'Climate adaptation products and services: risk management, risk transfer'. A narrow full-width strip at the bottom is divided into three labelled boxes: 'Resilience capacity', 'Enabling or adapted', 'People / Planet / Economy'. Caption at the very bottom: 'Fill left to right. Never start in column three.'"

**VISUAL 5, Scale, depth and duration.** Prompt: "A grid diagram with three columns and three rows. The column headers read 'SCALE: how far does it reach?', 'DEPTH: how much vulnerability reduced?', 'DURATION: for how long?'. The row headers read 'PEOPLE', 'PLANET', 'ECONOMY'. The PEOPLE row contains 'People given flood risk training' / 'People able to avoid income loss in floods' / 'Persists beyond the programme?'. The PLANET row contains 'Hectares of protected habitat' / 'Bespoke, highly context-specific' / 'Persists beyond the contract?'. The ECONOMY row contains 'Assets or activities covered' / 'Avoided losses per year in currency' / 'Over the asset lifetime'. A clay-coloured note beneath the SCALE column reads 'Most adaptation reporting stops here'."

## 9.3 Video Script & Slide Deck (Video 8: "Measuring Resilience", target 8:51)

> Production note: narration below is final copy, roughly 1,372 words. Final video of the course; allow the closing passage to breathe.

**[Slide 1, 0:00-0:40]**
"Module 8, the last one. Module 5 had a tonne of carbon dioxide. Module 7 had no universal unit but at least countable people. Adaptation and resilience has neither, and the reasons explain why this field is still immature. You are measuring losses that did not happen. Benefits are lumpy in time, delivering nothing for four years and everything in year five. Value is radically context-dependent, so there is no portable factor table and never will be, because the whole point is local exposure. And there is no agreed unit: where mitigation finance is well understood and easy to measure against, adaptation is not."

**[Slide 2, 0:40-1:31]**
"So start from the risk context, which has three determinants and you need all three. Hazard: the potential occurrence of a physical climate event or trend that may cause damage or loss. Exposure: the presence of people, assets, infrastructure or ecosystems in places that could be adversely affected. Vulnerability: the propensity to be adversely affected, including both susceptibility to harm and lack of capacity to cope. A hazard without exposure is a weather report. Exposure without vulnerability is manageable. The combination produces risk. And notice the three have different owners inside your company. Hazard belongs to climate science. Exposure belongs to operations and procurement. Vulnerability belongs to whoever can change contracts, capital allocation and supply strategy. Which is why physical risk assessment that lives only in the sustainability team never changes anything."

**[Slide 3, 1:31-2:19]**
"And hazards do not reach you directly; they reach you through two layers. Intensifying hazards produce primary impacts: water stress, heat stress on plants and people and infrastructure, falling yields, pests, infrastructure damage, ecological range shifts, erosion, salinisation. Those produce secondary impacts: increased costs, pressure on livelihoods, supply chain disruption, food prices, migration. And it is almost always the secondary layer that shows up in your accounts. Most companies first notice climate change as a commercial variance: an input price spike, a harvest shortfall, a delivery failure. By then the hazard has passed through two layers and is unrecognisable as climate. Working that cascade backwards from a cost line you already have is often the most persuasive way to open this subject with finance."

**[Slide 4, 2:19-3:13]**
"Resilience is best understood as capacities differing in the intensity of change involved. Anticipatory: foreseeing and acting in advance, so forecasts and early warning. Absorptive: a low level of change, the ability to cope, so savings, parametric insurance, buffer stocks, drainage that accommodates floodwater. Adaptive: a medium level, adjusting incrementally and flexibly, so water storage, changed varieties, adapted practices. Transformative: a high level, fundamental and structural, so new infrastructure enabling alternative water sources, or shifting wholesale to different crops. One honest note: your source frameworks disagree on whether there are three or four. The widely cited investor version runs absorptive, adaptive, transformative. Some practitioner frameworks add anticipatory at the front, because foresight is a genuinely distinct capability and forecasting products do not sit comfortably inside absorptive. Both defensible. Use four when classifying products, three when aligning with finance, and say which."

**[Slide 5, 3:13-4:23]**
"Now the most useful idea here. Two ways an activity can confer resilience benefit. Adapted: the activity is itself made climate-resilient through managing physical climate risks, without necessarily making anyone else more resilient. Meridian installing secondary water storage at Murcia so production continues through an allocation restriction: Meridian is more resilient, nobody else is. Enabling: in addition to being adapted itself, the activity makes other people, businesses or natural assets more resilient by providing solutions. Meridian's grower water programme, making forty independent businesses better able to withstand a dry season, whether or not they keep supplying Meridian. Most real activities are both. The canonical example is an investment in a crop seed company, where the adapted component financed a grain drying unit to cut flood losses, and the enabling component financed crop breeding for climate-smart maize benefiting other growers. One activity, two kinds of benefit, two measurement questions. And it matters, because adapted activity is measured by your own continuity, enabling activity by somebody else's resilience. Report enabling metrics for adapted activity and you are overstating. Classify before you measure."

**[Slide 6, 4:23-5:09]**
"The practical tool is the Climate Causality Framework. Three columns: climate hazard, impacts of that hazard, adaptation and resilience innovation. Filled left to right, and that order is not negotiable, because filling column three first is what happens when a company starts from a solution it already has, and it produces a plausible-looking chain never derived from the risk. Two families emerge in that third column. Climate adaptation intelligence: data management and operational tools, and decision support tools. And climate adaptation products and services: physical climate risk management, and physical climate risk transfer. These overlap constantly. Soil monitoring bundled with advisory. Data platforms with subscriptions. Seed bundled with insurance against germination failure. The product-service boundary is rarely clean."

**[Slide 7, 5:09-6:18]**
"Then run the Five Dimensions, and this is where the spine pays off most completely, because the framework is explicitly built on it. What: the physical climate risk context, and the adapted or enabling characterisation. Use authoritative external sources for hazard information rather than your own assumptions, and specifically the Nationally Determined Contributions and National Adaptation Plans for your countries. They identify climate resilience priorities and solutions for specific national contexts, they are free and public, and most companies have never opened them. Who: people, planet or economy, and how vulnerable they were to begin with. How much, which has three parts and most reporting answers only the first. Scale: the extent of the boundary within which vulnerability is reduced, measured with output metrics like people trained or hectares fitted with efficient irrigation. Depth: the extent of the reduction, measured with outcome metrics like farmers maintaining income through drought, or production per unit of water. And duration: how long it lasts. Contribution: the counterfactual, exactly as in Module 4. And risk, which in adaptation has a specific and serious name."

**[Slide 8, 6:18-7:25]**
"Maladaptation. Actions that may lead to increased risk of adverse climate outcomes, including through increased emissions, increased or shifted vulnerability, more inequitable outcomes or diminished welfare, now or in future. Usually unintended. Four ways it shows up. Redistribution or creation of new vulnerability: strengthening riverside flood defences to protect a factory, where the defences raise flood risk for downstream communities nobody consulted. Damage to ecosystems. Increased emissions, with mechanical cooling the everyday example. And resource depletion, where the framework's own example sits exactly on Meridian's territory: solar irrigation pumps, benefiting some users through low-cost abstraction while increasing overall water scarcity through excessive groundwater extraction that reduces availability for others. And a fifth point, about you rather than the intervention. Declaring something maladaptive is an exercise of power and politics: whoever applies the label decides whose vulnerability counts. A company assessing its own adaptation measures as beneficial, on its own criteria, with no input from the people whose risk may have shifted, has not assessed maladaptation. It has assessed its own opinion."

**[Slide 9, 7:25-8:51]**
"Let me close on the best worked example in your source set. LIMA Africa, in Tanzania: black soldier fly larvae as an affordable alternative protein feed, plus an organic fertiliser, lowering smallholder costs while improving soil and reducing crop losses. Look at what makes its validation credible. It identifies the resilience capacity precisely, adaptive capacity, with the definition attached. It characterises the innovation as equally adaptation and mitigation, and documents both. It disaggregates beneficiaries by gender with the derivation stated: twelve hundred of two thousand are women, from a credit scheme with sixty percent female participation. And then this, which is the thing to copy: it states its conversion basis. One tonne of larvae sold conserves two and a half tonnes of fish otherwise harvested for feed. One sentence, and it turns an unverifiable twenty-one tonne claim into something a reader can audit, because now they can disagree with the ratio rather than the whole claim. That is the standard. And finally, the validation acknowledges there may be information it was not given and did not evaluate. A credible assessment says what it did not see. That is where I will leave you, across all eight modules: measure what matters, state your assumptions, name what you could not see, and make sure somebody uses the number. Go and build your action plan."

### Slide Deck Specification: Module 8 (Family A prompts, no text in image)

| # | Slide title | On-slide text (max ~25 words) | Image prompt (append to STYLE PREFIX A) |
|---|-------------|-------------------------------|------------------------------------------|
| 1 | Module 8: Measuring Resilience | Course: Impact Measurement. Module 8 of 8. Measuring losses that did not happen. | "A dry irrigated field under a hazy sky with a farm building and water storage tank, a technician checking a flow meter, undramatic and factual." |
| 2 | Three Determinants, Three Owners | Hazard: climate science. Exposure: operations. Vulnerability: contracts and capital. | "Three people examining the same site plan from different sides of a table, each with different documents in front of them." |
| 3 | It Arrives as a Cost Line | By the time you see it, the hazard has passed through two layers. | "A finance meeting where a variance report is on screen, a single line highlighted, nobody looking out of the window at the weather." |
| 4 | Four Capacities | Anticipatory. Absorptive. Adaptive. Transformative. | "Four scenes in a row: a person reading a forecast, a full water tank, a reconfigured irrigation layout, an entirely different crop growing." |
| 5 | Adapted or Enabling? | Your own continuity, or somebody else's resilience. Classify before you measure. | "A factory with secondary water storage in the foreground and, in the distance, independent farms with their own new equipment, visually separate." |
| 6 | Three Columns, One Direction | Hazard. Impact. Innovation. Never start in column three. | "A wall-mounted whiteboard with three columns of notes, a hand placing a note in the leftmost column, two columns still sparse." |
| 7 | Read the National Adaptation Plan | Free, public, specific to your countries, and almost never opened. | "A printed national plan document open on a desk beside a regional map, a pencil marking two locations, reading lamp on." |
| 8 | Maladaptation | The risk moves rather than reducing. Who bears the downside, and have you asked them? | "A raised flood wall protecting one building while water pools visibly higher against buildings on the other side, viewed from above." |
| 9 | State Your Conversion Basis | One tonne of larvae conserves 2.5 tonnes of fish. One sentence makes a claim auditable. | "A simple handwritten calculation on a notepad beside a sample container and a product bag, a verifier's clipboard alongside." |

## 9.4 Quiz: Module 8 (answer key included)

**Q1. A manufacturer installs secondary water storage at a site in a water-stressed basin so that production continues through allocation restrictions. How should this be characterised?**
A. Enabling, because it provides an adaptation solution
B. Adapted, because the activity makes itself climate-resilient without necessarily making others more resilient ✔
C. Both enabling and adapted, since all adaptation benefits others
D. Neither, since storage is a standard operational investment
*Feedback: Adapted activity is made climate-resilient through effective management of physical climate risks but does not necessarily increase anyone else's resilience. Enabling activity additionally makes other people, businesses or natural assets more resilient by providing solutions. The distinction determines your metrics: adapted activity is measured by your own continuity, enabling activity by someone else's resilience. Reporting enabling metrics for adapted activity is a recognisable form of overstatement.*

**Q2. Which set of metrics measures depth rather than scale of adaptation impact?**
A. Number of people trained in climate-smart agricultural techniques
B. Hectares of agricultural land fitted with efficient irrigation equipment
C. Number of farmers maintaining income levels during droughts ✔
D. Number of farms reached by the programme
*Feedback: Scale refers to the extent of the system boundary within which vulnerability is reduced, and is measured with output-level metrics such as people trained or hectares fitted. Depth refers to the extent of the reduction in vulnerability, and requires outcome-level metrics such as farmers maintaining income through drought or crop production per unit of water. Most adaptation reporting measures scale only, which is the commonest weakness in the field. Duration, how long the outcome persists, is the third sub-dimension.*

**Q3. A company's subsidised solar irrigation pumps allow contracted growers to abstract groundwater at low cost, improving their drought resilience. Other abstractors in the basin report falling water tables. What has occurred?**
A. A successful enabling adaptation with an unrelated hydrological trend
B. Maladaptation through resource depletion and shifted vulnerability ✔
C. An acceptable trade-off, since the growers' resilience improved
D. A mitigation benefit offsetting an adaptation cost
*Feedback: This is the framework's own worked example. Maladaptation includes increased or shifted vulnerability, and here resilience for some users has been purchased by increasing overall water scarcity risk for others through excessive abstraction. Note the additional point: declaring something maladaptive is an exercise of power, so a company assessing its own measures as beneficial, on its own criteria, without input from those whose risk has shifted, has assessed its opinion rather than the maladaptation.*

**Q4. Why does the module single out the sentence "one tonne of black soldier fly larvae sold conserves 2.5 tonnes of fish otherwise harvested for animal feed"?**
A. Because it demonstrates a large impact
B. Because it states the conversion basis, making the headline claim auditable and allowing a reader to dispute the ratio rather than the whole claim ✔
C. Because it quantifies a mitigation rather than an adaptation benefit
D. Because it establishes the functional unit
*Feedback: Without the stated basis, the headline figure of 21 tonnes of fish stock brought under sustainable management is unverifiable. With it, the claim becomes inspectable: a reader can contest the 2.5 ratio on evidence while accepting the arithmetic. This is the contribution dimension made explicit, and it is the standard to aim for in any impact claim. The same validation statement also disaggregates beneficiaries by gender with its derivation stated, and acknowledges information it was not given and did not evaluate.*

**Q5. Which free public source does the module recommend for establishing the physical climate risk context of a specific country?**
A. Supplier sustainability questionnaires
B. Insurance premium data
C. Nationally Determined Contributions and National Adaptation Plans ✔
D. Industry association benchmarking reports
*Feedback: NDCs and NAPs identify climate resilience priorities and solutions relevant to specific country contexts, including downscaled national or regional information on hazards and vulnerabilities. Alongside IPCC reports and other authoritative sources, they allow a company to build its hazard picture from external evidence rather than internal assumption. They are free, public, country-specific, and most companies have never opened them.*

## 9.5 Exercise 8: Your Adaptation and Resilience Characterisation (Impact Measurement Workbook, artefact #8)

**Goal:** Characterise your organisation's adaptation and resilience position, build a Climate Causality Framework, select metrics across scale, depth and duration, and assess maladaptation risk. Time: 3 hours including tool work. Model answer provided for Meridian Foods.

**Instructions:**

1. **State your boundary** for this assessment, carried from Module 2 and restated in A&R terms: which sites, which value chain tiers, which geographies.
2. **Build the physical climate risk context from external sources.** For your principal geographies, identify the material hazards, citing your sources. Use your country's Nationally Determined Contribution and National Adaptation Plan, plus IPCC or other authoritative regional assessments. Record the citations. Internal assumption is not acceptable here.
3. **Map hazard, exposure and vulnerability separately.** For each material hazard: what is exposed within your boundary, and what makes it vulnerable. Then name the internal owner of each of the three, by role. If vulnerability has no owner, that is your most important finding.
4. **Trace the cascade for your single largest hazard.** Hazard, then primary impacts, then secondary impacts. Then identify which line in your own management accounts the secondary impact already appears in, or would appear in. This step is what makes the topic legible to finance.
5. **Complete the Climate Causality Framework in the tool.** Left to right, hazard first. Populate column three with both existing activities and activities you do not yet undertake. Classify each column-three entry as climate adaptation intelligence or climate adaptation products and services.
6. **Classify resilience capacities.** For each adaptation activity, assign the capacity it delivers. State whether you are using the three-capacity or four-capacity version and why.
7. **Characterise adapted versus enabling,** activity by activity. For every activity you classify as enabling, name who outside your own boundary becomes measurably more resilient. If you cannot name them, reclassify it as adapted.
8. **Identify which aspects of impact apply:** people, planet, economy, or more than one. For each, specify who or what, and how vulnerable they were to begin with.
9. **Select your metric set.** For your two highest-priority adaptation activities, choose metrics covering scale, depth and duration. Depth is the one most likely to be missing; if you cannot find a depth metric, say so and state what data you would need.
10. **Construct the counterfactual.** For your largest claimed benefit, state the baseline, whether it is current or future, the source of any projection, and the strongest objection to it. Reuse the Module 4 method.
11. **Assess maladaptation.** For each adaptation activity, answer all four questions in writing: does it deplete a resource others depend on over a longer horizon; does it move risk to another group, place or time; does it create a new risk; does it increase emissions. Then name, by name, who would bear any residual risk, and state whether you have spoken to them.
12. **State what you could not assess,** and what you would most want to assess next.

**Deliverable:** 4-page "Adaptation and Resilience Characterisation" plus the tool output, in the Impact Measurement Workbook. Templates: VISUAL 1 for the risk context mapping, VISUAL 4 as the causality canvas, VISUAL 5 for the metric selection grid.

**Reviewer rubric:** boundary restated in A&R terms ✓ | hazards sourced from cited external authorities including the relevant NDC or NAP ✓ | hazard, exposure and vulnerability mapped separately, each with a named internal owner ✓ | cascade traced to a specific line in the management accounts ✓ | causality framework filled left to right, with entries classified into the two families ✓ | resilience capacities assigned, with the three-or-four choice declared ✓ | every enabling classification names a specific party outside the boundary, or is reclassified ✓ | impact aspects specified with starting vulnerability ✓ | metric set covers scale, depth and duration, with missing depth metrics declared and data needs stated ✓ | counterfactual stated with baseline type, projection source and strongest objection ✓ | maladaptation assessed against all four questions, with residual risk-bearers named and contact status stated ✓ | limitations statement present ✓

**Model answer note for the build team:** the Meridian version should show (a) hazards cited from the Spanish NAP and a regional IPCC chapter; (b) vulnerability with no internal owner, identified as the key governance finding, since nobody at Meridian currently has authority over grower contract terms, capital allocation and sourcing strategy together; (c) the cascade from rainfall decline through yield loss to the raw material price variance line that the finance team already tracks monthly, which is the hook that got the project funded; (d) a causality framework in which the grower water programme and a proposed crop insurance arrangement are enabling, while secondary storage at Murcia and diversified sourcing are adapted, with one activity initially misclassified as enabling and corrected during the exercise; (e) a depth metric for the grower programme that Meridian cannot currently obtain, namely grower income maintained through a dry season, with the data requirement stated as a term to add at contract renewal; and (f) a maladaptation assessment that identifies Meridian's own proposed borehole at Murcia as carrying genuine depletion risk for neighbouring abstractors, who are named as a user association with whom Meridian has never spoken, recorded honestly as not yet contacted.

---

# PART 10: CAPSTONE AND CROSS-MODULE ASSETS

## 10.1 The Impact Measurement Workbook

The eight exercise artefacts assemble into a single document. Generate a cover page, a contents page, and a one-page summary sheet pulling the headline from each artefact:

| Artefact | Headline to surface on the summary sheet |
|---|---|
| 1. Impact Rationale Brief | The dominant rationale, its named sponsor, and the measurement being discontinued |
| 2. Value Web Impact Map | The boundary statement, and the share of impact outside the control ring |
| 3. Double Materiality Assessment | The material topics list, the threshold, and the single most significant limitation |
| 4. Theory of Change and Indicator Set | The top material topic's impact logic, its fatal assumption, and the target |
| 5. Organisational Footprint Scoping Note | Total by scope, the dominant Scope 3 category and its share, and the three failure modes |
| 6. Comparative LCA and Avoided Impact | The functional unit, the result as a range, and the compliant avoided-impact statement |
| 7. Social Goals Self-Assessment | The three most salient human rights issues, and the one outcome indicator designed |
| 8. Adaptation and Resilience Characterisation | The adapted and enabling split, and the named residual risk-bearer |

Read together, those eight lines are a complete and defensible account of a company's impact position. Instruct learners to treat them as the evidence base for the capstone.

## 10.2 The capstone: the Impact Action Plan

> An **Impact Action Plan** is a document describing the measures an organisation will take to achieve maximum positive impact. It translates knowledge acquired from impact assessment into a roadmap.

That definition comes from the source material, where the plan is the culminating deliverable of a programme. It serves the same purpose here, and it is the answer to the question the whole course has been building toward: now that you know what your impact is, what are you going to do, and how will you know whether it worked?

**The four components.** Keep these exactly, since they are the source structure and they are sound:

| Component | What it requires |
|---|---|
| **Objectives** | Clearly define the overall and specific goals the plan aims to achieve |
| **Actionable strategies** | Define the specific actions required to achieve those objectives |
| **Resource allocation** | Identify the resources needed to execute the plan effectively: financial, human, technological |
| **Indicators** | Define how progress will be measured and evaluated |

**Why it matters, translated for a corporate audience.** The source material lists six reasons the plan is relevant, and five of the six transfer directly: it provides guidance and focus, giving a clear roadmap toward specific impact goals; it supports strategic planning by setting out measurable objectives and actionable strategies; it ensures sustainability considerations are integrated into core operations rather than parallel to them; it differentiates the organisation by demonstrating substantive commitment; and it contributes to the wider goal, benefiting society and the environment as well as the organisation. The sixth, investor appeal, becomes in a corporate context the broader case of investor relations, customer and procurement requirements, and cost of capital.

**Who writes it.** The source is emphatic and correct on this point: the organisation writes its own plan, because nobody knows its needs and its impact potential better than it does. External experts provide guidance and challenge. In a corporate context, add one translation: the sustainability team drafts it, and the functions that must deliver it have to co-own it before it is signed. A plan the operations director sees for the first time at approval is a plan that will not be executed.

**The capstone assignment.**

Produce an Impact Action Plan of 6 to 10 pages, drawing exclusively on the eight workbook artefacts. Required contents:

1. **Scope and boundary.** One paragraph, carried from artefact 2.
2. **The material topics,** carried from artefact 3, with the threshold stated.
3. **Objectives.** Three to five, each tied to a material topic. Each objective must state the change sought, not the activity planned.
4. **Actionable strategies.** For each objective, the specific actions, with the owner by role and the sequence. At least one action must address a structural or driver-level factor rather than an outcome-level one, per Module 2.
5. **Resource allocation.** Financial, human and technological requirements per strategy, with an honest total. A plan with no resource figure is a wish list.
6. **Indicators.** Per objective: at least one outcome indicator and one leading indicator, each fully defined with denominator, source, frequency and owner, carried from artefact 4's method.
7. **Baselines and targets.** Per indicator, with all five target properties from Module 4.
8. **The weak numbers register.** A list of every figure in the plan that you consider unreliable, with the reason and what would strengthen it. This section is mandatory and is the single clearest signal of a competent practitioner.
9. **The maladaptation and unintended consequence check,** covering every proposed action, not only the climate adaptation ones, carried from artefact 8's method.
10. **Governance.** Who approves this, who reports on it, to whom, how often, and when it will be revised.
11. **What we did not assess.** Carried and consolidated from the limitations notes across all eight artefacts.

**Assessment.** The capstone is reviewed against a rubric mirroring the above. Two specific failure conditions should trigger a "revise": a plan containing no resource figures, and a plan whose weak numbers register is empty. An empty register almost always means the exercise was rushed rather than that every figure is solid.

**Build note.** Produce the Meridian Foods Impact Action Plan in full as the worked model, released only after a learner submits their own. It should be visibly imperfect: three objectives rather than five, one objective whose indicator Meridian cannot yet measure, a resource total the Chief Operating Officer has not yet approved, and a weak numbers register with six entries led by the spend-based Scope 3 Category 1 figure. A flawless model answer teaches learners to fake confidence.

## 10.3 Cross-module callbacks to build into the LMS

These are what turn eight modules into one course. Build them as explicit links in the LMS navigation.

- Module 1's **decision test** recurs in every subsequent module as the styled callout "Which decision does this serve?". Make it a consistent visual element.
- Module 1's **impact chain** reappears in Module 7 as the policy, practice, outcome ladder. Link them explicitly; learners rarely spot it unaided.
- Module 2's **value web** is the input to Module 3's long list and Module 8's boundary. Link all three.
- Module 2's **control, influence and interest** rings explain Module 5's supplier data difficulty and Module 7's value chain blind spot. Link them.
- Module 2's **iceberg** returns in Module 4 as the reason a Theory of Change needs a systems view, and in Module 6 as the first LCA limitation. Link all three.
- Module 3's **severity, scale, scope and irremediability** returns in Module 7 as salience. Link them.
- Module 4's **Five Dimensions of Impact** is used in Modules 5, 6, 7, 8 and the capstone. It must be a persistent downloadable resource in the LMS sidebar on every page.
- Module 4's **counterfactual and baseline** method is Module 6's business-as-usual reference and Module 8's contribution dimension. These are the same idea in three vocabularies, and saying so is one of the course's most useful moments.
- Module 5's **data quality hierarchy** explains Module 6's third LCA limitation. Link them.
- The **unknown tier 2 behind the spot-market tomato paste** appears in the Meridian model answers for artefacts 2, 3, 5 and 7, and in the capstone's limitations. Keep it consistent; it is the course's running demonstration that an honest gap, carried forward, is more professional than a gap quietly filled with an estimate.

## 10.4 Glossary (generate as a persistent LMS resource)

Generate a single alphabetised glossary page covering, at minimum: absorptive capacity, actual impact, adapted activity, adaptive capacity, aggregation, ambition, anticipatory capacity, assurance, avoided emissions, baseline, boundary, business-as-usual reference, carbon dioxide equivalent, climate adaptation intelligence, contribution, counterfactual, cradle-to-cradle, cradle-to-gate, cradle-to-grave, CSR, double materiality, duration, ecological footprint, emission factor, enabling activity, ESG, exposure, financial materiality, five dimensions of impact, functional unit, global warming potential, GHG Protocol, hazard, hotspot analysis, impact, impact materiality, impact pathway, indicator, inputs, IRO, ISO standard, lagging indicator, leading indicator, life cycle assessment, living wage, location-based accounting, maladaptation, market-based accounting, materiality threshold, outcome, output, physical climate risk, potential impact, primary data, reference flow, salience, scale, scope 1, scope 2, scope 3, secondary data, sensitivity analysis, severity, SDGs, social assessment, spend-based factor, stakeholder, structural indicator, system condition, theory of change, transformative capacity, vulnerability.

## 10.5 Key references and figures to verify before each cohort

This course cites frameworks rather than statistics, which makes it more durable than the companion courses. The following should nonetheless be re-checked, and three of them were moving at the time of writing.

| Item | As stated in this course | Status |
|---|---|---|
| **GHG Protocol scopes and 15 Scope 3 categories** | Three scopes; eight upstream and seven downstream categories as listed in Module 5 | Stable and in force. Verify against ghgprotocol.org |
| **GHG Protocol and ISO convergence** | Corporate Standard, Scope 2 and 3 guidance and ISO 14064-1 converging into a single co-branded standard; consultation and publication expected over following years; existing standards in force until stated otherwise; separate Land Sector and Removals Standard applying from 2027 | **Moving, and substantially sourced from secondary commentary. Re-verify directly before each cohort** |
| **ISO standards cited** | ISO 14064 (organisational GHG), ISO 14067 (product carbon footprint), ISO 14040 and 14044 (LCA framework and requirements) | Stable, subject to the convergence above |
| **Double materiality method** | Severity from scale, scope and irremediability; likelihood only for potential impacts; actual negative impacts judged on severity alone; financial materiality from magnitude, likelihood and time horizon; no prescribed scale, threshold or matrix | Method stable. Note that the course teaches "take the highest severity dimension, do not average"; some practitioner methodologies average, which this course argues against on substance |
| **UN Guiding Principles, severity and salience** | Salience judged on severity and likelihood with severity dominant | Stable |
| **Avoided emissions guidance** | Reject "Scope 4"; report separately outside the scopes; never netted; cannot support carbon-neutral or net-zero claims; not offsets; conservativeness principle | Guidance updated during 2025. Verify against the current WBCSD publication |
| **Five Dimensions of Impact** | What, Who, How much, Contribution, Risk, from the Impact Management Project, carried forward by Impact Frontiers | Stable |
| **ARIC framework content** | Enabling vs adapted; three resilience capacities; scale, depth, duration; people, planet, economy; conceptual model; impact pathways A, B, C; maladaptation as impact risk | As published April 2024. Stable |
| **Resilience capacities** | Course teaches four (anticipatory, absorptive, adaptive, transformative) and explains that the investor literature commonly uses three | Both in current use. The reconciliation is deliberate |
| **TNFD and SBTN** | TNFD LEAP approach; SBTN for target setting; both updated during 2026 with aligned guidance alongside the Nature Positive Initiative | **Moving, and substantially sourced from secondary commentary. Re-verify before each cohort** |
| **Reporting landscape** | CSRD and ESRS, ISSB IFRS S1 and S2, GRI, TCFD placed by direction of view. Noted that the EU simplified CSRD substantially during 2026, raising the scope threshold and cutting required data points | **Moving. Re-verify. Note that the course deliberately does not teach the detail; a separate reporting course covers it** |
| **Future-Fit Business Benchmark** | Break-Even Goals, Positive Pursuits, system conditions | Attribution added by this course; the source deck reproduced the structure unattributed |
| **Social assessment framework** | Seven goals with Ambition, Action and Assessment criteria as reproduced in Module 7 | As supplied. Reproduced faithfully |
| **LIMA Africa validation** | Figures as recorded in the validation certificate dated September 2024 | **Historical.** Present as a dated case study, not as current company performance |

**Instruction to the build team.** Where a row is marked as moving, the learner-facing content should carry a visible "verified as at" date. Where content rests on secondary commentary, say so in the learner-facing material; this course's own tonal rule requires honesty about soft ground, and applying that rule to itself is the point.

## 10.6 Recommended platform additions

Three observations for the platform team, in priority order.

**1. A materiality assessment module is the highest-value addition.** Modules 1 to 4 are deliberately tool-free because deciding what to measure cannot be automated. But Module 3's exercise is the longest and most structurally demanding in the course, and it is currently supported only by templates. A tool that handled the stakeholder register, the IRO long list, scale definitions, severity and likelihood scoring with the components kept separate, threshold setting with a timestamp, and the resulting material topics list with evidence notes attached would materially improve completion rates on the course's most important exercise. It would also produce a structured, exportable artefact that feeds the other three tools.

**2. Link the three existing tools to the materiality output.** Currently a learner could open the carbon calculator without having done any materiality work, which is precisely the failure mode Module 5 warns about: measuring the wrong things accurately. If the platform can gate or at least prompt, the carbon, LCA and A&R tools should all read the learner's material topics list and ask them to confirm the connection before proceeding.

**3. Impact valuation is the obvious future module, and is not ready.** Monetising impacts so that social and environmental effects can be compared in a single currency is an active field with real institutional work behind it, principally through the Capitals Coalition and the Value Balancing Alliance lineage, and governance has been consolidating. It is also genuinely contested: practitioners disagree about whether a single monetary value per topic is meaningful. This course deliberately does not teach it. If the platform later adds a valuation tool, the course should add a module whose first section is the case against monetisation, because a learner who can only argue for it will misuse it.

## 10.7 Delivery variants

The specification assumes self-paced LMS delivery. Two variants are worth building toward.

**Eight live half-day workshops,** with the reading set as pre-work, the video as the session opener, and the exercise completed in the room with facilitation. Module 3 needs a full day rather than a half, and Module 7's independent second assessment works far better live, because the divergence conversation is the learning.

**A four-session executive version,** pairing modules: 1 with 2, 3 with 4, 5 with 6, 7 with 8. Drop the tool exercises and the capstone, retain the quizzes, and replace each exercise with a 30-minute structured discussion of the Meridian model answer. This version teaches recognition rather than capability, which is the right objective for an audience that will commission this work rather than do it.
