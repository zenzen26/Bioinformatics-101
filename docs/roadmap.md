# Bioinformatics Domain Knowledge Roadmap
### For a CS graduate with no bio/chem background, preparing for a Bioinformatics Master's

**Philosophy of this roadmap:** you already have programming and computational thinking. What you're missing is the *biological intuition* — the mental models that let you look at a dataset and know what it actually represents. So every phase below is deliberately light on tools/code and heavy on "what is this molecule/process/data type, and why does it matter." Snowballing works because biology is layered: chemistry → molecules → cell → genome → organism → data. Skipping a layer creates gaps that resurface painfully in grad school.

Each subchapter has: **what to learn**, **resources**, and **tags** (use tags to track progress or search your notes later).

> Note: this roadmap is a living document and will change as learning progresses. Treat it as a working index, not a fixed syllabus.

---

## PHASE 0 — Chemistry Foundations (2–3 weeks)
*You cannot understand molecular biology without basic chemistry. This is the shortest phase but skipping it will hurt later.*

### 0.0 Absolute basics: periodic table, formulas, and how to read chemical "sentences"
*Start here if terms like "periodic table," reading `H2O`, or balancing an equation feel unfamiliar — this is completely normal for a CS background and worth 1–2 weeks on its own before anything else.*
- What to learn:
  - **The periodic table, but only the biology-relevant corner**: you don't need all 118 elements. Learn to recognize and place: C (carbon), H (hydrogen), O (oxygen), N (nitrogen), P (phosphorus), S (sulfur) — nicknamed "CHNOPS," these make up ~98% of living matter — plus a handful of important ions: Na, K, Ca, Cl, Mg, Fe. Know what "atomic number" and "element symbol" mean, nothing more advanced needed yet.
  - **Reading chemical formulas**: a molecular formula like `C6H12O6` (glucose) just means "6 carbon atoms, 12 hydrogen atoms, 6 oxygen atoms" — subscripts = count of atoms, no subscript = 1 atom. A formula like `2H2O` means "2 water molecules" (coefficient in front multiplies the whole molecule).
  - **Reading and balancing simple chemical equations**: reactants → products, the arrow means "becomes/reacts to form," and "balancing" is just making sure atom counts match on both sides (conservation of matter) — this is literally just arithmetic bookkeeping, no calculus involved. You'll never need to balance complex equations yourself in bioinformatics, but you need to *read* one without panicking.
  - **Skeletal (line-angle) structure notation — the "hexagons"**: this is the shorthand chemists use to draw molecules instead of writing out every atom. Rules: every corner/vertex = a carbon atom (unless labeled otherwise), every line = a bond, hydrogens attached to carbon are usually omitted (implied), and a hexagon usually represents a 6-carbon ring (this is how you'll recognize glucose, ribose/deoxyribose sugars, and the aromatic rings inside DNA bases and amino acid side chains later). Once you can look at a hexagon and think "6-carbon ring, count the labeled atoms, everything else is implied carbon/hydrogen," you can read almost any biomolecule diagram you'll encounter.
- Resources:
  - Khan Academy — "Chemistry library" — "Atoms, compounds, and ions" unit (periodic table basics)
  - Khan Academy — "Chemical reactions" unit (reading/balancing equations, does this slowly and visually)
  - Khan Academy — "Organic chemistry" — "Bonding and structures in organic chemistry" (this is specifically where they teach how to read/draw skeletal/line-angle structures — watch this even though it's labeled "organic chemistry," it's really a notation tutorial)
  - Crash Course Chemistry — first 3–4 episodes (atoms, elements, compounds) for a faster narrative pass
- Tags: `#chemistry-absolute-basics` `#periodic-table` `#chemical-formulas` `#balancing-equations` `#skeletal-structures` `#notation`

### 0.1 Atoms, bonds, and molecular interactions
- What to learn: covalent/ionic/hydrogen bonds, polarity, pH & acids/bases, why water's properties matter for life
- Resources:
  - MIT OCW 5.111 *Principles of Chemical Science* — Unit II "Chemical Bonding & Structure," lectures 8–12 (not 1–5 — verified against the real Fall 2014 syllabus; lectures 1–7 cover atomic structure first)
  - MIT OCW 7.01SC *Fundamentals of Biology* — "Covalent Bonds, Hydrogen Bonds" lecture (frames bonding as 5 types relevant to biology: covalent, ionic, hydrogen, van der Waals, hydrophobicity)
  - OpenStax *Biology 2e*, Unit 1 "The Chemistry of Life" (free textbook)
  - OpenStax *Chemistry 2e*, Ch. 7 "Chemical Bonding and Molecular Geometry" and Ch. 10.1 "Intermolecular Forces"
- Tags: `#chemistry` `#foundations` `#bonds` `#pH`

### 0.2 Organic chemistry essentials
- What to learn: functional groups, carbon backbones, why organic chemistry underlies all biomolecules
- Resources:
  - Khan Academy "Organic chemistry" intro unit (skip synthesis/reaction mechanisms — just functional groups and structure recognition)
- Tags: `#organic-chemistry` `#foundations`

---

## PHASE 1 — Core Biomolecules & Cell Biology (4–6 weeks)
*This is the single most important phase. Everything in bioinformatics is downstream of "what are DNA, RNA, proteins, and cells, and how do they interact."*

### 1.1 The four major biomolecules
- What to learn: carbohydrates, lipids, proteins, nucleic acids — structure and function of each
- Resources:
  - Amoeba Sisters — "Biomolecules" playlist (fast, visual, great first pass)
  - Ninja Nerd — Biochemistry playlist (go deeper on protein structure & enzymes)
  - OpenStax *Biology 2e*, Ch. 3 "Biological Macromolecules"
- Tags: `#biomolecules` `#proteins` `#lipids` `#carbohydrates` `#beginner`

### 1.2 Amino acids & protein structure
- What to learn: the 20 amino acids (don't memorize yet, just recognize categories: polar/nonpolar/charged), primary–quaternary structure, folding, enzymes as catalysts
- Resources:
  - MIT 7.016 lecture 3 "Structures of Amino Acids, Peptides, and Proteins" (YouTube/OCW)
  - Ninja Nerd protein structure videos
- Tags: `#proteins` `#protein-structure` `#enzymes`

### 1.3 Nucleic acids: DNA & RNA structure
- What to learn: nucleotide structure, base pairing, double helix, differences between DNA and RNA, why structure enables function (replication, information storage)
- Resources:
  - MIT 7.016 lecture 6 "Nucleic Acids"
  - Crash Course Biology — DNA structure episode
- Tags: `#DNA` `#RNA` `#nucleic-acids` `#core`

### 1.4 Prokaryotic vs eukaryotic cells
- What to learn: the fundamental split that underlies almost all biology terminology — bacteria/archaea (no nucleus, circular DNA, no membrane-bound organelles) vs eukaryotes (animals, plants, fungi, protists). Why this distinction matters for bioinformatics: microbiome/metagenomics work lives entirely in the prokaryotic world and uses different reference databases and gene-calling conventions than human/eukaryotic genomics.
- Resources:
  - Crash Course Biology — "Prokaryotic vs Eukaryotic Cells" episode
  - OpenStax *Biology 2e*, Ch. 4 "Cell Structure"
- Tags: `#cell-biology` `#prokaryote` `#eukaryote` `#foundations`

### 1.5 Organelles and their functions (detailed)
- What to learn — this is the "detailed terminology" layer you're asking about; treat each as a term you should be able to define in one sentence and connect to a data type:
  - **Nucleus** — houses DNA/chromatin; relevant to genomics, epigenomics
  - **Ribosome** — site of translation (free-floating or on rough ER); relevant to translation/proteomics
  - **Endoplasmic reticulum (rough & smooth)** — protein folding/modification (rough), lipid synthesis (smooth)
  - **Golgi apparatus** — protein sorting, packaging, modification (glycosylation) — relevant to proteomics/PTMs
  - **Mitochondria** — energy production, has its own DNA (mtDNA) — relevant to mitochondrial genetics, ancestry/heteroplasmy analysis
  - **Lysosomes/peroxisomes** — degradation, waste processing
  - **Cytoskeleton** — structural scaffolding, cell shape, division
  - **Chloroplasts** (plants only) — relevant if working in plant bioinformatics
- Resources:
  - Amoeba Sisters — "Organelles" video
  - Ninja Nerd Cell Biology playlist (goes deeper, whiteboard style)
  - OpenStax *Biology 2e*, Ch. 4, sections 4.2–4.4
- Tags: `#organelles` `#nucleus` `#mitochondria` `#ribosome` `#golgi` `#terminology`

### 1.6 Cell membrane, transport & the cell cycle
- What to learn: membrane structure (phospholipid bilayer), passive vs active transport, mitosis phases (G1/S/G2/M), why cell-cycle terminology shows up in cancer genomics (mutations in cell-cycle checkpoint genes)
- Resources:
  - Crash Course Biology — "Cell Cycle/Mitosis" episode
  - OpenStax *Biology 2e*, Ch. 5–6, Ch. 10
- Tags: `#membranes` `#cell-cycle` `#mitosis` `#cancer-genomics-prep`

### 1.7 Cell types, differentiation & signaling (multicellular organisms)
- What to learn: how a single genome produces many distinct cell types (differentiation), stem cells, cell-to-cell signaling/receptors, tissue organization basics. This is the conceptual bridge to **single-cell bioinformatics** — when you later see terms like "cell type annotation," "marker genes," or "cell state," they map directly back to this subchapter.
- Resources:
  - Crash Course Biology — "Stem Cells" and "Cell Communication" episodes
  - Ninja Nerd — cell signaling videos
- Tags: `#cell-differentiation` `#cell-signaling` `#stem-cells` `#single-cell-prep`

---

## PHASE 2 — The Central Dogma (3–4 weeks)
*This is bioinformatics' "hello world." Nearly every dataset you'll touch (sequencing reads, gene expression, variants) is a snapshot of some step in this pathway.*

### 2.1 Replication
- What to learn: how DNA copies itself, why this matters for sequencing technology later
- Resources: MIT 7.016 lecture 7 "Replication"
- Tags: `#central-dogma` `#DNA-replication`

### 2.2 Transcription
- What to learn: DNA → RNA, RNA polymerase, promoters, splicing, mRNA processing
- Resources:
  - MIT 7.016 lectures 8–9 "Transcription" / "Chromatin Remodeling and Splicing"
  - Johns Hopkins Coursera *Introduction to Genomic Technologies* — Module 1 "Just enough molecular biology" through "Transcription"
- Tags: `#transcription` `#RNA` `#splicing` `#gene-expression`

### 2.3 Translation
- What to learn: RNA → protein, ribosomes, codons, the genetic code
- Resources:
  - MIT 7.016 relevant lecture / Ninja Nerd "Translation"
  - Coursera JHU module continuing "Translation"
- Tags: `#translation` `#genetic-code` `#proteins`

### 2.4 Gene regulation basics
- What to learn: what turns genes on/off, transcription factors, epigenetics at a conceptual level (methylation, histone modification)
- Resources:
  - Coursera JHU *Introduction to Genomic Technologies* later modules
  - Crash Course "Gene Regulation" episode
- Tags: `#gene-regulation` `#epigenetics` `#transcription-factors`

**Checkpoint:** by end of Phase 2 you should be able to explain, in your own words, "DNA gets transcribed into RNA, which gets translated into protein, and this process is regulated" — and know why a sequencing dataset might capture DNA vs RNA vs protein-level information.

---

## PHASE 3 — Genetics (3–4 weeks)
*Where "data with meaning" starts: variation, inheritance, mutation — the raw material of most bioinformatics analyses (variant calling, GWAS, disease genetics).*

### 3.1 Classical genetics
- What to learn: Mendelian inheritance, alleles, dominant/recessive, genotype vs phenotype, pedigrees
- Resources:
  - Coursera Duke University *Introduction to Genetics and Evolution*
  - Amoeba Sisters "Genetics" playlist
- Tags: `#genetics` `#inheritance` `#mendelian`

### 3.2 Chromosomes & mutation
- What to learn: chromosome structure, mitosis/meiosis, types of mutations (point, insertion/deletion, chromosomal), how mutations cause disease
- Resources:
  - Crash Course Biology — Genetics playlist (chromosomes, meiosis episodes)
  - OpenStax *Biology 2e* Unit 3 "Genetics"
- Tags: `#chromosomes` `#mutation` `#meiosis`

### 3.3 Population genetics & evolution basics
- What to learn: allele frequency, natural selection, why evolutionary concepts underlie comparative genomics and phylogenetics
- Resources:
  - Coursera Duke *Introduction to Genetics and Evolution* (later modules)
- Tags: `#population-genetics` `#evolution` `#phylogenetics-prep`

---

## PHASE 4 — Genomics & Sequencing Technology (4–5 weeks)
*This is where classical biology meets modern bioinformatics data. Understanding "how the data was generated" is often more important in industry than the downstream algorithm.*

### 4.1 What is a genome, and how do we read it
- What to learn: genome structure (genes, introns/exons, regulatory regions, repetitive DNA), reference genomes, genome size across organisms
- Resources:
  - Coursera JHU *Introduction to Genomic Technologies* — "The genome" module
- Tags: `#genomics` `#genome-structure`

### 4.2 Sequencing technologies (conceptual, not tool-based)
- What to learn: Sanger sequencing vs Next-Generation Sequencing (Illumina short-read) vs long-read (PacBio/Oxford Nanopore); what "reads," "coverage," and "assembly" mean conceptually
- Resources:
  - Coursera JHU *Introduction to Genomic Technologies* — NGS modules
  - NCBI YouTube channel — sequencing technology explainer videos
  - EBI Training — sequencing technology tutorials
- Tags: `#NGS` `#sequencing` `#illumina` `#long-read`

### 4.3 Genetic variation & variant types
- What to learn: SNPs, indels, structural variants, copy number variation, what a VCF file conceptually represents (without needing to parse one yourself yet)
- Resources:
  - Coursera *Genomic Data Science Specialization* (JHU) — later courses
  - `raivivek/awesome-biology` GitHub list — "Genetics" and "Omics & Sequencing" sections for deeper reading
- Tags: `#variants` `#SNP` `#structural-variation`

### 4.4 Gene expression & transcriptomics
- What to learn: what RNA-seq measures, differential expression conceptually, why expression data matters (disease states, cell types)
- Resources:
  - `danielecook/Awesome-Bioinformatics` — RNA-seq educational links (RNA-seqlopedia is an excellent conceptual overview)
- Tags: `#transcriptomics` `#RNA-seq` `#gene-expression`

---

## PHASE 5 — Proteomics & Structural Biology (3–4 weeks)
*Increasingly important for drug discovery / precision medicine tracks — many master's programs assume some exposure.*

### 5.1 Proteomics fundamentals
- What to learn: what proteomics measures vs genomics, mass spectrometry at a conceptual level, protein-protein interactions
- Resources:
  - OpenStax *Biology 2e* §17.5 "Genomics and Proteomics"
  - `raivivek/awesome-biology` — "Structural Biology | Proteins" section
- Tags: `#proteomics` `#mass-spectrometry` `#protein-interactions`

### 5.2 Structural biology basics
- What to learn: how protein 3D structure is determined (X-ray crystallography, cryo-EM basics), why structure predicts function, intro awareness of AlphaFold's significance (conceptually, not the model internals)
- Resources:
  - `raivivek/awesome-biology` structural biology links
  - EBI Training — structural bioinformatics tutorials
- Tags: `#structural-biology` `#protein-folding` `#alphafold-awareness`

---

## PHASE 6 — Biostatistics for Biology (concurrent, 3–4 weeks)
*Not programming — the conceptual statistics that biological data analysis depends on. You likely know the math; this phase is about mapping stats concepts onto biological questions.*

### 6.1 Statistical concepts in a biological context
- What to learn: p-values & multiple testing correction (why genomics needs this constantly), distributions relevant to count data (Poisson/negative binomial intuition for RNA-seq), correlation vs causation in observational genetic data
- Resources:
  - Coursera *Genomic Data Science Specialization* — "Statistics for Genomic Data Science" course
- Tags: `#biostatistics` `#p-values` `#multiple-testing`

### 6.2 Experimental design in biology
- What to learn: controls, replicates, batch effects, confounding — concepts you'll need to critically read papers and design analyses
- Resources:
  - Same Coursera course, later modules
- Tags: `#experimental-design` `#study-design`

---

## PHASE 7 — Systems, Applied Domains & Specialization Tracks (ongoing)
*Once Phases 0–6 give you a stable foundation, start branching toward the specific track your target master's programs emphasize.*

### 7.1 Systems biology & networks
- What to learn: gene regulatory networks, pathway analysis (KEGG concepts), how systems-level thinking differs from single-gene thinking
- Resources: `raivivek/awesome-biology` — "Systems Biology and Genetic Networks"
- Tags: `#systems-biology` `#pathways` `#networks`

### 7.2 Pick a specialization lens (choose 1–2 to go deep)
- **Clinical/medical genomics** — disease variant interpretation, cancer genomics, pharmacogenomics
- **Single-cell & spatial biology** — increasingly dominant subfield; conceptual intro via `inoue0426/awesome-computational-biology`
- **Structural bioinformatics / drug discovery** — builds on Phase 5
- **Microbiome & metagenomics** — community ecology of microbes, relevant tools noted in `ZhihaoXie/awesome-bioinformatics-tools`
- Tags: `#specialization` `#clinical-genomics` `#single-cell` `#metagenomics` `#drug-discovery`

### 7.3 Staying current & building intuition for real research
- What to do: follow 2–3 bioinformatics YouTube/blog voices for ongoing exposure (e.g., channels aggregated in "40 Bioinformatics YouTubers" lists), skim abstracts on PubMed/bioRxiv weekly, join Biostars Q&A community to see what real practitioners struggle with
- Resources: Biostars (Q&A forum), NCBI Insights Blog, EBI Training news
- Tags: `#current-awareness` `#community` `#biostars`

---

## Suggested pacing (rough, adjust to your schedule)

| Weeks | Focus |
|---|---|
| 1–3 | Phase 0 (Chemistry) |
| 4–9 | Phase 1 (Biomolecules & Cell Biology) |
| 10–13 | Phase 2 (Central Dogma) |
| 14–17 | Phase 3 (Genetics) |
| 18–22 | Phase 4 (Genomics & Sequencing) — start Phase 6 stats in parallel |
| 23–26 | Phase 5 (Proteomics/Structural Biology) |
| 27+ | Phase 7 (Specialization + ongoing current-awareness) |

That's roughly 6–7 months of steady part-time study to go from zero to "conversant enough to thrive in a bioinformatics master's interview and first-semester coursework." You can compress it if studying full-time, or overlap phases once you're past Phase 2 — the dependency chain loosens after the central dogma.

## How to use the tags
Treat tags as a personal knowledge index — e.g. in Notion/Obsidian, tag your notes with `#transcription`, `#NGS`, etc. When a master's course or job posting mentions a term you don't recognize, search your own tagged notes first; if it's not there, that tells you exactly which phase/subchapter to revisit or extend.
