/* In-notes "check yourself" questions.
   at = insert before the at-th <h4> of that section (1-based); a number past the last heading puts it at the end.
   MC: o[0] is the correct option (shown shuffled). Reveal: a = model answer. */
HUB.add({checks:{
dom:[
 {at:2,q:"A mutant allele m is recessive. What does that tell you directly?",o:["m/+ looks wild type","m makes no protein","m is rare in the population","m is on the X chromosome"],why:"Dominance and recessiveness describe the heterozygote's phenotype. Nothing else follows automatically."},
 {at:3,q:"Each + allele makes 10 units and the cell needs 20 for wild type. A null allele will be…",o:["Dominant (haploinsufficient)","Recessive (haplosufficient)","Codominant","Lethal"],why:"+/m makes only 10 units, below the 20 needed, so the heterozygote shows the mutant phenotype."},
 {at:4,q:"Why can one gene (ABO) show both codominance and complete dominance?",a:"Dominance is a relationship between two specific alleles. Iᴬ and Iᴮ both make detectable antigens (codominant with each other), while i makes none, so either antigen allele is completely dominant over i."},
 {at:99,q:"In advanced nomenclature, a recessive mutant is called a. What is the heterozygote, and what does it look like?",o:["a⁺/a, wild type","A/a, mutant","a/a⁺, mutant","A⁺/A, wild type"],why:"The symbol comes from the mutant; the wild-type allele gets a +, and a⁺ is dominant."}
],
mend:[
 {at:2,q:"Before reading on: why does an F2 show 1 : 2 : 1 genotypes but 3 : 1 phenotypes?",a:"Each F1 gamete carries one allele with equal probability, giving ¼ A/A, ½ A/a, ¼ a/a. A/A and A/a look the same because A is dominant, so phenotypes collapse to 3 : 1."},
 {at:3,q:"A test cross of a dominant-phenotype plant gives 52 dominant and 0 recessive progeny. Its genotype is most likely…",o:["Homozygous dominant","Heterozygous","Homozygous recessive","Can't tell"],why:"A heterozygote would give about half recessive progeny."},
 {at:4,q:"Mendel's equal segregation happens physically when…",o:["Homologs separate in meiosis I","Sister chromatids separate in mitosis","DNA replicates","Gametes fuse"],why:"The two alleles sit on homologous chromosomes, which go to different cells in anaphase I."},
 {at:99,q:"Reciprocal crosses give identical results. What can you conclude?",o:["The gene is autosomal","The gene is X-linked","The trait is recessive","The trait is incompletely dominant"],why:"Sex-linked genes give different results depending on which sex carried the mutation."}
],
ped:[
 {at:3,q:"Why can't geneticists just test-cross humans?",a:"Controlled crosses are unethical and impractical in humans, and families are small with long generations. So inheritance is inferred from existing family trees."},
 {at:4,q:"Two affected parents have an unaffected child. Which pattern fits?",o:["Autosomal dominant","Autosomal recessive","X-linked recessive","None: this is impossible"],why:"Recessive × recessive (both affected) can only give affected children; two heterozygous dominant parents can have an unaffected child."},
 {at:99,q:"Both parents are carriers of a recessive disease and their son is unaffected. P(he is a carrier)?",o:["2/3","1/2","1/4","3/4"],why:"Knowing he's unaffected removes the a/a quarter: of A/A, A/a, A/a, two of three are carriers."}
],
dihy:[
 {at:2,q:"Which metaphase I event explains independent assortment?",o:["Each homologous pair lines up independently of the others","Sister chromatids separate randomly","Crossing over between non-sisters","Random fertilization"],why:"The orientation of one bivalent doesn't affect another's."},
 {at:4,q:"A/a;B/b;C/c × a/a;B/b;C/C. P(a/a;b/b;C/c)?",o:["1/16","1/8","1/32","3/16"],why:"½ (a/a) × ¼ (b/b) × ½ (C/c) = 1/16."},
 {at:5,q:"Why do you round the 95% progeny number up and never down?",a:"Rounding down would give slightly less than a 95% chance. You can't raise a fraction of an organism, so you need the next whole number to reach at least 95%."},
 {at:99,q:"A cross gives 3 : 1 for one trait and 1 : 1 for the other. The parents are…",o:["Het × het for gene 1; het × homozygous recessive for gene 2","Het × het for both","Homozygous for gene 1; het × het for gene 2","Het × homozygous recessive for both"],why:"Treat each gene as its own monohybrid cross."}
],
chi:[
 {at:2,q:"What is the null hypothesis in a χ² goodness-of-fit test?",o:["There is no real difference between observed and expected","The genes are linked","The observed numbers are wrong","The ratio is 9:3:3:1"],why:"χ² measures how far the data stray from the expected ratio and asks whether chance could explain it."},
 {at:3,q:"Your χ² is 6.2 with 4 phenotypic classes. Accept or reject at p = 0.05?",o:["Accept: df 3, critical 7.815","Reject: df 4, critical 5.991","Reject: df 3, critical 3.841","Accept: df 4, critical 9.488"],why:"df = classes − 1 = 3; 6.2 < 7.815."},
 {at:99,q:"Does accepting the null hypothesis prove the expected ratio is correct?",a:"No. It means the data are consistent with that ratio and the deviation could be chance. Another hypothesis might fit too."}
],
link:[
 {at:2,q:"Genes on the same chromosome are always linked. True?",o:["False: syntenic genes far apart assort as if unlinked","True","True, unless they're on the X","False: linkage only applies to sex chromosomes"],why:"Syntenic genes ≥ ~50 cM apart show 50% recombinants."},
 {at:3,q:"In a dihybrid testcross, how do you spot the parental classes?",o:["The two largest, roughly equal classes","The two smallest classes","Any pair that sums to 50%","The wild-type and double-mutant classes, always"],why:"No crossover is needed to make them. Which classes they are depends on the F1's phase."},
 {at:5,q:"20% of meiocytes have a crossover between A and B. What's the RF?",o:["10%","20%","40%","5%"],why:"Each crossover meiocyte gives 2 recombinant and 2 parental gametes."},
 {at:99,q:"Why do we use a testcross to measure recombination frequency?",a:"The tester contributes only recessive alleles, so every progeny phenotype reveals exactly which gamete the F1 contributed, recombinant or parental."}
],
tri:[
 {at:3,q:"Parentals ABc and abC; DCOs AbC and aBc. Middle gene?",o:["A","B","C","Can't tell"],why:"Match each DCO to its closest parental: aBc is ABc with only A changed, and AbC is abC with only A changed. The gene that swaps in the DCOs is the middle one, so the order is B–A–C."},
 {at:4,q:"In your own words: why is the corrected A–C distance bigger than the uncorrected one?",a:"Double crossovers between the outside genes put them back in parental combination, so counting only A and C misses them. Each DCO involves two crossovers in that interval, so it's added twice."},
 {at:99,q:"Interference = 0.8 means…",o:["80% of the expected double crossovers didn't happen","80% of DCOs happened","The genes are 80 cM apart","Crossovers are more common than expected"],why:"c = 0.2, I = 1 − c = 0.8."}
],
chil:[
 {at:2,q:"Why do we test the hypothesis \"unlinked\" rather than \"linked\"?",o:["\"Linked\" doesn't predict specific expected numbers","\"Unlinked\" is always more likely","χ² can't handle linked genes","It gives more degrees of freedom"],why:"Unlinked predicts 1:1:1:1; \"linked\" could mean any RF below 50%."},
 {at:4,q:"After correcting for allele frequencies, why does df drop to 1?",a:"The allele frequencies are now estimated from the data, which uses up degrees of freedom. Only the association between the two genes is left to test."}
],
lethal:[
 {at:2,q:"Yellow × yellow mice give 2 yellow : 1 brown. Why not 3 : 1?",o:["Y/Y embryos die","Brown is dominant","Yellow has incomplete penetrance","The genes are linked"],why:"The Y/Y quarter is missing from live pups, leaving 2 Y/Y⁺ : 1 Y⁺/Y⁺."},
 {at:3,q:"Why can't you ever find a true-breeding yellow mouse line?",a:"Every live yellow mouse must be Y/Y⁺, because Y/Y dies. A heterozygote always produces some brown (Y⁺/Y⁺) offspring."},
 {at:99,q:"Some people with a dominant disease allele show no symptoms at all. This is…",o:["Incomplete penetrance","Variable expressivity","Recessive epistasis","Haplosufficiency"],why:"Penetrance asks whether it shows at all; expressivity asks how strongly."}
],
path:[
 {at:3,q:"A mutant grows on compounds Y and Z but not X. Where is its block?",o:["Before Y but after X","After Z","Before X","Between Y and Z"],why:"A mutant grows on anything after its block. If X fails and Y works, the block lies between them."},
 {at:4,q:"Which compound in a growth table is the end product?",o:["The one that rescues every mutant","The one that rescues none","The one that rescues exactly one","The first in alphabetical order"],why:"Every mutant blocked earlier in the pathway can still use the final product."},
 {at:99,q:"A double mutant blocked at two steps of one pathway accumulates which intermediate?",a:"The one just before the earlier block, because the pathway stops there first. That's how double mutants reveal step order (the epistatic step is the earlier one)."}
],
comp:[
 {at:3,q:"Why must mutations be recessive for a complementation test?",o:["A dominant mutation shows in the F1 whatever the other parent carries","Dominant mutations can't be crossed","Recessive mutations are always in one gene","Complementation needs heterozygous parents"],why:"The test reads the F1; a dominant mutation would make it mutant regardless."},
 {at:99,q:"mut1 × mut2 gives wild-type F1. What does that mean?",o:["They're in different genes","They're alleles of the same gene","Both are dominant","One is a suppressor"],why:"Each parent provides a working copy of the gene the other lacks."}
],
epi:[
 {at:2,q:"Derive the ratio: aa masks B, and A–bb looks different from A–B–.",o:["9 : 3 : 4","12 : 3 : 1","9 : 7","15 : 1"],why:"9 A–B– | 3 A–bb | 3 aaB– + 1 aabb = 9 : 3 : 4 (recessive epistasis)."},
 {at:3,q:"Epistasis vs dominance: what's the difference?",a:"Dominance is between alleles of one gene (which allele shows in a heterozygote). Epistasis is between genes: one gene's mutant phenotype masks another gene's."},
 {at:99,q:"F2 shows 15 : 1. What does that tell you about the genes?",o:["Either gene alone is enough (redundant); only aabb is mutant","Both genes are needed","One gene's dominant allele masks the other","They're linked"],why:"Only the 1/16 double recessive class differs."}
],
bact:[
 {at:3,q:"Why does every bacterial mutation show its phenotype directly?",o:["Bacteria are effectively haploid","Bacteria lack introns","Bacteria divide by mitosis","All bacterial mutations are dominant"],why:"One chromosome copy, so no second allele can mask it."},
 {at:4,q:"Strain his⁻ lac⁻ strʳ. Does it grow on minimal medium + glucose + histidine + streptomycin?",o:["Yes","No: it can't use lactose","No: streptomycin kills it","No: glucose isn't enough"],why:"It has histidine, a carbon source it can use (glucose), and it's resistant to streptomycin."},
 {at:99,q:"Which transfer mechanism is blocked by DNase in the medium?",o:["Transformation","Conjugation","Transduction","All three"],why:"Only transformation involves naked DNA outside a cell or phage."}
],
conj:[
 {at:2,q:"After F⁺ × F⁻ mating, the recipient becomes…",o:["F⁺","Hfr","F⁻ still","F′"],why:"A copy of the whole F plasmid transfers."},
 {at:3,q:"Why do Hfr × F⁻ recipients almost never become Hfr?",a:"Transfer starts in the middle of the integrated F, so the rest of F would only arrive at the very end, after ~100 minutes. Mating pairs break long before that."},
 {at:99,q:"A gene's curve plateaus low and starts late in interrupted mating. It is…",o:["Far from the origin of transfer","Close to the origin","On a plasmid","Not transferred"],why:"Later genes need longer contact; fewer pairs last that long."}
],
rfmap:[
 {at:2,q:"Why does an even number of crossovers matter in bacterial recombination?",o:["Only an even number keeps the circular chromosome intact","Odd numbers transfer more DNA","Even numbers kill the cell","It makes the exogenote circular"],why:"An odd number would open the circle; the linear piece is degraded."},
 {at:99,q:"Why select for the last-entering marker in RF mapping?",a:"Every selected cell must have received the whole region before it. So a missing earlier donor marker means a crossover kept it out, not that it never entered."}
],
phage:[
 {at:2,q:"A plaque is…",o:["A clear zone where phages have lysed the bacteria","A bacterial colony","A phage protein coat","A lysogenic bacterium"],why:"Each plaque grows from one phage, so it's a clone."},
 {at:99,q:"Double infection with h⁻r⁺ and h⁺r⁻ gives 30 h⁺r⁺ and 34 h⁻r⁻ out of 800 plaques. RF?",o:["8%","4%","16%","3.75%"],why:"(30 + 34)/800 = 0.08."}
],
trans:[
 {at:2,q:"Generalized transduction can carry…",o:["Any bacterial gene","Only genes next to the prophage site","Only plasmid genes","Only phage genes"],why:"Random host fragments get packaged by mistake."},
 {at:3,q:"High cotransduction frequency means two genes are…",o:["Close together","Far apart","On different chromosomes","Unlinked"],why:"They must fit on one phage-sized fragment; closer = more often together. This is the opposite of RF."},
 {at:99,q:"With three markers, how do you use cotransduction data to find the middle gene?",a:"The pair with the lowest cotransduction frequency is farthest apart, so those are the outside genes. Or, in triple data, the rarest class needs the most crossovers, which identifies the middle marker."}
],
dna:[
 {at:2,q:"Name the three jobs any genetic material must do.",a:"(1) Allow accurate and fast replication, (2) encode information, (3) mutate at a rate consistent with the variation we see between individuals."},
 {at:4,q:"If a DNA sample is 30% A, what % is G?",o:["20%","30%","40%","70%"],why:"A = T = 30%, so G + C = 40%, and G = C = 20%."},
 {at:99,q:"Why do the two strands have to be antiparallel?",o:["Base pairing geometry requires the backbones to run in opposite directions","DNA polymerase needs it","It allows only A–T pairs","It's needed to fit histones"],why:"Complementary bases line up only when one strand runs 5′→3′ and the other 3′→5′."}
],
rep:[
 {at:2,q:"After one round of replication in ¹⁴N (starting from ¹⁵N DNA), Meselson–Stahl saw…",o:["All hybrid (intermediate) DNA","Half heavy, half light","All light","All heavy"],why:"Semiconservative: each daughter has one old (¹⁵N) and one new (¹⁴N) strand."},
 {at:4,q:"Why can't DNA polymerase start a new strand by itself?",o:["It can only add to an existing 3′-OH","It can only work 3′→5′","It can't read RNA","It needs ATP"],why:"Primase lays down an RNA primer to provide the 3′-OH."},
 {at:7,q:"Explain why the lagging strand is made in pieces.",a:"Polymerase only builds 5′→3′. On the strand whose template runs 5′→3′ toward the fork, synthesis has to point away from the fork. So each time the fork opens more template, a new primer and a new Okazaki fragment are needed."},
 {at:99,q:"Which enzyme joins Okazaki fragments?",o:["DNA ligase","Primase","Helicase","Topoisomerase"],why:"Pol I first replaces the RNA primers; ligase seals the nick."}
],
pcr:[
 {at:3,q:"Why is Taq polymerase used instead of E. coli polymerase?",o:["It survives the ~95 °C denaturation step","It's more accurate","It doesn't need primers","It copies RNA"],why:"Taq comes from a thermophile, so it isn't destroyed each cycle."},
 {at:5,q:"Put one cycle in order.",o:["Denature → anneal → extend","Anneal → denature → extend","Extend → denature → anneal","Denature → extend → anneal"],why:"Separate strands (~95 °C), let primers bind (~55–65 °C), extend (72 °C)."},
 {at:99,q:"Why do both primers have to point toward each other?",a:"Polymerase extends from each primer's 3′ end. Only if both 3′ ends face the region between them does each new strand contain the other primer's binding site, so the product doubles every cycle."}
],
snp:[
 {at:4,q:"C → T is a…",o:["Transition","Transversion","Indel","Frameshift"],why:"Pyrimidine → pyrimidine."},
 {at:6,q:"Depurination leaves an abasic site with the backbone intact. What can it cause at replication?",o:["An indel or a SNP","Nothing, since the backbone is intact","Only a frameshift","Only a transversion"],why:"The site may be paired with no base (an indel) or with a specific or random base (a SNP)."},
 {at:99,q:"Deamination turns C into U. After two rounds of replication, what pair replaces the original G–C in one descendant?",o:["A–T","G–C","U–A","C–G"],why:"U pairs with A; the next round gives A–T."}
],
str:[
 {at:2,q:"An indel of 4 bp in a coding region causes…",o:["A frameshift","No change","One amino acid substitution","A silent change"],why:"4 isn't a multiple of 3."},
 {at:4,q:"Why do STRs beat SNPs for identifying people?",a:"Each STR locus has many alleles (repeat numbers), so combining a dozen loci gives a nearly unique profile. A SNP usually has just two alleles."},
 {at:99,q:"On a gel, which STR allele runs farthest?",o:["The one with the fewest repeats","The one with the most repeats","The heterozygous one","The one nearest the well"],why:"Smaller DNA migrates faster toward the + electrode."}
],
seq:[
 {at:3,q:"Why does a ddNTP stop chain extension?",o:["It lacks the 3′-OH needed for the next bond","It can't pair with the template","It removes the primer","It's fluorescent"],why:"No 3′-OH, no phosphodiester bond to the next nucleotide."},
 {at:5,q:"Reading a Sanger gel from bottom to top gives the new strand in which direction?",o:["5′→3′","3′→5′","Template 5′→3′","It depends on the ddNTP"],why:"The shortest fragments (bottom) end nearest the primer, the new strand's 5′ end."},
 {at:99,q:"How is the modern automated method different from the four-tube method?",a:"Each ddNTP carries a different fluorescent dye, so one reaction and one capillary suffice; a laser reads the colour of each fragment in size order."}
],
cdog:[
 {at:2,q:"The coding strand reads 5′-ATGGCA-3′. The mRNA reads…",o:["5′-AUGGCA-3′","5′-UACCGU-3′","5′-UGCCAU-3′","3′-AUGGCA-5′"],why:"mRNA = coding strand with U."},
 {at:4,q:"Which feature makes RNA able to act as an enzyme (ribozyme) when DNA usually can't?",a:"RNA is single-stranded, so it folds into complex 3D shapes, helped by extra pairings like G–U wobble, that can form catalytic sites."},
 {at:99,q:"Which gene feature would you find in eukaryotes but not in a typical prokaryotic operon?",o:["Introns","A promoter","A terminator","A start codon"],why:"Prokaryotic genes generally aren't split."}
],
txn:[
 {at:2,q:"How does RNA polymerase start without a primer?",a:"It can begin a chain de novo by joining the first two ribonucleotides directly, so it needs no existing 3′-OH, unlike DNA polymerase."},
 {at:3,q:"The base just upstream of +1 is numbered…",o:["−1","0","+0","−10"],why:"There's no position 0."},
 {at:99,q:"A template strand is written 5′-GGCAT-3′. The mRNA 5′→3′ is…",o:["AUGCC","CCGUA","GGCAU","UACGG"],why:"Reverse complement with U."}
],
proc:[
 {at:2,q:"Which processing steps protect mRNA from degradation?",o:["5′ cap and poly-A tail","Splicing","Translation","Transcription bubble"],why:"Both ends are modified to slow decay."},
 {at:3,q:"An intron is always…",o:["GU … AG","AG … GU","AUG … UAA","GT … AC in the mRNA"],why:"5′ splice site GU, 3′ splice site AG, branch-point A between."},
 {at:4,q:"How can one gene make several different proteins?",a:"Alternative splicing joins different combinations of exons, so different mature mRNAs, and therefore different polypeptides, come from one pre-mRNA."},
 {at:99,q:"When finding an intron, where does the intron start?",o:["At the GU where translation stops matching the polypeptide","At the first AUG","At the stop codon","Anywhere with AG"],why:"Translate from AUG until the codons go wrong; the intron begins at that GU."}
],
trl:[
 {at:2,q:"Most synonymous codons differ at which position?",o:["Third","First","Second","All equally"],why:"Degeneracy is concentrated at the third (wobble) position."},
 {at:3,q:"Anticodon 3′-UAC-5′ reads which codon?",o:["5′-AUG-3′","5′-UAC-3′","5′-CAU-3′","5′-GUA-3′"],why:"Antiparallel complement."},
 {at:5,q:"Walk the chain through the ribosome in one sentence per site.",a:"A: the next charged tRNA arrives. P: holds the tRNA carrying the growing chain; peptidyl transferase moves the chain onto the A-site amino acid. E: after translocation, the empty tRNA leaves."},
 {at:99,q:"What reads a stop codon?",o:["A release factor protein","A stop tRNA","Peptidyl transferase","The E site"],why:"No tRNA has an anticodon for UAA, UAG or UGA."}
],
mut8:[
 {at:2,q:"UAC → UAA is…",o:["Nonsense","Missense","Silent","Frameshift"],why:"UAA is a stop codon."},
 {at:3,q:"How many amino acids does 5′-AUG GCU UUA UGA-3′ encode?",o:["3","4","2","5"],why:"Met-Ala-Leu, then stop."},
 {at:99,q:"Where on a polypeptide is a signal sequence for targeting?",o:["N-terminus","C-terminus","Middle","In the 3′ UTR"],why:"It's made first and recognized by targeting proteins."}
],
tech8:[
 {at:2,q:"Sample A has Cт 18 and sample B Cт 21. Which had more template, and by about how much?",o:["A, about 8×","B, about 8×","A, about 3×","B, about 3×"],why:"Lower Cт = more; 2³ = 8."},
 {at:3,q:"Why does RT-qPCR measure expression but qPCR on genomic DNA doesn't?",a:"Every cell has about the same number of gene copies in its genome; only the amount of mRNA changes with expression. RT turns that mRNA into cDNA to be counted."},
 {at:99,q:"On an SDS-PAGE western, a protein with an extra domain runs…",o:["Less far (higher band)","Farther","The same distance","Off the gel"],why:"Bigger proteins move more slowly through the gel."}
],
switch:[
 {at:2,q:"Why would a bacterium bother turning genes off?",a:"Making RNA and protein costs energy and materials. Expressing lactose enzymes with no lactose around wastes resources a competitor could use to grow faster."},
 {at:3,q:"In an operon, can lacZ be on while lacY is off by regulation alone?",o:["No: one promoter, one transcript, all or nothing","Yes, each has its own operator","Yes, if glucose is present","Only in merozygotes"],why:"Regulation acts on the whole transcript; only a mutation in one gene breaks just that product."},
 {at:4,q:"A repressor that binds DNA only after binding a small molecule is used for…",o:["A repressible operon like trp","An inducible operon like lac","Positive regulation like CAP","Attenuation"],why:"The corepressor (Trp) switches the repressor on."}
],
lac:[
 {at:2,q:"Without peeking: when should the lac operon be ON at high levels?",o:["Lactose present AND glucose low","Lactose present OR glucose low","Glucose present","Lactose absent"],why:"Lactose triggers induction; low glucose lets CAP-cAMP boost it."},
 {at:3,q:"Lecture check: in which medium is the lac operon maximally expressed?",o:["Low glucose, high lactose","Low glucose, low lactose","High glucose, low lactose","High glucose, high lactose"],why:"Lactose removes the repressor and low glucose lets CAP-cAMP enhance."},
 {at:3,q:"What actually binds the repressor to release it?",o:["Allolactose","Lactose","Glucose","cAMP"],why:"Lactose is converted to allolactose, the inducer."},
 {at:99,q:"Predict: Iˢ P⁺ Oᶜ Z⁺ Y⁺, no inducer.",o:["Z and Y expressed","Nothing expressed","Only Z","Only Y"],why:"The superrepressor can't bind an Oᶜ operator, so it can't block it."}
],
mero:[
 {at:2,q:"Why make a merozygote at all?",a:"It puts two different alleles of the lac region in one cell, which shows which allele is dominant and whether a locus acts only on its own DNA (cis) or on both copies (trans)."},
 {at:3,q:"Which is trans-acting?",o:["The lacI repressor","The operator","The promoter","The CAP binding site"],why:"Proteins diffuse; DNA sites only affect their own molecule."},
 {at:99,q:"I⁺ Oᶜ Z⁻ Y⁺ / F′ I⁺ O⁺ Z⁺ Y⁻, no inducer. What's made?",o:["Permease only","β-galactosidase only","Both","Neither"],why:"Y⁺ sits beside Oᶜ (cis, constitutive). Z⁺ sits beside O⁺ with repressor present: off."}
],
capc:[
 {at:2,q:"Glucose is high. What happens to cAMP and CAP?",o:["cAMP falls, CAP can't bind","cAMP rises, CAP binds","CAP binds glucose","The repressor binds CAP"],why:"Glucose inhibits the ATP → cAMP conversion."},
 {at:4,q:"CAP⁻ I⁺ P⁺ O⁺ Z⁺ Y⁺, lactose and no glucose. Level?",o:["+ (minimal)","++ (enhanced)","− (none)","Constitutive ++"],why:"Induced, but without CAP it can't be enhanced."},
 {at:99,q:"Glucose only. An Oᶜ Z⁺ copy and an inducible O⁺ Y⁺ copy (I⁺ present, CAP⁺). Levels?",o:["Z +, Y −","Z ++, Y ++","Z +, Y +","Z −, Y −"],why:"No lactose means no inducer, so Y is off; Oᶜ keeps Z on, but glucose blocks enhancement."},
 {at:99,q:"Talk through the lecture's two-step method on a merozygote of your choice.",a:"Step 1: cross out broken Z/Y and anything after P⁻; check each remaining gene's own operator (cis); then which repressors are around (trans: Iˢ beats I⁺ beats I⁻); decide constitutive / inducible / never. Step 2: if expressed, ++ only when CAP⁺ is present somewhere AND there's no glucose; otherwise +."}
],
trp:[
 {at:2,q:"Rho-independent termination needs which RNA features?",o:["GC-rich stem-loop then a run of U","A C-rich site for Rho","A poly-A tail","A stop codon"],why:"The stem-loop plus weak U–A pairing makes RNA Pol pause and fall off."},
 {at:4,q:"Trp is abundant. What does the trp repressor do?",o:["Binds Trp, then binds the operator: OFF","Releases the operator: ON","Binds cAMP","Nothing; only attenuation acts"],why:"Trp is the corepressor."},
 {at:5,q:"Predict before reading the table: with LOW Trp, where does the ribosome sit and what pairs?",a:"It stalls at the two Trp codons in region 1 because charged tRNA-Trp is scarce. Region 2 is free to pair with 3, so the 3–4 terminator can't form and transcription continues."},
 {at:99,q:"Lecture check: a leader mutation makes 2–3 pairing less likely and 3–4 more likely. Under low Trp, expression is…",o:["Decreased vs wild type","Increased vs wild type","Unchanged","Can't tell"],why:"The terminator (3–4) forms more often even when the ribosome stalls."},
 {at:99,q:"Why can't attenuation work in eukaryotes?",o:["Transcription and translation happen in different compartments","Eukaryotes lack stem-loops","Eukaryotes have no leader sequences","Eukaryotic ribosomes can't stall"],why:"The ribosome has to be translating the leader while RNA Pol is still transcribing it."}
]
}});
