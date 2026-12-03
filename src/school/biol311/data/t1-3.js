/* BIOL 311 final hub · Topics 1–3 (Petersen; Ch 2, 3, 4.1–4.2, 4.4) */
HUB.add({
blocks:[
 {id:"t1",n:1,name:"Single-gene inheritance",prof:"Petersen",c:"#2F5DA8",s:"#DCE6F6",cd:"#8DB0EE",sd:"#16243F"},
 {id:"t2",n:2,name:"Independent assortment",prof:"Petersen",c:"#6B3FA0",s:"#E9E0F4",cd:"#BFA0E8",sd:"#2A1A3D"},
 {id:"t3",n:3,name:"Linkage & mapping",prof:"Petersen",c:"#1F6E8C",s:"#D7EBF2",cd:"#7CC4E0",sd:"#102B36"}
],
topics:[
 {id:"dom",block:"t1",lec:"Petersen · Ch 2",title:"Dominance, alleles & nomenclature"},
 {id:"mend",block:"t1",lec:"Petersen · Ch 2.1–2.6",title:"Segregation, test crosses & sex linkage"},
 {id:"ped",block:"t1",lec:"Petersen · Ch 2.6",title:"Pedigree analysis"},
 {id:"dihy",block:"t2",lec:"Petersen · Ch 3.1–3.2",title:"Dihybrid crosses & the product rule"},
 {id:"chi",block:"t2",lec:"Petersen · Ch 3.3",title:"Chi-square goodness of fit"},
 {id:"link",block:"t3",lec:"Petersen · Ch 4.1–4.2",title:"Linkage & recombination frequency"},
 {id:"tri",block:"t3",lec:"Petersen · Ch 4.2",title:"Three-point testcross & interference"},
 {id:"chil",block:"t3",lec:"Petersen · Ch 4.4",title:"Chi-square test for linkage"}
],
figs:{
 "t1-21":{src:"figs/t1-21.jpg",cap:"ABO blood groups: Iᴬ and Iᴮ are codominant with each other and both completely dominant over i."},
 "t1-22":{src:"figs/t1-22.jpg",cap:"Haplosufficient genes give recessive mutants (one + allele is enough); haploinsufficient genes give dominant mutants."},
 "t1-28":{src:"figs/t1-28.jpg",cap:"Test cross: cross a dominant-phenotype individual to the homozygous recessive tester. All dominant → G/G; 1:1 → G/g."},
 "t1-31":{src:"figs/t1-31.jpg",cap:"Sister chromatids carry identical alleles; non-sister chromatids carry the same (homozygote) or different (heterozygote) alleles."},
 "t1-36":{src:"figs/t1-36.jpg",cap:"Testing for sex linkage with reciprocal crosses: X-linked genes give different F1 and F2 results depending on which parent was mutant."},
 "t1-39":{src:"figs/t1-39.jpg",cap:"Pedigree symbols."},
 "t1-40":{src:"figs/t1-40.jpg",cap:"Autosomal recessive: appears from unaffected (carrier) parents; two affected parents have all affected children; both sexes equally likely."},
 "t1-42":{src:"figs/t1-42.jpg",cap:"Autosomal dominant: no skipped generations; affected individuals have an affected parent; two unaffected parents never have an affected child."},
 "t1-47":{src:"figs/t1-47.jpg",cap:"X-linked recessive (rare): more affected males; an affected father passes it to no children (sons get his Y); all sons of an affected mother are affected."},
 "t1-49":{src:"figs/t1-49.jpg",cap:"X-linked dominant (rare): all daughters and no sons of an affected male are affected; an affected heterozygous female passes it to half her children."},
 "t2-06":{src:"figs/t2-06.jpg",cap:"Independent assortment: in metaphase I each homologous pair lines up independently of the others."},
 "t2-16":{src:"figs/t2-16.jpg",cap:"Dihybrid Punnett square for G/g;W/w selfed: 9 G/–;W/– : 3 G/–;w/w : 3 g/g;W/– : 1 g/g;w/w."},
 "t2-17":{src:"figs/t2-17.jpg",cap:"Branching diagram: treat each gene as its own monohybrid cross and multiply."},
 "t2-32":{src:"figs/t2-32.jpg",cap:"χ² critical values. At p = 0.05: df 1 = 3.841, df 2 = 5.991, df 3 = 7.815. Below the critical value → accept the hypothesis."},
 "t3-14":{src:"figs/t3-14.jpg",cap:"Cis (a⁺b⁺/ab) vs trans (a⁺b/ab⁺) conformations of a linked dihybrid."},
 "t3-17":{src:"figs/t3-17.jpg",cap:"A crossover between two genes in one meiocyte gives 2 parental and 2 recombinant gametes, so % recombinant gametes = ½ × % meiocytes with a crossover."},
 "t3-30":{src:"figs/t3-30.jpg",cap:"Three linked genes: parentals most common, single crossovers in between, double crossovers rarest."},
 "t3-36":{src:"figs/t3-36.jpg",cap:"Why AC + CB > AB: double crossovers look parental for the two outside genes, so they must be added twice to the outside distance."},
 "t3-40":{src:"figs/t3-40.jpg",cap:"Quick middle-gene method: compare parentals (largest classes) with DCOs (smallest); the gene that 'flips' is in the middle."},
 "t3-43":{src:"figs/t3-43.jpg",cap:"Emerson corn map: an – 16.7 cM – f – 4.8 cM – br (21.5 cM). Expected DCO = 0.167 × 0.048 × 879 = 7.04; c = 4/7.04 = 0.57; I = 0.43."},
 "t3-49":{src:"figs/t3-49.jpg",cap:"χ² table with the accept/reject regions at p = 0.05."},
 "t3-50":{src:"figs/t3-50.jpg",cap:"Phenotypic ratios reveal the cross type: 3:1 and 1:1 monohybrid, 9:3:3:1 and 1:1:1:1 dihybrid, unequal classes for linked genes."}
},
notes:{
dom:`
<h4>Core terms</h4>
<ul>
<li><b>Gene</b>: hereditary unit of information. <b>Locus</b>: its position on a chromosome. <b>Allele</b>: one version of a gene at that locus.</li>
<li><b>Genotype</b>: the allele combination. <b>Phenotype</b>: the observable trait.</li>
<li><b>Wild type</b>: most common phenotype in natural populations. <b>Mutant</b>: a deviation caused by an allele change.</li>
<li><b>Dominant</b>: the phenotype seen in heterozygotes. <b>Recessive</b>: seen only in homozygotes. These describe <b>phenotypes</b>, not DNA.</li>
</ul>
<h4>The molecular basis of dominance (protein-units scenarios)</h4>
<div class="tbl"><table><tr><th>Scenario</th><th>Rule</th><th>Mutant allele is…</th></tr>
<tr><td>1</td><td>10 units needed; +/m makes 10</td><td><b>recessive, loss of function</b> (haplosufficient)</td></tr>
<tr><td>2</td><td>20 units needed; +/m makes only 10</td><td><b>dominant, loss of function</b> (haploinsufficient)</td></tr>
<tr><td>2b</td><td>gene should be off; m overproduces</td><td><b>dominant, gain of function</b></td></tr>
<tr><td>3</td><td>20 needed, fewer gives an intermediate</td><td><b>incomplete dominance</b></td></tr>
<tr><td>4</td><td>both alleles' products detected</td><td><b>codominance</b></td></tr></table></div>
<!--fig:t1-22-->
<h4>ABO: more than one dominance pattern in one gene</h4>
<p>Three alleles, four phenotypes. Iᴬ and Iᴮ are <b>codominant</b> (AB shows both antigens); both are completely dominant over <b>i</b> (no antigen). O = i/i (anti-A and anti-B antibodies), A = Iᴬ/Iᴬ or Iᴬ/i, B = Iᴮ/Iᴮ or Iᴮ/i, AB = Iᴬ/Iᴮ (no antibodies).</p>
<!--fig:t1-21-->
<h4>Nomenclature</h4>
<ul>
<li><b>Basic</b>: one letter; upper case dominant, lower case recessive; italicized.</li>
<li><b>Slash</b> = alleles on homologous chromosomes. <b>Semicolon</b> = genes on different chromosomes: <span class="mono">A/a;B/b</span> unlinked; <span class="mono">AB/ab</span> or <span class="mono">Ab/aB</span> linked.</li>
<li><b>Advanced</b>: the symbol comes from the mutant phenotype; the wild-type allele gets a <b>+</b>. Recessive albino: a⁺ (WT, dominant) and a; heterozygote a⁺/a is wild type. Dominant Antennapedia: A (mutant, dominant) and A⁺; A/A⁺ is mutant. With advanced nomenclature, <b>A and a are not the same gene</b>.</li>
</ul>`,
mend:`
<h4>Mendel's first law: equal segregation</h4>
<ul>
<li>Genes come in pairs (alleles); each gamete gets <b>one</b> allele; half the gametes get each allele; fertilization is random.</li>
<li>Monohybrid: pure-line purple × white → F1 all purple → F2 ¾ purple : ¼ white (1 G/G : 2 G/g : 1 g/g).</li>
<li>Physical basis: homologs separate in meiosis I (the chromosomal theory, Sutton & Boveri; confirmed by Morgan). Sister chromatids carry identical alleles.</li>
</ul>
<div class="tbl"><table><tr><th>Cross</th><th>Genotypes</th><th>Phenotypes</th></tr>
<tr><td>A/A × a/a</td><td>all A/a</td><td>all A</td></tr>
<tr><td>A/A × A/a</td><td>½ A/A, ½ A/a</td><td>all A</td></tr>
<tr><td>A/a × a/a</td><td>½ A/a, ½ a/a</td><td>1 A : 1 a</td></tr>
<tr><td>A/a × A/a</td><td>¼ A/A : ½ A/a : ¼ a/a</td><td>3 A : 1 a</td></tr></table></div>
<h4>Test cross</h4>
<p>Cross an individual with the dominant phenotype (G/–) to the homozygous recessive <b>tester</b>. All progeny dominant → G/G; 1 dominant : 1 recessive → G/g. The tester only contributes recessive alleles, so the progeny phenotypes show the gametes of the unknown.</p>
<!--fig:t1-28-->
<h4>Mitosis vs meiosis (what to know)</h4>
<ul><li>Mitosis: one division, two genetically identical diploid cells.</li>
<li>Meiosis: one DNA replication then two divisions → four haploid products. Homologs separate in meiosis I (segregation and independent assortment happen here); sister chromatids separate in meiosis II.</li></ul>
<!--fig:t1-31-->
<h4>Sex linkage and reciprocal crosses</h4>
<ul>
<li>Homogametic sex: matching pair (XX). Heterogametic: XY (birds and many reptiles use ZW with the female heterogametic).</li>
<li><b>Reciprocal cross</b>: swap which parent is mutant. Autosomal genes give the <b>same</b> F1 and F2 either way; sex-linked genes give <b>different</b> results.</li>
<li>Drosophila white eyes: X⁺/X⁺ ♀ × Xʷ/Y ♂ → all red F1; F2 all ♀ red, ½ ♂ white. Reciprocal Xʷ/Xʷ ♀ × X⁺/Y ♂ → F1 ♀ red, ♂ white; F2 1:1 in both sexes.</li>
</ul>
<!--fig:t1-36-->`,
ped:`
<h4>Why pedigrees</h4>
<p>We can't test-cross humans, so we read inheritance from family trees. The <b>propositus</b> is the first family member to come to a geneticist's attention. Families are small, so expect patterns, not exact ratios.</p>
<!--fig:t1-39-->
<h4>Four patterns</h4>
<div class="tbl"><table><tr><th>Pattern</th><th>Tell-tale signs</th></tr>
<tr><td><b>Autosomal recessive</b></td><td>Skips generations: affected children of unaffected carrier parents. Two affected parents → all children affected. Sexes affected equally.</td></tr>
<tr><td><b>Autosomal dominant</b></td><td>No skipping; every affected person has an affected parent. Either sex transmits to either sex. Two affected parents can have unaffected children; two unaffected parents never have affected children.</td></tr>
<tr><td><b>X-linked recessive</b> (rare)</td><td>Mostly males. An affected father passes it to <b>no</b> children (assuming mother isn't a carrier) but all daughters are carriers. <b>All sons</b> of an affected mother are affected.</td></tr>
<tr><td><b>X-linked dominant</b> (rare)</td><td><b>All daughters</b> and <b>no sons</b> of an affected male are affected. A heterozygous affected female passes it to ½ of sons and ½ of daughters.</td></tr></table></div>
<!--fig:t1-40--><!--fig:t1-47-->
<h4>Probabilities from pedigrees</h4>
<ul>
<li><b>Rare disease</b>: assume people marrying into the family are <b>not carriers</b> unless told otherwise. <b>Polymorphisms</b> (e.g. Rh factor) are common, so carriers may marry in.</li>
<li>Unaffected child of two carriers: P(carrier) = <b>2/3</b> (the a/a quarter is excluded because you know they're unaffected).</li>
<li>Independent events multiply: P(first child is an affected daughter) = P(daughter) × P(affected) = ½ × ½ = ¼ for an A/a × a/a dominant cross.</li>
<li>“Their first daughter is affected” is conditional on being a daughter: just P(affected) = ½ for that cross.</li>
</ul>
<!--fig:t1-42--><!--fig:t1-49-->`,
dihy:`
<h4>Mendel's second law: independent assortment</h4>
<p>Different gene pairs on <b>separate chromosomes</b> assort independently during gamete formation, because each homologous pair lines up independently at metaphase I.</p>
<!--fig:t2-06-->
<ul>
<li>A/a;B/b makes four gametes equally: A;B, A;b, a;B, a;b (¼ each).</li>
<li>Unlinked genes give <b>50% recombinant</b> gametes. Recombinant = different from both parental (P0) gametes. If P0 were G/G;w/w × g/g;W/W, F1 gametes G;W and g;w are recombinant.</li>
<li>100 meiocytes → 400 gametes; ¼ are A;b → 100.</li>
</ul>
<h4>Three ways to get ratios</h4>
<ol><li><b>Punnett square</b>: intuitive but slow (16 boxes for a dihybrid).</li>
<li><b>Branching diagram</b>: each gene as its own monohybrid; faster but bulky.</li>
<li><b>Product rule</b> (cross-multiply): best for many genes. P(genotype) = product of each gene's probability.</li></ol>
<!--fig:t2-16-->
<p>Selfed dihybrid: <b>9 A/–;B/– : 3 A/–;b/b : 3 a/a;B/– : 1 a/a;b/b</b>. Dihybrid testcross (A/a;B/b × a/a;b/b): <b>1:1:1:1</b>.</p>
<h4>Product rule examples</h4>
<ul>
<li>A/a;B/b;c/c;d/d × a/a;B/b;C/c;d/d → P(a/a;b/b;c/c;d/d) = ½ × ¼ × ½ × 1 = <b>1/16</b>.</li>
<li>A/a;B/b;C/c;D/d;E/e × A/a;b/b;c/c;D/D;E/e → P(A/A;B/b;c/c;D/d;e/e) = ¼ × ½ × ½ × ½ × ¼ = <b>1/128</b>.</li>
</ul>
<h4>How many progeny for 95% confidence?</h4>
<p>If one progeny has probability p, then P(none of n) = (1 − p)ⁿ. Solve <b>1 − (1 − p)ⁿ = 0.95</b>: n = log(0.05) / log(1 − p), then <b>round up</b>.</p>
<ul><li>p = 1/16 → n = log 0.05 / log(15/16) = 46.4 → <b>47</b>.</li><li>p = 1/128 → <b>382</b>.</li></ul>
<h4>Working backwards from progeny</h4>
<p>Treat each gene separately. A 1:1 split means het × homozygous recessive; 3:1 means het × het; all one phenotype means at least one homozygous dominant parent. Example: thorny white × thorny red giving 33:10:29:11 → thorny 62 : smooth 21 (3:1, S/s × S/s) and white 43 : red 40 (1:1, w/w × W/w) → <b>S/s;w/w × S/s;W/w</b>.</p>
<!--fig:t2-17-->`,
chi:`
<h4>Why χ²</h4>
<p>Real data vary by chance. χ² asks whether the deviation from an expected ratio is small enough to be chance. <b>Null hypothesis</b>: no significant difference between observed and expected.</p>
<h4>Steps</h4>
<ol>
<li>State the hypothesis and the expected ratio.</li>
<li>Add up the total observed.</li>
<li>Expected count for each class = total × expected fraction.</li>
<li>χ² = Σ (O − E)² / E.</li>
<li><b>df = number of classes − 1</b>.</li>
<li>Compare with the critical value at p = 0.05: <b>χ² &lt; critical → accept</b> (p &gt; 0.05, deviation is chance); <b>χ² &gt; critical → reject</b>.</li>
</ol>
<div class="tbl"><table><tr><th>df</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>critical (p = 0.05)</td><td>3.841</td><td>5.991</td><td>7.815</td><td>9.488</td></tr></table></div>
<h4>Lecture examples</h4>
<ul>
<li>A/a × a/a, expect 1:1 of 120: observed 50 red, 70 albino → E = 60 each → χ² = 100/60 + 100/60 = <b>3.34</b> &lt; 3.841 → accept 1:1.</li>
<li>Dihybrid F2 of 500, observed 312 : 109 : 55 : 24 vs 9:3:3:1 (E = 281.25, 93.75, 93.75, 31.25) → χ² = <b>23.54</b>, df 3, critical 7.815 → <b>reject</b> the independent-assortment hypothesis.</li>
</ul>
<p>Accepting doesn't prove the hypothesis; it means the data are consistent with it. With a 95% confidence interval you accept a 5% risk of rejecting a true hypothesis.</p>
<!--fig:t2-32-->`,
link:`
<h4>What linkage is</h4>
<ul>
<li>Genes on the same chromosome are <b>syntenic</b>. Syntenic genes close enough to disrupt independent assortment are <b>linked</b>.</li>
<li>Morgan, pr (purple) and vg (vestigial) in Drosophila: a dihybrid testcross gave far more parental-type progeny than recombinants, and which classes were parental depended on how the P0 alleles were combined.</li>
</ul>
<h4>Diagnosing linkage from a dihybrid testcross</h4>
<ul><li>Two equally frequent <b>parental</b> classes totalling <b>&gt; 50%</b>.</li>
<li>Two equally frequent <b>recombinant</b> classes totalling <b>&lt; 50%</b>.</li>
<li>Parental classes are the <b>largest</b>; they also tell you the F1's phase.</li></ul>
<h4>Cis and trans</h4>
<p><b>Cis</b> (coupling): a⁺b⁺/ab, wild-type alleles on the same homolog. <b>Trans</b> (repulsion): a⁺b/ab⁺. Example: bn⁺ det / bn det⁺ gave 483 striped and 512 mutant-vein parentals with 3 + 2 recombinants: RF = 5/1000 = 0.5%, trans.</p>
<!--fig:t3-14-->
<h4>Crossovers make recombinants</h4>
<ul>
<li>No crossover → only parental gametes. A crossover between the genes in a meiocyte gives 2 parental + 2 recombinant gametes.</li>
<li>So <b>% recombinant gametes = ½ × % meiocytes with a crossover</b>. 100 meiocytes with 20% crossing over → 400 gametes, 40 recombinant, 360 parental.</li>
<li><b>Chiasmata</b>: cross-shaped points where a crossover happened, visible in a tetrad (bivalent).</li>
</ul>
<!--fig:t3-17-->
<h4>Recombination frequency and map distance</h4>
<ul>
<li>RF = recombinants / total progeny. <b>1% RF = 1 map unit (m.u.) = 1 centiMorgan (cM)</b>.</li>
<li>Ab/aB testcross: 129 Ab, 18 AB, 139 aB, 14 ab → RF = 32/300 = <b>10.7 cM</b>.</li>
<li>Farther apart → more crossovers between → higher RF. Max RF is <b>50%</b>: genes ≥ ~50 cM apart look unlinked. Map them via genes in between and add the smaller distances.</li>
<li>A <b>testcross</b> is used because the tester contributes only recessive alleles, so every progeny phenotype shows the F1 gamete directly.</li>
<li>Roughly 1 cM ≈ 1 million bp in humans (lecture conversion).</li>
</ul>`,
tri:`
<h4>Trihybrid testcross</h4>
<ul><li>2ⁿ gamete types for n genes: 8 for three genes. Unlinked → 8 equal classes. Linked → two big parental classes, then two single-crossover (SCO) pairs, and two rare double-crossover (DCO) classes.</li></ul>
<!--fig:t3-30-->
<h4>Recipe</h4>
<ol>
<li><b>Parentals</b> = the two largest classes. They give the F1 genotype and the P0 lines.</li>
<li><b>DCOs</b> = the two smallest classes.</li>
<li><b>Middle gene</b>: compare DCO with parental; the gene that has <b>flipped</b> relative to the other two is in the middle.</li>
<li><b>RF for each adjacent pair</b>: add every class that is recombinant for that pair (SCOs in that interval + DCOs).</li>
<li><b>Outside distance</b> = sum of the two intervals (equivalently, count DCOs <b>twice</b> when computing it directly).</li>
</ol>
<!--fig:t3-40-->
<h4>Why AC + CB &gt; AB without the correction</h4>
<p>A DCO has crossovers on both sides of the middle gene, so the outside genes look parental. Counting pair by pair misses them for the outside interval. Lecture: RF(A–B) = 268/1448 = 18.5 uncorrected; with DCOs (5 + 3) counted twice = 284/1448 = <b>19.6 cM</b> = 13.2 + 6.4. Short distances are more accurate than long ones.</p>
<!--fig:t3-36-->
<h4>Interference</h4>
<ul>
<li>Expected DCO = RF₁ × RF₂ × total.</li>
<li><b>Coefficient of coincidence c = observed DCO / expected DCO</b>; <b>interference I = 1 − c</b>.</li>
<li>I = 0.43 means 43% of expected DCOs were prevented (one crossover inhibits a nearby second one).</li>
</ul>
<div class="warn">Emerson corn: 879 progeny; parentals an (355) and br f (339); DCOs br (2) and an f (2). an–f 16.7 cM, f–br 4.8 cM, an–br 21.5 cM. Expected DCO = 0.167 × 0.048 × 879 = 7.04; c = 4/7.04 = 0.57; I = 0.43. Order an – f – br.</div>
<!--fig:t3-43-->`,
chil:`
<h4>Why the null hypothesis is “unlinked”</h4>
<p>“The genes are linked” doesn't give expected numbers (how linked?). So test the <b>null hypothesis that the genes assort independently</b>: a dihybrid testcross should give 1:1:1:1.</p>
<h4>Lecture example</h4>
<p>142 AB, 133 ab, 113 Ab, 112 aB (500). Expected 125 each → χ² = 2.312 + 0.512 + 1.152 + 1.352 = <b>5.328</b>, df 3, critical 7.815 → accept: likely unlinked.</p>
<h4>Correcting for unequal allele frequencies</h4>
<p>1:1:1:1 assumes every allele is equally frequent and viable. Instead use the observed allele frequencies: f(A) = 255/500 = 0.510, f(a) = 0.490, f(B) = 254/500 = 0.508, f(b) = 0.492. Expected AB = 0.510 × 0.508 × 500 = 129.54, ab 120.54, Ab 125.46, aB 124.46. χ² = <b>4.97</b>. Now only the <b>association</b> is tested, so <b>df = 1</b> (critical 3.84) → <b>reject</b>: likely linked (RF 45%).</p>
<!--fig:t3-49-->
<h4>Reading the ratio</h4>
<!--fig:t3-50-->`
},
cards:[
["dom","Allele","One of two or more versions of a gene that differ in sequence at the same locus.",null],
["dom","Locus","The position of a gene on a chromosome.",null],
["dom","Wild type","The most common phenotype in a population under natural conditions.",null],
["dom","Dominant (definition)","The phenotype seen in heterozygotes.",null],
["dom","Haplosufficient gene","One wild-type copy makes enough product, so loss-of-function mutants are recessive.","t1-22"],
["dom","Haploinsufficient gene","One wild-type copy is not enough, so loss-of-function mutants are dominant.","t1-22"],
["dom","Gain-of-function mutation","Product gets a new function or excess activity; usually dominant.",null],
["dom","Incomplete dominance","Heterozygote is intermediate between the two homozygotes.",null],
["dom","Codominance","Both alleles' products are detectable in the heterozygote (e.g. blood type AB).","t1-21"],
["dom","ABO alleles","Iᴬ and Iᴮ codominant with each other, both completely dominant to i.","t1-21"],
["dom","Semicolon vs slash","Slash: alleles on homologs (linked genes share one). Semicolon: genes on different chromosomes.",null],
["dom","Advanced nomenclature: a⁺/a","Recessive mutant a; wild-type allele a⁺ is dominant; a⁺/a is wild type.",null],
["dom","Advanced nomenclature: A/A⁺","Dominant mutant A (e.g. Antennapedia); A/A⁺ shows the mutant phenotype.",null],
["mend","Mendel's first law","Equal segregation: each gamete gets one allele of a pair, half get each allele.",null],
["mend","Monohybrid F2 genotypic ratio","1 A/A : 2 A/a : 1 a/a (phenotypes 3 : 1).",null],
["mend","Test cross","Cross to a homozygous recessive tester to reveal the unknown's genotype from its gametes.","t1-28"],
["mend","Test cross results","All dominant → homozygous dominant; 1:1 → heterozygous.","t1-28"],
["mend","When do alleles segregate?","Meiosis I, when homologs separate.",null],
["mend","Sister chromatids","Identical copies made by replication; carry the same alleles.","t1-31"],
["mend","Reciprocal cross","Switch which parent is mutant. Same results → autosomal; different → sex-linked.","t1-36"],
["mend","Homogametic vs heterogametic","XX (matching pair) vs XY (unmatched). In ZW species the female is heterogametic.",null],
["mend","Mitosis vs meiosis products","Mitosis: 2 identical diploid cells. Meiosis: 4 haploid cells, genetically different.",null],
["ped","Propositus","The first family member to come to a geneticist's attention.",null],
["ped","Autosomal recessive pedigree clues","Skips generations; unaffected carrier parents; affected × affected → all affected; sexes equal.","t1-40"],
["ped","Autosomal dominant pedigree clues","No skipping; affected have an affected parent; unaffected × unaffected → never affected.","t1-42"],
["ped","X-linked recessive clues","Mostly males; affected father's sons unaffected; all sons of an affected mother affected.","t1-47"],
["ped","X-linked dominant clues","All daughters, no sons, of an affected father are affected.","t1-49"],
["ped","P(carrier) for unaffected child of two carriers","2/3",null],
["ped","Rare disease assumption","People marrying into the family are not carriers unless told otherwise.",null],
["ped","Polymorphism","A variant common in the population (e.g. Rh−), so carriers marrying in are plausible.",null],
["dihy","Mendel's second law","Gene pairs on different chromosomes assort independently into gametes.","t2-06"],
["dihy","Physical basis of independent assortment","Each homologous pair lines up independently at metaphase I.","t2-06"],
["dihy","Dihybrid F2 ratio","9 : 3 : 3 : 1.","t2-16"],
["dihy","Dihybrid testcross ratio","1 : 1 : 1 : 1.",null],
["dihy","Recombinant gamete","A gamete with an allele combination different from both parental (P0) gametes.",null],
["dihy","% recombinant gametes for unlinked genes","50%.",null],
["dihy","Product rule","Probability of independent events together = product of their probabilities.",null],
["dihy","Progeny needed for 95% success","n = log(0.05)/log(1 − p), rounded up.",null],
["dihy","Number of gamete types for n heterozygous genes","2ⁿ.",null],
["chi","χ² formula","χ² = Σ (observed − expected)² / expected.",null],
["chi","Degrees of freedom (goodness of fit)","Number of classes − 1.",null],
["chi","Critical χ² at p = 0.05","df 1: 3.841 · df 2: 5.991 · df 3: 7.815.","t2-32"],
["chi","χ² below the critical value means","p > 0.05: accept the hypothesis; deviation likely due to chance.",null],
["chi","Null hypothesis in χ²","No significant difference between observed and expected.",null],
["link","Syntenic vs linked","Syntenic: on the same chromosome. Linked: close enough to disrupt independent assortment.",null],
["link","Linkage signature in a dihybrid testcross","Parentals > 50% (two big equal classes), recombinants < 50%.",null],
["link","Cis vs trans","Cis a⁺b⁺/ab (WT alleles together); trans a⁺b/ab⁺.","t3-14"],
["link","Recombination frequency","Recombinant progeny / total progeny; 1% = 1 cM = 1 map unit.",null],
["link","Why max RF = 50%","Multiple crossovers between far-apart genes randomize them, mimicking independent assortment.",null],
["link","% recombinant gametes vs % meiocytes with a crossover","Recombinant gametes = ½ × meiocytes with a crossover (only 2 of 4 chromatids recombine).","t3-17"],
["link","Chiasma","Cross-shaped point between non-sister chromatids where a crossover occurred.",null],
["link","Why use a testcross to measure RF","The tester gives only recessive alleles, so each phenotype shows the F1 gamete.",null],
["tri","Parental classes in a 3-point cross","The two largest classes.","t3-30"],
["tri","DCO classes","The two smallest classes.","t3-30"],
["tri","Finding the middle gene","Compare DCOs to parentals: the gene that flipped is in the middle.","t3-40"],
["tri","Correcting the outside distance","Add the DCO classes twice (or sum the two short intervals).","t3-36"],
["tri","Why short distances are more accurate","Long intervals hide double crossovers, which look parental.",null],
["tri","Coefficient of coincidence","c = observed DCO / expected DCO.","t3-43"],
["tri","Interference","I = 1 − c: fraction of expected DCOs prevented.","t3-43"],
["tri","Expected DCOs","RF₁ × RF₂ × total progeny.","t3-43"],
["chil","Null hypothesis when testing for linkage","The genes are unlinked (assort independently).",null],
["chil","Why not test “linked”?","You'd need to know how tightly linked to compute expected values.",null],
["chil","df when correcting for allele frequencies","1 (only the association between the genes is tested).",null]
],
mcq:[
["dom","Only 10 protein units are needed for the wild-type phenotype and each + allele makes 10. A loss-of-function allele m will be:","Recessive",["Dominant","Codominant","Incompletely dominant"],"+/m still makes 10 units, enough for wild type: haplosufficient → recessive mutant.","t1-22",null,1],
["dom","20 units are needed for wild type and each + allele makes 10. A null allele m will be:","Dominant, loss of function",["Recessive, loss of function","Dominant, gain of function","Codominant"],"+/m makes only 10, not enough: haploinsufficient → mutant phenotype in the heterozygote.","t1-22",null,2],
["dom","A gene should normally be nearly off. Allele M produces large amounts of product, and M/+ is mutant. M is:","Dominant gain of function",["Recessive loss of function","Dominant loss of function","Haplosufficient"],"Extra/new activity shows even with one copy.",null,null,2],
["dom","Red × white snapdragons give all pink F1. Selfing pink gives 1 red : 2 pink : 1 white. This is:","Incomplete dominance",["Codominance","Complete dominance","Epistasis"],"The heterozygote is intermediate, and the 1:2:1 phenotype ratio matches genotypes.",null,null,1],
["dom","A person with blood type AB has which genotype and antibodies?","Iᴬ/Iᴮ, no anti-A or anti-B antibodies",["Iᴬ/i, anti-B","i/i, anti-A and anti-B","Iᴬ/Iᴮ, anti-A and anti-B"],"AB has both antigens, so neither antibody.","t1-21",null,1],
["dom","Two type-A parents have a type-O child. Their genotypes must be:","Both Iᴬ/i",["Both Iᴬ/Iᴬ","One Iᴬ/Iᴬ, one Iᴬ/i","Iᴬ/Iᴮ and Iᴬ/i"],"O is i/i, so each parent gave an i.",null,null,2],
["dom","Iᴬ/i × Iᴮ/i parents: probability their child has type O?","1/4",["0","1/2","3/4"],"i from each: ½ × ½.",null,null,2],
["dom","Which written genotype indicates two genes on DIFFERENT chromosomes?","A/a;B/b",["AB/ab","Ab/aB","A B/a b"],"The semicolon separates non-homologous chromosomes.",null,null,1],
["dom","Albinism is recessive. In advanced nomenclature the heterozygote is written:","a⁺/a, wild-type phenotype",["A/a, albino","A⁺/A, albino","a/a⁺, albino"],"Symbol from the mutant (a); wild-type allele a⁺ is dominant.",null,null,2],
["dom","In advanced nomenclature, Antp is a dominant mutation. Which genotype shows the mutant phenotype?","Antp/Antp⁺",["Antp⁺/Antp⁺","antp/antp","None; dominant mutants never show in heterozygotes"],"A dominant mutant shows with one copy.",null,null,2],
["dom","The statement “allele m is recessive” is fundamentally about:","The phenotype of the m/+ heterozygote",["How often m occurs in the population","The DNA sequence of m","Whether m is X-linked"],"Dominance/recessiveness describe heterozygote phenotypes, determined by protein function.",null,null,2],
["dom","Which pair is correctly matched?","Codominance: both allele products detectable in the heterozygote",["Incomplete dominance: both phenotypes appear fully","Haploinsufficiency: mutant is recessive","Gain of function: always recessive"],"Codominance = both expressed; incomplete = intermediate.",null,null,1],
["mend","Pure-line yellow (G/G) × green (g/g). The F2 genotypic ratio is:","1 G/G : 2 G/g : 1 g/g",["3 G/G : 1 g/g","1 G/G : 1 g/g","9 : 3 : 3 : 1"],"Selfing the G/g F1.",null,null,1],
["mend","A yellow seed plant (G/–) is test-crossed and gives 48 yellow : 52 green. Its genotype is:","G/g",["G/G","g/g","Can't tell from a test cross"],"1:1 → heterozygous.","t1-28",null,1],
["mend","Why is the tester in a test cross homozygous recessive?","It contributes only recessive alleles, so progeny phenotypes reveal the unknown's gametes",["It is the most fertile genotype","It cancels out dominance","It prevents crossing over"],"The tester's alleles never mask anything.",null,null,1],
["mend","Mendel's law of equal segregation corresponds to which meiotic event?","Separation of homologous chromosomes in meiosis I",["Separation of sister chromatids in mitosis","DNA replication","Cytokinesis after meiosis II"],"Homologs carrying the two alleles separate in anaphase I.",null,null,2],
["mend","Sister chromatids of a heterozygote G/g carry:","The same allele as each other",["Different alleles, G and g","No alleles until meiosis II","Randomly assorted alleles"],"They're replicated copies; G is with G, g with g (ignoring crossovers).","t1-31",null,1],
["mend","Reciprocal crosses give different F1 results. The gene is most likely:","Sex-linked",["Autosomal recessive","Autosomal dominant","Incompletely dominant"],"Autosomal genes give identical reciprocal results.","t1-36",null,1],
["mend","Drosophila: white-eyed female (Xʷ/Xʷ) × red-eyed male (X⁺/Y). The F1 are:","Red-eyed females and white-eyed males",["All red","All white","Half red, half white in each sex"],"Daughters get X⁺ from dad; sons get Xʷ from mom.","t1-36",null,2],
["mend","From the previous cross (F1 X⁺/Xʷ females × Xʷ/Y males), the F2 shows:","1 red : 1 white in both sexes",["All females red, half males white","3 red : 1 white overall, all whites male","All white"],"Females X⁺/Xʷ or Xʷ/Xʷ; males X⁺/Y or Xʷ/Y.",null,[["F1 female X⁺/Xʷ gives X⁺ or Xʷ (½ each).","F1 male Xʷ/Y gives Xʷ to daughters, Y to sons.","Daughters ½ X⁺/Xʷ (red) ½ Xʷ/Xʷ (white); sons ½ X⁺/Y (red) ½ Xʷ/Y (white)."],["That's the F2 of the other reciprocal (red mother).","Females can be white here because the father is Xʷ.","Many F2 are red."],"Track X from each parent; sons' X comes from mom only."],3],
["mend","In birds (ZW), which sex is heterogametic?","Females (ZW)",["Males (ZW)","Males (ZZ)","Neither"],"Lecture fun fact: ZW species have heterogametic females.",null,null,1],
["mend","Which is TRUE of meiosis but not mitosis?","Homologous chromosomes pair and separate",["Sister chromatids separate","DNA is replicated beforehand","Chromosomes condense"],"Homolog pairing/separation in meiosis I is unique to meiosis.",null,null,1],
["mend","A cross gives 3/4 dominant : 1/4 recessive. The parents were:","Both heterozygous",["One heterozygous, one homozygous recessive","Both homozygous dominant","One homozygous dominant, one heterozygous"],"Monohybrid self pattern.",null,null,1],
["ped","Two unaffected parents have an affected daughter. Which inheritance is ruled out (assuming full penetrance)?","Autosomal dominant and X-linked recessive",["Autosomal recessive","Only X-linked dominant","Nothing can be ruled out"],"AD needs an affected parent; an XR daughter needs an affected father.","t1-40",[["Unaffected parents → trait skipped → recessive.","For an X-linked recessive daughter, her father (one X) would have to be affected.","He isn't, so it must be autosomal recessive; AD (and XD) are out too."],["AR fits perfectly: both parents carriers.","X-linked dominant is also out, but so are AD and XR.","Unaffected parents with an affected daughter is very informative."],"Affected daughter of unaffected father → not X-linked recessive."],3],
["ped","Both parents of II-2 are carriers of an autosomal recessive disease; II-2 is unaffected. P(II-2 is a carrier)?","2/3",["1/2","1/4","3/4"],"Among unaffected offspring (AA, Aa, Aa), 2 of 3 are carriers.",null,null,2],
["ped","An affected man with a rare X-linked recessive disease has children with an unaffected non-carrier woman. Their children:","No affected children; all daughters are carriers",["All sons affected","Half of sons affected","All children affected"],"Sons get his Y; daughters get his affected X.","t1-47",null,2],
["ped","A woman affected by a rare X-linked recessive disease has sons with an unaffected man. Her sons:","All affected",["Half affected","None affected","Only if the father is a carrier"],"Xᵐ/Xᵐ gives every son Xᵐ.","t1-47",null,1],
["ped","Which observation is diagnostic of X-linked dominant inheritance (rare trait)?","An affected man has all affected daughters and no affected sons",["Affected children from two unaffected parents","More affected males than females","Father-to-son transmission"],"Every daughter gets dad's X; sons get his Y.","t1-49",null,2],
["ped","Father-to-son transmission of a trait rules out:","X-linked inheritance",["Autosomal dominant","Autosomal recessive","Nothing"],"Fathers give sons a Y, never an X.",null,null,2],
["ped","An autosomal dominant disease: an affected heterozygote and an unaffected partner. P(their next child is an affected daughter)?","1/4",["1/2","1/8","3/4"],"P(daughter) × P(affected) = ½ × ½.",null,null,2],
["ped","Same couple (affected heterozygote × unaffected, autosomal dominant). P(their first daughter is affected)?","1/2",["1/4","1/8","2/3"],"Given she's a daughter, only P(affected) = ½ matters.",null,[["“Their first daughter” tells you the child is a daughter.","So the sex isn't a probability you multiply in.","P(affected) for A/a × a/a = ½."],["That multiplies in P(daughter) unnecessarily.","No basis.","2/3 is the carrier probability for an unaffected child of two carriers."],"Read carefully: conditional on sex vs sex not yet known."],3],
["ped","For a rare autosomal recessive disease, you assume a person marrying into the family is:","Homozygous normal (not a carrier) unless told otherwise",["A carrier","Affected","Equally likely to be any genotype"],"Carriers of rare alleles are uncommon in the population.",null,null,1],
["ped","Two affected parents have an unaffected child. The trait is most likely:","Autosomal dominant",["Autosomal recessive","X-linked recessive","Mitochondrial"],"Recessive × recessive (affected × affected) gives all affected.","t1-42",null,2],
["ped","An unaffected woman whose brother has a rare X-linked recessive disease (parents unaffected) has a son with an unaffected man. P(son affected)?","1/4",["1/2","1/8","2/3"],"Mother must be a carrier (affected son). The woman is a carrier with P ½; then her son is affected with P ½: ¼.",null,[["The brother (Xᵐ/Y) got Xᵐ from their mother, so mom is X⁺/Xᵐ.","The woman got X⁺ from dad and X⁺ or Xᵐ from mom: P(carrier) = ½ (she's unaffected either way).","If carrier, P(her son gets Xᵐ) = ½. Total ½ × ½ = ¼."],["That assumes she's definitely a carrier.","Extra factor of ½ for sex: it's given as a son.","2/3 applies to autosomal carrier questions, not this."],"Chain the probabilities: carrier status × transmission."],3],
["ped","The Rh− phenotype is common. When working a pedigree for Rh, you should:","Not assume people marrying in are homozygous Rh⁺",["Assume everyone marrying in is Rh⁺/Rh⁺","Treat it as X-linked","Ignore people marrying in"],"Polymorphisms are common, so carriers frequently marry in.",null,null,2],
["dihy","Gene pairs on different chromosomes assort independently because:","Each homologous pair orients independently at metaphase I",["Sister chromatids separate at random","Crossing over is very frequent","Gametes fuse randomly"],"Random orientation of each bivalent.","t2-06",null,1],
["dihy","An A/a;B/b individual has 100 meiocytes complete meiosis. How many A;b gametes form?","100",["25","50","200"],"400 gametes, ¼ are A;b.",null,null,2],
["dihy","P0: G/G;w/w × g/g;W/W. Which F1 gametes are recombinant?","G;W and g;w",["G;w and g;W","G/g;W/w","All four types"],"Recombinant = different from both P0 gametes (G;w and g;W).",null,null,2],
["dihy","Selfing A/a;B/b (unlinked) gives what fraction A/–;b/b?","3/16",["9/16","1/16","1/4"],"¾ × ¼.",null,null,1],
["dihy","A/A;B/B;c/c;D/d;E/e × a/a;B/b;C/c;d/d;E/e. P(A/a;B/B;c/c;d/d;E/e)?","1/16",["1/8","1/32","1/48"],"1 × ½ × ½ × ½ × ½ = 1/16; you'd expect to screen ~16 progeny.",null,[["A/A × a/a → A/a always (1).","B/B × B/b → B/B ½; c/c × C/c → c/c ½.","D/d × d/d → d/d ½; E/e × E/e → E/e ½. Product = 1/16."],["Misses one ½ factor.","Treats E/e as ¼.","Not a product of these factors."],"One gene at a time, then multiply."],2],
["dihy","A/a;B/b;C/c;D/d;E/e × A/a;b/b;c/c;D/D;E/e. P(A/A;B/b;c/c;D/d;e/e)?","1/128",["1/64","1/256","1/32"],"¼ × ½ × ½ × ½ × ¼ = 1/128.",null,null,2],
["dihy","A desired genotype has probability 1/16. How many progeny for a 95% chance of at least one?","47",["16","32","46"],"n = log 0.05 / log(15/16) = 46.4 → round up to 47.",null,[["P(no success in n) = (15/16)ⁿ.","Set 1 − (15/16)ⁿ = 0.95 → (15/16)ⁿ = 0.05.","n = log 0.05 / log 0.9375 = 46.4 → round up: 47."],["16 is the expected wait for one, not 95% certainty.","No basis.","46 progeny gives slightly under 95%."],"Always round up."],3],
["dihy","Yellow round (G/–;W/–) × g/g;w/w gives 91 yellow round and 95 green round. The yellow round parent was:","G/g;W/W",["G/G;W/W","G/G;W/w","G/g;W/w"],"1:1 for colour (G/g), all round (W/W).",null,null,2],
["dihy","Thorny (S) dominant to smooth; red (W) dominant to white. Thorny white × smooth red gives 23 thorny white and 25 thorny red. Parents?","S/S;w/w × s/s;W/w",["S/S;w/w × s/s;W/W","S/s;w/w × s/s;W/w","S/s;W/w × S/s;W/w"],"All thorny → thorny parent S/S; 1:1 colour → W/w × w/w.",null,null,2],
["dihy","Thorny white × thorny red gives 33 thorny white, 10 smooth white, 29 thorny red, 11 smooth red. Parents?","S/s;w/w × S/s;W/w",["S/S;w/w × S/s;W/w","S/s;w/w × S/s;W/W","S/S;w/w × S/S;W/w"],"Thorny:smooth 62:21 ≈ 3:1 → S/s × S/s. White:red 43:40 ≈ 1:1 → w/w × W/w.",null,null,3],
["dihy","How many different gamete genotypes can A/a;B/b;C/c;D/D make?","8",["16","4","6"],"2ⁿ for n heterozygous genes: 2³.",null,null,2],
["dihy","A dihybrid testcross (A/a;B/b × a/a;b/b) of unlinked genes gives:","1 : 1 : 1 : 1",["9 : 3 : 3 : 1","3 : 1","1 : 2 : 1"],"Four gamete types equally from the dihybrid.",null,null,1],
["dihy","Which method is best for a five-gene cross probability?","Product rule (cross-multiplying)",["Punnett square","Branching diagram","Chi-square"],"A Punnett square would have 1024 boxes.",null,null,1],
["chi","Observed 50 red : 70 albino; expected 1:1. χ² is:","3.34",["1.67","20","0.17"],"E = 60 each; 100/60 + 100/60.",null,null,2],
["chi","For a 9:3:3:1 test, degrees of freedom are:","3",["4","1","2"],"4 classes − 1.",null,null,1],
["chi","χ² = 3.34 with df 1 (critical 3.841). You should:","Accept the hypothesis; the deviation is likely chance",["Reject the hypothesis","Conclude the genes are linked","Add more classes"],"Below the critical value → p > 0.05.",null,null,1],
["chi","500 F2 progeny: 312 : 109 : 55 : 24 against 9:3:3:1 gives χ² = 23.5. Conclusion?","Reject independent assortment (χ² > 7.815)",["Accept: 23.5 is under the df 4 critical value","Accept, because the ratio looks close to 9:3:3:1","Can't test without a control group"],"df 3, critical 7.815.",null,null,2],
["chi","Expected 3:1 from 200 progeny; observed 140 : 60. χ² = ?","2.67",["0.67","1.33","20"],"E = 150, 50. (100/150) + (100/50) = 0.67 + 2.00 = 2.67.",null,[["Expected: ¾ × 200 = 150; ¼ × 200 = 50.","(140 − 150)²/150 = 100/150 = 0.667.","(60 − 50)²/50 = 2.000. Sum 2.67 (< 3.841, accept)."],["Only one class.","Divides by the wrong E.","Forgot to divide by E."],"Each term divides by its own expected value."],3],
["chi","Which statement about χ² results is correct?","Accepting the null hypothesis means the data are consistent with it, not that it is proven",["A large χ² supports the hypothesis","A χ² below critical proves the hypothesis","df equals the number of progeny − 1"],"Statistics can only fail to reject.",null,null,2],
["chi","Why can't you use observed counts directly in χ²?","χ² compares observed with expected counts, so percentages or ratios must be converted to counts",["Observed counts are always biased","You can; χ² takes percentages","Expected values are always 25"],"Use actual numbers, not percentages.",null,null,3],
["link","Morgan's testcross of pr⁺pr vg⁺vg females gave 1339 WT, 157 vestigial, 154 purple, 1195 purple vestigial. The genes are:","Linked, with parental classes WT and purple vestigial",["Unlinked, 1:1:1:1","Linked, with parental classes vestigial and purple","Sex-linked"],"Two large equal classes far over 50% → linked; the largest are parental.",null,null,2],
["link","From the same data (1339, 157, 154, 1195), RF between pr and vg is about:","10.9%",["5.4%","21.8%","50%"],"(157 + 154) / 2845 = 0.109.",null,[["Total = 1339 + 157 + 154 + 1195 = 2845.","Recombinants are the small classes: 157 + 154 = 311.","311 / 2845 = 0.109 → 10.9 cM."],["Half of the true value.","Double.","50% would mean unlinked."],"RF = small classes / total."],2],
["link","A dihybrid F1 is a⁺b/ab⁺. It is in:","Trans conformation",["Cis conformation","Unlinked conformation","Coupling phase"],"WT alleles on opposite homologs.","t3-14",null,1],
["link","Genes bn and det testcross: 483 striped, 512 mutant veins, 3 wild type, 2 striped + mutant veins. RF and phase?","0.5%, trans",["0.5%, cis","5%, trans","50%, unlinked"],"(3 + 2)/1000; parentals are single mutants → trans.",null,null,2],
["link","100 meiocytes (AB/ab) have a crossover between A and B in 20% of them. How many parental gametes?","360",["320","80","200"],"400 gametes; each crossover meiocyte gives 2 recombinant of 4 → 40 recombinant, 360 parental.","t3-17",[["100 meiocytes → 400 gametes.","20 meiocytes have a crossover; each makes 2 recombinant + 2 parental gametes → 40 recombinant.","400 − 40 = 360 parental (RF 10%)."],["Treats every gamete from a crossover meiocyte as recombinant.","That's recombinant gametes ×2.","No basis."],"RF = ½ × % meiocytes with a crossover."],3],
["link","Why is the maximum recombination frequency 50%?","Multiple crossovers between distant genes make recombinant and parental gametes equally likely",["Crossovers can only occur in half of meiocytes","Only one chromatid of four recombines","Genes farther than 50 cM are on different chromosomes"],"Far-apart genes behave as if unlinked.",null,null,2],
["link","Ab/aB × ab/ab gives 129 Ab, 18 AB, 139 aB, 14 ab. The A–B distance is:","10.7 cM",["5.3 cM","89.3 cM","32 cM"],"(18 + 14)/300.",null,null,1],
["link","Genes A and D are 80 cM apart by summing intervals. A direct testcross between A and D would show RF ≈:","50%",["80%","40%","0%"],"RF can't exceed 50%; distant genes look unlinked.",null,null,2],
["link","Why does a crossover in one meiocyte give only 50% recombinant products?","Only two of the four chromatids take part in a given crossover",["Only one gamete per meiocyte survives","Crossovers happen in meiosis II","Sister chromatids recombine"],"Two non-sister chromatids exchange; the other two stay parental.","t3-17",null,2],
["link","Syntenic genes 60 cM apart will:","Assort as if unlinked in a single testcross",["Always show 60% recombinants","Never recombine","Show only parental classes"],"RF caps at 50%.",null,null,2],
["tri","In a three-point testcross, the parental classes are:","The two largest classes",["The two smallest classes","Any pair of reciprocal classes","Always the wild-type and triple mutant"],"Parentals need no crossover.",null,null,1],
["tri","Parental types Abc and aBC; DCO types AbC and aBc. The middle gene is:","C",["A","B","Can't tell"],"Compared with parentals, C flipped while A and B kept their parental pairing.","t3-40",null,2],
["tri","Parentals an br⁺ f⁺ and an⁺ br f; DCOs an⁺ br f⁺ and an br⁺ f. The middle gene is:","f",["an","br","Can't tell"],"In the DCOs only f changed partners.",null,[["Parental 1: an, br⁺, f⁺. DCO an br⁺ f: an and br⁺ unchanged, f flipped to f.","Parental 2: an⁺ br f. DCO an⁺ br f⁺: f flipped.","The flipping gene is in the middle: an – f – br."],["an kept its parental partners.","br kept its parental partners.","The DCOs settle it."],"Middle gene = the one that switches in the DCO."],2],
["tri","Lecture data: RF A–B by pairs = 268/1448 = 18.5%, A–C = 13.2%, C–B = 6.4%. Why does 13.2 + 6.4 ≠ 18.5?","Double crossovers between A and B were counted as parental for A–B",["Interference added extra recombinants","The data are wrong","C is not between A and B"],"Adding the DCOs twice gives 284/1448 = 19.6 cM.","t3-36",null,2],
["tri","Corn: 879 progeny, RF an–f = 16.7%, f–br = 4.8%. Expected DCOs?","≈ 7",["≈ 4","≈ 42","≈ 147"],"0.167 × 0.048 × 879 = 7.04.","t3-43",null,2],
["tri","Expected DCO = 7.04, observed = 4. Interference is:","0.43",["0.57","1.76","−0.76"],"c = 4/7.04 = 0.57; I = 1 − 0.57.","t3-43",null,2],
["tri","Interference of 0 means:","Double crossovers occur exactly as often as expected",["No double crossovers happen","All double crossovers are prevented","Genes are unlinked"],"c = 1, I = 0.",null,null,2],
["tri","A three-point testcross: 1000 progeny; SCOs in region I = 120, SCOs in region II = 80, DCOs = 10. The map distances are:","Region I 13 cM, region II 9 cM",["Region I 12 cM, region II 8 cM","Region I 11 cM, region II 7 cM","Region I 14 cM, region II 10 cM"],"Each interval = its SCOs + DCOs: (120+10)/1000 and (80+10)/1000.",null,[["DCOs are recombinant in both intervals.","Region I: (120 + 10)/1000 = 13%.","Region II: (80 + 10)/1000 = 9%; outside = 22 cM."],["Forgot to add the DCOs.","The outside distance corrected is 22, not 21.","Added DCOs twice to each interval."],"Interval RF = its SCOs + DCOs."],3],
["tri","How many phenotypic classes in a trihybrid testcross?","8",["6","4","27"],"2³ gamete types from the F1.",null,null,1],
["tri","With three linked genes, which class pair should be rarest?","Double crossovers",["Parentals","Single crossovers in the smaller interval","Single crossovers in the larger interval"],"Two crossovers needed.","t3-30",null,1],
["tri","Expected DCO = 20, observed = 25. Interference is:","−0.25 (more DCOs than expected)",["0.25","1.25","0.8"],"c = 1.25, I = 1 − 1.25 = −0.25.",null,null,3],
["chil","Why is the null hypothesis for a linkage χ² “the genes are unlinked”?","“Linked” doesn't specify how tightly, so no expected values could be calculated",["Linked genes can't be tested","χ² only works for 1:1 ratios","It makes the test easier to pass"],"Independent assortment predicts 1:1:1:1.",null,null,1],
["chil","142 AB, 133 ab, 113 Ab, 112 aB (500), expecting 1:1:1:1. χ² = 5.33 with df 3 (critical 7.815). Conclusion?","Accept the null: likely unlinked",["Reject: linked","Accept: linked","Reject: the experiment failed"],"5.33 < 7.815.",null,null,2],
["chil","Same data, but expected values corrected for allele frequencies give χ² = 4.97. Now the conclusion is:","Reject: likely linked (df 1, critical 3.84)",["Accept: unlinked (df 3)","Accept: unlinked (df 1)","Can't test"],"Correcting for allele frequencies uses up two more df.",null,[["Using observed allele frequencies, only the association between genes is tested.","That leaves df = 1, critical 3.84.","4.97 > 3.84 → reject independence: likely linked at ~45 cM."],["df isn't 3 after correction.","4.97 exceeds 3.84.","It is testable."],"Correcting for allele frequency → df 1."],3],
["chil","Corrected expected AB with f(A) = 0.510, f(B) = 0.508 and 500 progeny:","129.54",["125","127.5","130.08"],"0.510 × 0.508 × 500.",null,null,2],
["chil","When should you suspect unequal viability of alleles is distorting a linkage test?","When one allele's total (e.g. A vs a) departs noticeably from 50%",["When χ² is exactly 0","When recombinants exceed 50%","Never; viability is always equal"],"Then 1:1:1:1 isn't the right null expectation.",null,null,3]
],
sa:[
["dom","Use the protein-units scenarios to explain how a loss-of-function mutation can be recessive in one gene but dominant in another.",["Phenotype depends on how much functional product is made","Haplosufficient: one + copy enough → mutant recessive","Haploinsufficient: one + copy not enough → mutant dominant","Dominance describes the heterozygote's phenotype"]],
["mend","Explain why reciprocal crosses distinguish autosomal from X-linked genes, using white-eyed Drosophila.",["Reciprocal: swap which sex is mutant","Autosomal: same F1/F2 either way","X-linked: males get their only X from the mother","White ♀ × red ♂ gives white sons and red daughters; reverse gives all red F1"]],
["ped","Describe how you'd distinguish autosomal recessive from X-linked recessive inheritance in a pedigree.",["Both can skip generations","XR: mostly males affected; AR: sexes equal","XR: affected father's sons unaffected, daughters carriers","AR: an affected daughter with an unaffected father rules out XR"]],
["dihy","Explain how meiosis produces Mendel's second law, and why unlinked genes give 50% recombinant gametes.",["Homologous pairs orient independently at metaphase I","Both orientations equally likely","A/a;B/b gives four gamete types in equal frequency","Two of the four differ from the parental combinations: 50%"]],
["chi","Walk through a χ² test for a 3:1 hypothesis, including df and how to decide.",["Expected = total × fraction (¾, ¼)","χ² = Σ(O−E)²/E","df = classes − 1 = 1","Compare with 3.841 at p = 0.05; below → accept"]],
["link","Explain why recombination frequency can be used as a map distance and why it can't exceed 50%.",["Crossovers occur roughly at random along the chromosome","Farther apart → more likely a crossover between → more recombinants","1% RF = 1 cM","Multiple crossovers between distant genes make them look unlinked (max 50%)"]],
["tri","Explain how to find gene order and correct map distances from a three-point testcross.",["Largest two classes are parental, smallest two are DCO","The gene that flips in the DCO is in the middle","Interval RF = SCOs in that interval + DCOs","Outside distance counts DCOs twice (= sum of intervals)"]],
["tri","Define the coefficient of coincidence and interference and say what I = 0.43 means.",["Expected DCO = RF₁ × RF₂ × total","c = observed DCO / expected DCO","I = 1 − c","I = 0.43: 43% of expected double crossovers were prevented"]],
["chil","Why is the null hypothesis in a linkage χ² test “unlinked”, and how does correcting for allele frequencies change the test?",["“Linked” gives no specific expected numbers","Unlinked predicts 1:1:1:1 in a testcross","Unequal allele frequencies/viability can mislead","Use allele frequencies for expected values; df drops to 1"]]
],
probs:[
{t:"ped",lvl:2,title:"Pedigree probabilities",prompt:"<p>A rare autosomal recessive disease. Generation I: two unaffected parents. Generation II: an affected son (II-1) and an unaffected daughter (II-2). II-2 marries an unaffected man from outside the family, and they plan a child.</p><p>(a) Genotypes of the generation I parents? (b) P(II-2 is a carrier)? (c) P(their child is affected)? (d) If II-2 instead married her unaffected cousin whose father was a known carrier, what would P(child affected) be?</p>",hints:["An affected child from unaffected parents means both parents are…","II-2 is unaffected, so exclude a/a before computing.","Rare: the man marrying in is assumed not a carrier. For (d), the cousin's chance of being a carrier is ½ (father A/a, mother assumed A/A)."],sol:"<p><b>(a)</b> Both A/a. <b>(b)</b> 2/3. <b>(c)</b> The outside man is A/A (rare disease), so the child can't be a/a: <b>0</b>.</p><p><b>(d)</b> P(II-2 carrier) × P(cousin carrier) × ¼ = 2/3 × 1/2 × 1/4 = <b>1/12</b>.</p>",keys:["Generation I both heterozygous","P(carrier) = 2/3","Outside spouse assumed non-carrier → 0","Cousin case: 2/3 × 1/2 × 1/4 = 1/12"],fig:"t1-40"},
{t:"mend",lvl:2,title:"Sex linkage from reciprocal crosses",prompt:"<p>In a fly, true-breeding <i>scalloped</i>-wing females × wild-type males give F1 females all wild type and F1 males all scalloped. The reciprocal (wild-type females × scalloped males) gives an all wild-type F1.</p><p>(a) What's the inheritance? (b) Give genotypes of all four F1 classes using X notation. (c) Predict the F2 (sex and phenotype) from the first cross's F1 intercrossed.</p>",hints:["Reciprocal crosses differ → sex linkage.","Sons get their X from mom.","F1 female X⁺/Xˢ × F1 male Xˢ/Y."],sol:"<p><b>(a)</b> X-linked recessive.</p><p><b>(b)</b> Cross 1: females X⁺/Xˢ (WT), males Xˢ/Y (scalloped). Reciprocal: females X⁺/Xˢ, males X⁺/Y, all WT.</p><p><b>(c)</b> Females ½ X⁺/Xˢ (WT) : ½ Xˢ/Xˢ (scalloped); males ½ X⁺/Y : ½ Xˢ/Y. So 1 WT : 1 scalloped in each sex.</p>",keys:["X-linked recessive","F1 genotypes correct in both crosses","F2: 1:1 in each sex"],fig:"t1-36"},
{t:"dihy",lvl:2,title:"Product rule and how many progeny",prompt:"<p>Cross A/a;B/b;C/c;D/d × A/a;B/b;c/c;D/d (all unlinked).</p><p>(a) P(a/a;b/b;c/c;d/d)? (b) P(phenotype A–;B–;C–;D–)? (c) How many progeny for a 95% chance of at least one a/a;b/b;c/c;d/d?</p>",hints:["One gene at a time: A/a × A/a gives ¼ a/a, ¾ A–.","C/c × c/c gives ½ c/c.","n = log(0.05)/log(1 − p), round up."],sol:"<p><b>(a)</b> ¼ × ¼ × ½ × ¼ = <b>1/128</b>.</p><p><b>(b)</b> ¾ × ¾ × ½ × ¾ = <b>27/128</b>.</p><p><b>(c)</b> n = log 0.05 / log(127/128) = 381.95 → <b>382</b>.</p>",keys:["1/128","27/128","382 (rounded up)"]},
{t:"chi",lvl:2,title:"Dihybrid χ²",prompt:"<p>Selfing a dihybrid gives 400 progeny: 241 purple tall, 71 purple dwarf, 64 white tall, 24 white dwarf. Test 9:3:3:1.</p>",hints:["Expected: 225, 75, 75, 25.","Compute each (O−E)²/E.","df = 3; critical 7.815."],sol:"<p>(241−225)²/225 = 1.138; (71−75)²/75 = 0.213; (64−75)²/75 = 1.613; (24−25)²/25 = 0.040. χ² = <b>3.00</b>, df 3, critical 7.815 → <b>accept</b> 9:3:3:1.</p>",keys:["Correct expected values","χ² ≈ 3.00","df 3, critical 7.815","Accept"],fig:"t2-32"},
{t:"tri",lvl:3,title:"Emerson's corn: full three-point cross",prompt:"<p>F1 heterozygous for an (anther), br (brachytic), f (fine) testcrossed to an br f / an br f. Progeny: 355 anther; 339 brachytic, fine; 88 wild type; 55 anther, brachytic, fine; 21 fine; 17 anther, brachytic; 2 brachytic; 2 anther, fine.</p><p>(a) Parental line genotypes. (b) Gene order and map with distances. (c) Interference.</p>",hints:["Largest two classes are parental; write each class as a full three-gene genotype.","Smallest two classes are DCOs; which gene flips?","Each interval's RF = SCOs for that interval + DCOs. Expected DCO = RF₁ × RF₂ × 879."],sol:"<p><b>(a)</b> an br⁺ f⁺ / an br⁺ f⁺ × an⁺ br f / an⁺ br f.</p><p><b>(b)</b> DCOs an⁺ br f⁺ and an br⁺ f: f flips → <b>an – f – br</b>. an–f = (88 + 55 + 2 + 2)/879 = 16.7 cM; f–br = (21 + 17 + 2 + 2)/879 = 4.8 cM; an–br = 21.5 cM.</p><p><b>(c)</b> Expected DCO = 0.167 × 0.048 × 879 = 7.04; c = 4/7.04 = 0.57; <b>I = 0.43</b>.</p>",keys:["Parental genotypes from the two largest classes","f in the middle","an–f 16.7 cM, f–br 4.8 cM","I ≈ 0.43"],fig:"t3-43"},
{t:"link",lvl:1,title:"Linked or not, and which phase?",prompt:"<p>A dihybrid female from a cross of bn⁺bn⁺ det det × bn bn det⁺det⁺ is testcrossed: 483 striped thorax, 512 mutant veins, 3 wild type, 2 striped + mutant veins.</p><p>(a) Are bn and det linked? (b) RF? (c) Cis or trans in the F1?</p>",hints:["Are the two biggest classes far over 50%?","Recombinants are the two small classes.","Which alleles came in together from each parent?"],sol:"<p><b>(a)</b> Yes: 995/1000 parental. <b>(b)</b> 5/1000 = <b>0.5%</b> (0.5 cM). <b>(c)</b> F1 = bn⁺ det / bn det⁺: <b>trans</b>.</p>",keys:["Linked","RF 0.5%","Trans"],fig:"t3-14"},
{t:"chil",lvl:3,title:"χ² for linkage with allele-frequency correction",prompt:"<p>Testcross of A/a·B/b (P0 AB/AB × ab/ab): 142 AB, 133 ab, 113 Ab, 112 aB.</p><p>(a) χ² against 1:1:1:1 and conclusion. (b) Recompute expected values using allele frequencies and give χ², df and conclusion.</p>",hints:["Expected 125 each first.","f(A) = (142 + 113)/500; f(B) = (142 + 112)/500.","After correction, df = 1."],sol:"<p><b>(a)</b> χ² = 2.312 + 0.512 + 1.152 + 1.352 = <b>5.33</b>, df 3, critical 7.815 → accept: unlinked.</p><p><b>(b)</b> f(A) 0.510, f(a) 0.490, f(B) 0.508, f(b) 0.492. Expected AB 129.54, ab 120.54, Ab 125.46, aB 124.46. χ² = <b>4.97</b>, df 1, critical 3.84 → reject: linked (RF 45%).</p>",keys:["χ² 5.33 vs 7.815, accept","Allele frequencies correct","Corrected expected values","χ² 4.97, df 1, reject → linked"],fig:"t3-49"}
]
});
