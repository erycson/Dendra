# Dendra website — design brief

Brief for the designer and image generator. The site will then be built as static HTML with Tailwind CSS and served by
GitHub Pages from the public repository `dendra`. All site copy is in English.

## 1. What Dendra is (one paragraph for the designer)

Dendra is a family of two projects:

- **Dendra Foundry** is the *training framework*. It teaches small language models the way a brain learns:
  - it reads new material **once** and answers right away;
  - it **sleeps** to move that memory into the model, while dreaming its own rehearsal so old knowledge is not lost;
  - it keeps each subject in its **own corner** of neurons;
  - it **grows only when needed**;
  - it lets **only the neurons that matter compute**.
- **Dendra Teo** is the *model* trained with Dendra Foundry: a small language model (15–30 M parameters) built to be
  **many characters at once**, like game NPCs that remember, sleep, and pass on what they learn, all from one shared model
  on a single consumer GPU.

Tagline: **"Dendra Foundry trains Dendra Teo."**

Name origin: Dendra = **D**ynamic **E**vent-driven **N**eurons with **D**ream **R**eplay and **A**daptive growth.
Dendrites are the branches of a neuron. The visual language should come from there.

## 2. Visual direction

- **Mood:** scientific but warm. Think research lab notebook meets living organism, not a cold "AI startup" with
  purple gradients.
- **Main motif:** dendrites and neural branches drawn as fine luminous lines that grow, branch and connect. Use them
  in hero art, section dividers and diagram backgrounds.
- **Two sub-brands, one family:**
  - *Foundry*: molten amber/copper on dark graphite. A foundry where neurons are cast. Industrial and precise.
  - *Teo*: soft teal/cyan with warm cream. A living, friendly character. Organic and approachable.
  - *Dendra* (umbrella): deep ink blue, with both accents used together.
- **Light and dark mode.** Both must work. Dark is the default look; light is the "paper notebook".
- **Typography:** a clean geometric sans for headings (e.g. Inter, Space Grotesk), a readable serif or sans for long
  text, and a monospace for numbers and code (e.g. JetBrains Mono).
- **Numbers are heroes:** large, monospaced stat figures with a one-line plain-English caption under each.
- **Honesty is part of the brand:** every results section shows what failed, not only what worked (see section 7).
- **Mobile first:** everything readable at 375 px wide, with no horizontal scroll. Diagrams stack vertically on phones.

## 3. Site map

| Page | Path | Purpose |
|---|---|---|
| Home | `/` | What Dendra is, the two projects, three headline numbers |
| Dendra Foundry | `/foundry/` | The training framework: components, how to use it, status |
| Dendra Teo | `/teo/` | The model: what it is for, NPC world, memory per character |
| How it works | `/how-it-works/` | Illustrated walk-through: day, night, corners, growth, sparse firing |
| Results | `/results/` | Benchmarks and measurements, including failed predictions |
| Roadmap | `/roadmap/` | Status table: done, in progress, planned |
| About | `/about/` | Principles, references, contact, and "the code is private while in development" |

Global header: logo (Dendra mark) · Foundry · Teo · How it works · Results · Roadmap · About · light/dark toggle.
Global footer: "Results are public; source code is private during development." · GitHub link · references link.

## 4. Pages in detail

### 4.1 Home `/`

1. **Hero**
   - Headline: *"Language models that learn like a brain."*
   - Subhead: *"Read once. Sleep on it. Never forget the old. Grow only when needed."*
   - Two buttons: "Dendra Foundry →" and "Meet Dendra Teo →".
   - Image: **IMG-01**.
2. **Two cards side by side**
   - Foundry card: *"The training framework. Teaches small models in one read, consolidates in sleep, keeps every
     subject in its own corner."* Uses image **IMG-02**.
   - Teo card: *"The model. One small network playing thousands of characters that remember, sleep and teach each
     other."* Uses image **IMG-03**.
3. **Three headline numbers** (large stat tiles):
   - **83–91 %**: *taught answers available after a single read, with zero training steps.*
   - **12× fewer**: *training steps than full retraining, while old subjects stay at ~70 % (full retraining: ~74 %).*
   - **100 %**: *of never-taught questions answered "I don't know" instead of a guess.*
4. **"Day and night" strip.** A small 3-step teaser of diagram **DIA-01** (Read → Answer → Sleep), linking to How it works.
5. **Honesty banner:** *"Every number on this site comes with the experiments that failed. See the Results page."*

### 4.2 Dendra Foundry `/foundry/`

1. **Hero:** image **IMG-02**, with the title "Dendra Foundry" and subhead *"Brain-inspired training for small language
   models. Works with any causal PyTorch model."*
2. **Five pillars** (icon + title + 2 lines each; icons **ICO-01..05**):
   - **One-read memory**: *Every example is read once into a sparse side memory. No gradient steps. Answers are
     available within seconds.*
   - **Sleep with dreamed rehearsal**: *At night the memory is moved into the model's weights while the model rehearses
     sentences it dreams itself. No old data is stored.*
   - **Corners**: *Each subject gets its own small group of neurons beside a frozen base. The model's own surprise picks
     the right corner. One subject can be deleted without touching the others.*
   - **Grows only when needed**: *The model is born small. It grows only when it is stuck and cannot fit what it is
     shown. A growth that does not help is rolled back.*
   - **Only what's needed computes**: *Neurons fire only when their signal passes a threshold. Silent neurons are
     skipped. (In progress.)*
3. **Code sample** (dark code block, monospace):
   ```python
   from dendra import Learner
   learner = Learner(model, vocab_size)
   learner.memorize(ids)        # day: one read, no gradient
   learner.logits(prefix_ids)   # answer right away
   learner.sleep(ids)           # night: memory -> weights
   ```
4. **Component table.** Same format as the Roadmap (see 4.6), showing the "Core" group only.
5. **Call to action:** *"Source code is private during development. Results are public."* plus a link to Results.

### 4.3 Dendra Teo `/teo/`

1. **Hero:** image **IMG-03**. Title "Dendra Teo". Subhead *"One small model. Thousands of characters. Each one
   remembers."*
2. **What Teo is for** (3 cards):
   - **NPCs that remember**: *Each character keeps its own memory of what happened, with a timeline, not a shared
     script.*
   - **They sleep and pass it on**: *At night characters consolidate their day. Parents teach children; the clergy
     retell daily life. Culture spreads inside the game world.* (image **IMG-04**)
   - **One model, many minds**: *All characters share one network on a single consumer GPU. Only each character's
     memory is separate.*
3. **Memory per character.** A small table drawn from `docs/CACHE.md` (real measurements, RTX 3090):

   | Memory format | Bytes per position & layer | Long-conversation read speed | Score (trial.compare) |
   |---|---|---|---|
   | bf16 (baseline) | 1,024 | — | 0.9935 |
   | 8-bit | 512 | reference | 0.9933 |
   | 8-bit key + 4-bit value (**default**) | 384 | 1.24–1.30× faster | 0.9938 |
   | 4-bit | 256 | 1.42–1.49× faster | 0.9844 |

   Caption: *"Each character's memory shrinks to 3/8 of the baseline with no loss in score."*
4. **"Teo grows up"**: a curriculum timeline (diagram **DIA-05**): nursery → primary → middle → high school, used as
   an analogy for lesson stages, not biological age.
5. **Status note:** *"Teo is in training. Conversation quality comes first; senses and actions come last."*
   Numbers marked "TBD" are filled in by the Teo team before publishing.

### 4.4 How it works `/how-it-works/`

A long, scroll-driven page. One diagram per section. Text on one side, diagram on the other (stacked on mobile).

| # | Section | Diagram | Text (1–2 sentences) |
|---|---|---|---|
| 1 | Day: one read | DIA-01 | *The model reads a new example once. Its own hidden state becomes an address, and only 8 of 8,192 memory cells fire. The answer is written there, ready immediately.* |
| 2 | Night: sleep and dream | DIA-02 | *During sleep the memory teaches the model's weights. At the same time the model dreams sentences of its own and rehearses them, which protects old knowledge. Then the memory is cleared.* |
| 3 | Corners | DIA-03 | *Each subject lives in its own corner of 256 neurons beside a frozen base. A question is answered by the corner that is least surprised by it. If every corner is surprised, the answer is "I don't know".* |
| 4 | Growing on trial | DIA-04 | *The model starts small. When it is stuck and cannot fit the lesson, it tries a growth: more neurons, one more layer, or a wider pipe. If the loss does not fall, the growth is undone.* |
| 5 | Curriculum | DIA-05 | *Lessons come in order and every old lesson is mixed into the new one. A lesson already known costs zero steps.* |
| 6 | Only the needed neurons fire | DIA-06 | *Each neuron fires only if its signal passes the layer's threshold. Silent neurons are skipped by the GPU kernel and do not learn.* |
| 7 | Serving many characters | DIA-07 | *Every 20 ms all active characters generate their next word together. Contexts that are not speaking wait in RAM or on SSD.* |

### 4.5 Results `/results/`

1. **Intro:** *"Small model, a subject it had never seen, question/answer data, 3 seeds."*
2. **Chart CH-01, "One read vs. retraining"** (grouped bars, one group per method; y = accuracy %):
   - One read, no gradient: 83–91 % (immediate recall of taught answers)
   - After one sleep, new subject (unseen questions): 66–71 %
   - Full retraining on old + new data, new subject: 74–78 %
3. **Chart CH-02, "Old subjects after learning a new one"** (bars):
   - Sleep with dreamed rehearsal: ~70 %
   - Full retraining (reference): ~74 %
   - Sleep without dreams (lesion): 11–17 %
   - Caption: *"Remove the dreams and the model forgets like ordinary fine-tuning."*
4. **Chart CH-03, "Eight subjects in a row"** (line chart, x = subject 1..8, y = first subject's score):
   - Sleep recipe alone: 79 % → 2 %
   - With Corners: stays at its peak for all eight
5. **Stat tiles:**
   - **+59 %** training speed from the separate data feeder (16.8 → 26.7 steps/s).
   - **100 %** of untaught prompts refused.
   - **0 steps** for a lesson the model already knows.
6. **Box "What failed"** (amber outline, always visible):
   - *Near-duplicate questions with different answers: 80–90 % memorized, not 100 %.*
   - *One read does not generalize by itself; rules only appear after sleep.*
   - *A reworded question does not find a memory stored under other words.*
   - *Honest finding: the rehearsal is what protects old knowledge; the memory's value is the immediate answer.*
7. **Charts follow one style:** same colors as the sub-brands (Foundry amber, Teo teal, lesion/baseline grey), value
   labels on the bars, no 3D, no gradients inside the bars.

### 4.6 Roadmap `/roadmap/`

A table with status chips: ✅ done and measured · 🟡 built, validation incomplete · ❌ planned. Groups:
- **Core:** SparseMemory ✅, WordHash ✅, memorize ✅, sleep ✅, Corners ✅, route ✅, delete ✅, teach ✅,
  growth ✅, Feeder ✅, int8 🟡, HuggingFace adapter ✅.
- **Sparse activation:** sparsity probe ✅, dynamic firing 🟡, top-k FFN ❌, field route ❌, push_sparse ✅,
  neuron lookup ❌, usage prune ✅, novelty neurogenesis 🟡.
- **Serving many characters:** precision 🟡, context paging ✅, batch window ❌, step clock ✅, area batching ❌,
  NUMA pinning ❌, per-agent rate ✅.
- **Senses and actions:** sensorimotor I/O ❌.

Each row: name, one-line "what it does", one-line "why it matters". The copy comes from the Status tables in the
repository README.

### 4.7 About `/about/`

- **Principles** (4 short cards):
  - *Organic against organic:* we compare the network with a damaged copy of itself, not with a bigger LLM.
  - *Prediction before measurement:* every prediction is written down before running.
  - *Failures are published.*
  - *Nothing hand-coded:* behavior comes from teaching, not rules in the code.
- **References:** list with links (ProSparse, PowerInfer, SLIDE, SwitchBack, ART/Carpenter & Grossberg, the
  prediction-error memory paper). Copy from the README "References" section.
- **Contact / collaboration:** short paragraph plus GitHub link.

## 5. Images to generate

All images share one style: fine luminous neural branches, soft glow, deep background, no text inside the image,
16:9 unless stated. Provide light and dark variants for IMG-01..03.

| Id | Where | Prompt |
|---|---|---|
| IMG-01 | Home hero | *A luminous neuron whose dendrites branch outward like a tree of light, half of the branches glowing amber (a foundry), half glowing teal (a living mind), on deep ink-blue background, scientific illustration, elegant, minimal, no text.* |
| IMG-02 | Foundry hero/card | *A dark graphite foundry where glowing amber molten metal is poured into the shape of a neuron with branching dendrites, sparks drifting, precise industrial atmosphere, cinematic lighting, no text.* |
| IMG-03 | Teo hero/card | *A friendly glowing teal neural network shaped like a small growing tree, with many tiny warm lights on its branches, each light a different character, soft cream background, hopeful, organic, no text.* |
| IMG-04 | Teo "they sleep and pass it on" | *A small medieval village at night seen from above, warm windows; thin glowing threads flow from house to house and from an old chapel to the homes, like memories being shared, gentle and magical, no text.* |
| IMG-05 | Results header | *Abstract lab notebook page with faint grid, hand-drawn neural branches and small chart sketches, warm paper texture, light mode, no readable text.* |
| IMG-06 | About header | *Close-up of a single dendrite branching, macro microscopy look, teal and amber bioluminescence, shallow depth of field, no text.* |
| OG-01 | Social preview 1200×630 | *IMG-01 composition, wider, with empty space on the left for the title overlay.* |

**Icons ICO-01..05** (line icons, 2 px stroke, single color, 24 px grid): open book with one spark (one-read
memory) · crescent moon with small dream bubbles (sleep) · four rooms, one highlighted (corners) · seedling with a
"+" bud (growth) · grid of dots with only a few lit (sparse firing).

## 6. Diagrams (drawn as inline SVG by me, design just shows the style)

For each diagram the designer gives a style mockup. I redraw it as SVG with real labels.

| Id | Shows | Elements |
|---|---|---|
| DIA-01 | Day | text in → model → hidden state → "address" → memory grid of 8,192 cells with 8 lit → answer out, immediately |
| DIA-02 | Night | memory → arrows into model weights; a dream cloud loops from the model back into itself (rehearsal); memory grid empties at the end |
| DIA-03 | Corners | grey frozen base; 4 colored corners beside it; a question enters, a "surprise" meter on each corner, the lowest wins; a fifth path "I don't know" |
| DIA-04 | Growth on trial | small network → "stuck?" check → three growth options (more neurons / one more layer / wider pipe) → "loss fell?" → keep or undo arrow |
| DIA-05 | Curriculum | timeline nursery → primary → middle → high school, each lesson stacked with old ones mixed in |
| DIA-06 | Sparse firing | layer of neurons, most dim, a few bright above a threshold line; only bright ones send outputs |
| DIA-07 | Many characters | clock ticking every 20 ms; GPU box with the active characters; RAM and SSD shelves holding waiting contexts; arrows moving them in and out |

## 7. Honesty rules for the copy

- Use only the numbers in this brief. Numbers come from `docs/RESULTS.md` and `docs/CACHE.md`.
- Never write "replaces LLMs" or "beats GPT". The claim is: *small models that learn, sleep and keep old knowledge*.
- Items marked 🟡 or ❌ are always labeled "in progress" or "planned".
- Teo numbers not listed here stay "TBD" until the Teo team provides them.

## 8. Build notes (for me)

- Static HTML plus Tailwind; one shared header/footer partial copied into each page; dark mode via the `class` strategy
  with a toggle.
- Charts as inline SVG (no chart library), colors from the brand tokens.
- Images in `site/img/`, served by GitHub Pages from the public `dendra` repository.
