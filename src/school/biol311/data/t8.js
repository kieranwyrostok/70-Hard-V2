/* BIOL 311 final hub · Topic 8: gene structure, transcription & translation (Banerjee, Nov 2–6; Ch 8.1–8.2, 9.1–9.4) */
HUB.add({
blocks:[{id:"t8",n:8,name:"Transcription & translation",prof:"Banerjee",c:"#B4461F",s:"#F7E0D6",cd:"#F2956F",sd:"#3B1C10"}],
topics:[
 {id:"cdog",block:"t8",lec:"Banerjee · Ch 8.1",title:"Central dogma, RNA & gene structure"},
 {id:"txn",block:"t8",lec:"Banerjee · Ch 8.1",title:"Transcription"},
 {id:"proc",block:"t8",lec:"Banerjee · Ch 8.2",title:"RNA processing, splicing & finding introns"},
 {id:"trl",block:"t8",lec:"Banerjee · Ch 9.1–9.3",title:"Genetic code, tRNA & translation"},
 {id:"mut8",block:"t8",lec:"Banerjee · Ch 9.3–9.4",title:"SNP effects & finishing a protein"},
 {id:"tech8",block:"t8",lec:"Banerjee · Topic 8 techniques",title:"qPCR, RT-qPCR & Western blot"}
],
figs:{
 "t8-03":{src:"figs/t8-03.jpg",cap:"Central dogma terminology: the template (antisense) strand is transcribed; the coding (sense) strand matches the mRNA (with T for U). Protein runs N-terminus → C-terminus."},
 "t8-09":{src:"figs/t8-09.jpg",cap:"Gene structure. Prokaryotes: one promoter + operator drives an operon of several genes, ending at a terminator. Eukaryotes: enhancers/silencers and proximal elements upstream, TATA-box promoter, exons and introns, poly-A signal, terminator."},
 "t8-11":{src:"figs/t8-11.jpg",cap:"Promoters: conserved −35 (TTGACAT) and −10 (TATAAT) boxes in E. coli. Transcription starts at +1; there is no 0; negative numbers are upstream."},
 "t8-12":{src:"figs/t8-12.jpg",cap:"Elongation: RNA Pol opens a 12–22 nt bubble and makes 10–90 nt/s. Genes can sit on either strand, so one gene's template strand can be another gene's coding strand."},
 "t8-14":{src:"figs/t8-14.jpg",cap:"Eukaryotic processing 1 and 2: a modified guanine 5′ cap and a 50–250 nt poly-A tail, both slowing degradation in the cytoplasm."},
 "t8-15":{src:"figs/t8-15.jpg",cap:"Processing 3: introns are cut out and exons joined. The mature mRNA keeps the 5′ UTR, the full coding segment (codons 1–146 here) and the 3′ UTR."},
 "t8-17":{src:"figs/t8-17.jpg",cap:"Splicing: snRNPs bind the three conserved intron sites (5′ GU, branch-point A, 3′ AG); two transesterifications release the intron as a lariat and join the exons."},
 "t8-18":{src:"figs/t8-18.jpg",cap:"Why introns: they can carry regulatory sequences, and alternative splicing lets one gene make several polypeptides (~95% of human multi-exon genes)."},
 "t8-22":{src:"figs/t8-22.jpg",cap:"qPCR: Cт is the cycle at which fluorescence crosses the threshold. More starting template → earlier crossing → lower Cт."},
 "t8-23":{src:"figs/t8-23.jpg",cap:"RT-qPCR compares expression: Sample A crosses at Cт 16, Sample B at Cт 24, so A has more of this mRNA."},
 "t8-26":{src:"figs/t8-26.jpg",cap:"Standard genetic code: 64 codons, 61 for amino acids and 3 stops (UAA, UAG, UGA). AUG = Met and start. Redundant (degenerate): 20 amino acids, 61 codons."},
 "t8-27":{src:"figs/t8-27.jpg",cap:"tRNA: ~80 nt, carries one amino acid at its 3′ end; the anticodon (read 3′→5′) pairs with the codon. Aminoacyl-tRNA synthetase charges it."},
 "t8-28":{src:"figs/t8-28.jpg",cap:"Ribosomes are rRNA + protein. They bind upstream of the start codon: Shine–Dalgarno in prokaryotes, 5′ cap / Kozak sequence in eukaryotes."},
 "t8-29":{src:"figs/t8-29.jpg",cap:"Translation: tRNA-Met (anticodon UAC) binds AUG. A site = incoming aminoacyl-tRNA, P site = tRNA holding the growing chain, E site = exit. The ribosome moves 5′→3′."},
 "t8-30":{src:"figs/t8-30.jpg",cap:"Peptidyl transferase (a ribozyme in the large subunit) forms each peptide bond. At a stop codon a release factor enters the A site and hydrolyzes the polypeptide off the tRNA."},
 "t8-32":{src:"figs/t8-32.jpg",cap:"Silent (synonymous) SNP: the codon changes but still codes the same amino acid."},
 "t8-33":{src:"figs/t8-33.jpg",cap:"Missense (nonsynonymous) SNP: the codon now codes a different amino acid."},
 "t8-34":{src:"figs/t8-34.jpg",cap:"Nonsense SNP: the codon becomes a stop codon, truncating the protein."},
 "t8-36":{src:"figs/t8-36.jpg",cap:"Polyribosomes: many ribosomes translate one mRNA at once to boost expression."},
 "t8-40":{src:"figs/t8-40.jpg",cap:"Western blot sample prep (SDS-PAGE): boil to denature, SDS gives a uniform negative charge, so proteins separate by size."},
 "t8-41":{src:"figs/t8-41.jpg",cap:"Western blot band intensity: a thicker band means more of that protein; no band means none detected."},
 "t8-42":{src:"figs/t8-42.jpg",cap:"Ladder (kDa) for size, Coomassie stain shows all proteins, the antibody blot shows only the target protein."}
},
notes:{
cdog:`
<h4>The central dogma and its vocabulary</h4>
<p>DNA → (transcription) → RNA → (translation) → protein. Transcription keeps the language of nucleotides; translation converts it into amino acids.</p>
<ul>
<li><b>Template / antisense strand</b>: the strand RNA polymerase reads. The RNA is complementary to it.</li>
<li><b>Coding / sense strand</b>: same sequence as the mRNA, with T where the mRNA has U.</li>
<li>A polypeptide runs from the <b>N-terminus (amino)</b> to the <b>C-terminus (carboxyl)</b>, matching the mRNA read 5′→3′.</li>
</ul>
<!--fig:t8-03-->
<h4>DNA vs RNA: three differences</h4>
<div class="tbl"><table><tr><th></th><th>DNA</th><th>RNA</th></tr>
<tr><td>Sugar</td><td>deoxyribose (deoxynucleotides)</td><td>ribose (ribonucleotides, 2′-OH)</td></tr>
<tr><td>Base</td><td>thymine (T)</td><td>uracil (U)</td></tr>
<tr><td>Strands</td><td>double-stranded</td><td>single-stranded</td></tr></table></div>
<h4>Why RNA is so versatile</h4>
<ul><li>Single strands fold into complex 3D shapes.</li>
<li>U can <b>wobble-pair</b> with G as well as pair with A, which adds structural options.</li>
<li><b>Ribozymes</b> are RNA enzymes (e.g. peptidyl transferase in the ribosome).</li>
<li>RNA + protein = <b>ribonucleoproteins</b> (ribosomes, snRNPs).</li></ul>
<h4>RNA classes</h4>
<div class="tbl"><table><tr><th>RNA</th><th>Job</th></tr>
<tr><td>mRNA</td><td>carries information from DNA to protein</td></tr>
<tr><td>rRNA (ncRNA)</td><td>forms ribosomes; makes proteins by translation</td></tr>
<tr><td>tRNA (ncRNA)</td><td>the “translator” that matches codons to amino acids</td></tr>
<tr><td>snRNA (ncRNA)</td><td>intron splicing; regulation of transcription factors</td></tr>
<tr><td>lncRNA (ncRNA)</td><td>regulate gene expression; help with splicing</td></tr></table></div>
<p>Non-coding RNAs are good at recognizing complementary sites, catalyzing reactions and serving as scaffolds for proteins.</p>
<h4>Gene structure</h4>
<ul>
<li><b>Prokaryotes</b>: a promoter and operator control an <b>operon</b>, several genes transcribed together on one mRNA, ending at a terminator.</li>
<li><b>Eukaryotes</b>: upstream regulatory sequence (distal enhancers/silencers, proximal control elements, <b>TATA-box promoter</b>), a transcribed region of <b>exons and introns</b> with a <b>poly-A signal</b> in the last exon, then a terminator and downstream enhancers/silencers.</li>
</ul>
<!--fig:t8-09-->`,
txn:`
<h4>RNA polymerase</h4>
<ul>
<li>Reads the template strand <b>3′→5′</b> and builds RNA <b>5′→3′</b>, antiparallel and complementary.</li>
<li>Starts <b>de novo</b>: unlike DNA polymerase it needs <b>no primer</b> (no free 3′-OH required).</li>
<li>Bacteria have <b>one</b> RNA Pol. Eukaryotes have <b>three</b>; <b>RNA Pol II</b> transcribes protein-coding genes.</li>
</ul>
<h4>Initiation: promoters</h4>
<ul>
<li>Conserved promoter sequences are binding sites for RNA Pol itself (prokaryotes) or for <b>transcription factors</b> that recruit RNA Pol (eukaryotes).</li>
<li>E. coli consensus boxes: <span class="mono">TTGACAT</span> at <b>−35</b> and <span class="mono">TATAAT</span> at <b>−10</b>, 15–17 bp apart.</li>
<li>Transcription starts at the <b>transcription start site (TSS) = +1</b>. There is <b>no 0</b>. Negative positions are <b>upstream</b>, positive positions downstream.</li>
</ul>
<!--fig:t8-11-->
<h4>Elongation</h4>
<ul><li>RNA Pol unwinds 12–22 nt at a time to form the <b>transcription bubble</b>, and synthesizes 10–90 nt per second.</li>
<li><b>Genes can be on either strand.</b> The template for one gene may be the coding strand for another; the promoter's orientation decides which strand is read.</li></ul>
<!--fig:t8-12-->
<h4>Working out the mRNA (comprehension-check method)</h4>
<ol>
<li>Identify which strand is the template.</li>
<li>Write its complement with U for T. This gives the mRNA running <b>opposite</b> to the template.</li>
<li>If the template is written 5′→3′, <b>reverse</b> your answer so the mRNA reads 5′→3′ (i.e. mRNA = reverse complement of the template).</li>
<li>Shortcut: the mRNA equals the <b>coding strand</b> with T→U, same direction.</li>
</ol>
<div class="warn">Lecture check: mRNA 5′-AGGAGGUCCAUGCAGUCAUAAAAAUAA-3′ → template strand 5′→3′ is <span class="mono">TTATTTTTATGACTGCATGGACCTCCT</span> (reverse complement, in DNA letters). Copying the mRNA with T (option A) is the <i>coding</i> strand; anything with U can't be DNA.</div>`,
proc:`
<h4>Eukaryotic pre-mRNA processing (in the nucleus)</h4>
<ol>
<li><b>5′ cap</b>: a modified guanine nucleotide added to the 5′ end.</li>
<li><b>3′ poly-A tail</b>: 50–250 adenines added to the 3′ end.</li>
<li><b>Splicing</b>: introns removed, exons joined.</li>
</ol>
<p>The cap and tail both <b>slow mRNA degradation</b> in the cytoplasm (the cap also helps ribosomes bind). Prokaryotic mRNA is not processed, so transcription and translation can happen at the same time.</p>
<!--fig:t8-14-->
<p><b>Intron</b> = <b>in</b>tervening sequence. <b>Exon</b> = <b>ex</b>pressed sequence. The mature mRNA has: 5′ cap – 5′ UTR – coding segment (start → stop) – 3′ UTR – poly-A tail. UTRs are exon sequence that isn't translated.</p>
<!--fig:t8-15-->
<h4>The spliceosome</h4>
<ul>
<li>Made of <b>snRNPs</b> (snRNAs + proteins). The <b>snRNAs</b> recognize conserved intron sequences by base pairing.</li>
<li>Three conserved sites: the <b>5′ splice site GU</b>, the <b>branch-point A</b>, and the <b>3′ splice site AG</b> (introns start GU…, end …AG).</li>
<li>Two <b>transesterification</b> reactions give two products: the intron as a <b>lariat</b> (degraded) and the joined exons.</li>
</ul>
<!--fig:t8-17-->
<h4>Why have introns?</h4>
<ul><li>They can contain sequences that regulate expression.</li>
<li><b>Alternative splicing</b>: joining exons in different combinations lets one gene encode several polypeptides, so proteins outnumber genes. ~95% of human multi-exon genes are alternatively spliced.</li></ul>
<!--fig:t8-18-->
<h4>Finding the intron (D2L Quiz 6 style)</h4>
<ol>
<li>Get the pre-mRNA 5′→3′ (reverse complement of a template written 5′→3′; or the coding strand with T→U).</li>
<li>Find the first <b>AUG</b>; translate codon by codon and compare with the given polypeptide.</li>
<li>Where the translation stops matching, the intron begins. It must start with <b>GU</b>.</li>
<li>Find the <b>AG</b> that ends it so the codons after it give the rest of the polypeptide and then a stop.</li>
<li>Check: intron = GU…AG, the spliced sequence translates exactly to the given chain, then a stop.</li>
</ol>
<div class="warn">Practice set Q6: template 5′-ATGATCACAGGTCTCGTGTAGGTAACAACATCCCATACCTCCT-3′ → pre-mRNA 5′-AGGAGGUAUGGGAUGU<b>GUUACCUACACGAG</b>ACCUGUGAUCAU-3′. Intron <span class="mono">GUUACCUACACGAG</span>; spliced: AUG GGA UGU | UAC CUG UGA = Met-Gly-Cys-Tyr-Leu-stop.</div>`,
trl:`
<h4>The genetic code</h4>
<ul>
<li>A <b>codon</b> is three nucleotides; codons are <b>non-overlapping</b>.</li>
<li>64 codons: <b>61 code amino acids</b>, <b>3 are stops</b> (UAA, UAG, UGA). AUG codes Met and is the start codon.</li>
<li>20 amino acids, 61 codons → <b>redundancy (degeneracy)</b>: most amino acids have several codons, usually differing at the third base.</li>
<li>The <b>start codon sets the reading frame</b>. Every codon from AUG up to (not including) the stop is expressed, including the start Met.</li>
</ul>
<!--fig:t8-26-->
<h4>tRNA, the translator</h4>
<ul>
<li>A single RNA strand of ~80 nt with an amino-acid attachment site (3′ end) and an <b>anticodon</b>.</li>
<li>Anticodons are read <b>3′→5′</b> and pair antiparallel with the codon. tRNA-Ser with anticodon 3′-AGU-5′ reads codon 5′-UCA-3′.</li>
<li><b>Aminoacyl-tRNA synthetase</b> attaches the right amino acid: free (uncharged) tRNA → charged (aminoacyl) tRNA.</li>
</ul>
<!--fig:t8-27-->
<h4>Ribosomes</h4>
<ul><li>Ribonucleoproteins (rRNA + protein) that couple tRNA anticodons to mRNA codons.</li>
<li>They bind upstream of the start codon: the <b>Shine–Dalgarno sequence</b> in prokaryotes, the <b>5′ cap / Kozak sequence</b> in eukaryotes.</li></ul>
<!--fig:t8-28-->
<h4>Initiation, elongation, termination</h4>
<div class="tbl"><table><tr><th>Site</th><th>Holds</th></tr>
<tr><td><b>A</b> (aminoacyl)</td><td>the incoming charged tRNA, on the next codon</td></tr>
<tr><td><b>P</b> (peptidyl)</td><td>the tRNA carrying the growing polypeptide</td></tr>
<tr><td><b>E</b> (exit)</td><td>the uncharged tRNA, released as the ribosome moves 5′→3′</td></tr></table></div>
<ul>
<li>Starts when charged tRNA-Met (anticodon UAC) pairs with AUG.</li>
<li><b>Peptidyl transferase</b>, a <b>ribozyme</b> in the large subunit, forms the peptide bond between the chain at P and the amino acid at A.</li>
<li>At a stop codon a <b>release factor</b> (protein, not a tRNA) enters the A site and promotes <b>hydrolysis</b> of the bond between polypeptide and tRNA, releasing the chain.</li>
<li><b>Polyribosomes</b>: several ribosomes translate one mRNA at once to raise expression.</li>
</ul>
<!--fig:t8-29--><!--fig:t8-36-->`,
mut8:`
<h4>Effects of SNPs in coding sequence</h4>
<div class="tbl"><table><tr><th>Type</th><th>What changes</th><th>Lecture example</th></tr>
<tr><td><b>Silent / synonymous</b></td><td>codon changes, same amino acid</td><td>GGU → GGA, both Gly</td></tr>
<tr><td><b>Missense / nonsynonymous</b></td><td>different amino acid</td><td>GAC (Asp) → GAA (Glu)… any change of amino acid</td></tr>
<tr><td><b>Nonsense</b></td><td>codon becomes a stop</td><td>UGU (Cys) → UGA (stop)</td></tr></table></div>
<p>Indels that aren't multiples of 3 cause <b>frameshifts</b> (Topic 7); every codon after them is read in a new frame.</p>
<div class="warn">Lecture check: in 5′-AUG CUU GAA UA<b>C</b> ACG-3′ the underlined C becomes A, so UAC (Tyr) → <b>UAA</b>, a stop codon: a <b>nonsense</b> mutation.</div>
<!--fig:t8-34-->
<h4>Reminders for translating a sequence</h4>
<ul><li>Translation almost always begins at a start codon and ends at a stop.</li>
<li>All codons between, including AUG, are in the polypeptide; the stop adds nothing.</li>
<li>Codons don't overlap; the start codon fixes the frame.</li></ul>
<h4>Finishing a functional protein</h4>
<ul>
<li><b>Post-translational modification</b>: side chains modified; macromolecules added (peptide + carbohydrate = glycoprotein); proteins cleaved or subunits joined.</li>
<li><b>Protein targeting</b>: an N-terminal <b>signal sequence</b> binds targeting proteins; nuclear proteins carry a <b>nuclear localization signal</b>.</li>
</ul>`,
tech8:`
<h4>qPCR (quantitative / real-time PCR)</h4>
<ul>
<li>Measures how much of a DNA sequence is in a sample by tracking a fluorescent dye (e.g. <b>SYBR Green</b>) that binds double-stranded DNA. Fluorescence rises as amplicons accumulate, exponentially at first.</li>
<li><b>Cт</b> (threshold cycle) = the cycle at which fluorescence crosses the threshold.</li>
<li><b>More starting template → lower Cт</b> (crosses sooner). Each cycle ideally doubles DNA, so 1 cycle earlier ≈ 2× more template.</li>
<li>No crossing at all (Cт = N/A) → the sequence wasn't detected.</li>
</ul>
<!--fig:t8-22-->
<h4>RT-qPCR: measuring gene expression</h4>
<ol><li>Collect mRNA from the cells/tissue of interest.</li>
<li><b>Reverse transcriptase</b> makes complementary DNA (<b>cDNA</b>) from the RNA.</li>
<li>Run qPCR on the cDNA. Lower Cт = more mRNA = higher expression.</li></ol>
<div class="warn">Practice set Q7: Cт 26 (A), 14 (B), N/A (C) → B expresses TET1 most, A expresses it less, C doesn't express it.</div>
<!--fig:t8-23-->
<h4>Western blot</h4>
<ul>
<li>Uses: detect a specific protein in a mixture, find its <b>size</b>, and compare its <b>level of expression</b>.</li>
<li><b>SDS-PAGE</b> prep: boil to denature; <b>SDS</b> coats proteins with uniform negative charge, so they separate by <b>size</b> on a polyacrylamide gel (smaller run farther).</li>
<li>Proteins are transferred to a membrane and probed with a <b>primary antibody</b> against the target, then a labelled <b>secondary antibody</b>.</li>
<li>A <b>molecular-weight ladder</b> (kDa) gives sizes; <b>Coomassie</b> stains all proteins; the blot shows only the target. Thicker band = more protein; no band = none.</li>
</ul>
<div class="warn">Practice set Q5 logic: a version with 30 extra leucines is <b>larger</b>, so it runs <b>less far</b> (higher band). Compare each sample's band to the control lane's two bands for identity, and compare band thickness for amount.</div>
<!--fig:t8-41--><!--fig:t8-42-->`
},
cards:[
["cdog","Template (antisense) strand","The DNA strand RNA polymerase reads; the mRNA is complementary and antiparallel to it.","t8-03"],
["cdog","Coding (sense) strand","The DNA strand with the same sequence as the mRNA (T in place of U), same direction.","t8-03"],
["cdog","Three differences between DNA and RNA","Deoxyribose vs ribose; T vs U; double- vs single-stranded.",null],
["cdog","Wobble pairing","In RNA, U can pair with G as well as A, adding structural complexity.",null],
["cdog","Ribozyme","An RNA molecule that catalyzes a reaction (e.g. peptidyl transferase in the ribosome).",null],
["cdog","Ribonucleoprotein","A complex of RNA + protein, e.g. ribosomes and snRNPs.",null],
["cdog","rRNA","Non-coding RNA that forms ribosomes and carries out protein synthesis.",null],
["cdog","snRNA","Small nuclear RNA: splices introns (as part of snRNPs) and helps regulate transcription factors.",null],
["cdog","lncRNA","Long non-coding RNA: regulates gene expression and helps with splicing.",null],
["cdog","Operon","Prokaryotic cluster of genes under one promoter/operator, transcribed together and ending at a terminator.","t8-09"],
["cdog","Parts of a eukaryotic gene, 5′ → 3′","Enhancer/silencer → proximal elements → TATA-box promoter → exons/introns (poly-A signal in last exon) → terminator → downstream enhancer/silencer.","t8-09"],
["cdog","N-terminus vs C-terminus","Polypeptides are made from the amino (N) end to the carboxyl (C) end, matching mRNA read 5′→3′.",null],
["txn","Direction RNA Pol reads and builds","Reads template 3′→5′; builds RNA 5′→3′.",null],
["txn","Does RNA polymerase need a primer?","No. It starts de novo; it doesn't need a free 3′-OH.",null],
["txn","How many RNA polymerases?","Bacteria: one. Eukaryotes: three; RNA Pol II makes mRNA of protein-coding genes.",null],
["txn","Promoter","Conserved DNA sequence where RNA Pol (prokaryotes) or transcription factors that recruit it (eukaryotes) bind.","t8-11"],
["txn","E. coli promoter consensus","−35 box TTGACAT and −10 box TATAAT, 15–17 bp apart.","t8-11"],
["txn","+1 position","The transcription start site. No 0 position; negative numbers are upstream.","t8-11"],
["txn","Transcription bubble","The 12–22 nt stretch of DNA RNA Pol unwinds as it moves.","t8-12"],
["txn","Transcription speed","10–90 nucleotides per second.",null],
["txn","Can two genes use opposite strands?","Yes: one gene's template strand can be another gene's coding strand; promoter orientation decides.","t8-12"],
["txn","Template strand given 5′→3′: how to get mRNA 5′→3′","Take the reverse complement and write U for T.",null],
["proc","Three eukaryotic pre-mRNA modifications","5′ modified-G cap, 3′ poly-A tail (50–250 A), and splicing out of introns.","t8-14"],
["proc","Why add cap and poly-A tail?","They slow mRNA degradation in the cytoplasm (cap also aids ribosome binding).","t8-14"],
["proc","Intron vs exon","Intron = intervening sequence (removed). Exon = expressed sequence (kept, includes UTRs).","t8-15"],
["proc","UTR","Untranslated region: exon sequence before the start codon (5′ UTR) or after the stop (3′ UTR).","t8-15"],
["proc","Spliceosome","Machine of snRNPs that removes introns; its snRNAs recognize conserved intron sites.","t8-17"],
["proc","Three conserved intron sites","5′ splice site GU, branch-point A, 3′ splice site AG.","t8-17"],
["proc","Products of splicing","The intron as a lariat (degraded) and the joined exons; made by two transesterification reactions.","t8-17"],
["proc","Alternative splicing","Joining exons in different combinations so one gene encodes several polypeptides (~95% of human multi-exon genes).","t8-18"],
["proc","Why can prokaryotes translate during transcription?","No nucleus and no processing, so ribosomes can load onto mRNA while it's still being made.",null],
["proc","Find-the-intron first step","Make the pre-mRNA 5′→3′, find the first AUG, translate until it stops matching the polypeptide.",null],
["trl","Codon","Three non-overlapping nucleotides that encode one amino acid (or stop).","t8-26"],
["trl","How many codons code amino acids?","61 of 64; 3 are stops.","t8-26"],
["trl","The three stop codons","UAA, UAG, UGA.","t8-26"],
["trl","Start codon","AUG, coding Met; it sets the reading frame.","t8-26"],
["trl","Degeneracy (redundancy)","More codons (61) than amino acids (20), so most amino acids have several codons.","t8-26"],
["trl","Anticodon orientation","Read 3′→5′, pairing antiparallel with the 5′→3′ codon.","t8-27"],
["trl","Aminoacyl-tRNA synthetase","Enzyme that charges each tRNA with its correct amino acid.","t8-27"],
["trl","Shine–Dalgarno sequence","Prokaryotic ribosome-binding site upstream of the start codon.","t8-28"],
["trl","Eukaryotic ribosome recruitment","The 5′ cap / Kozak sequence.","t8-28"],
["trl","A site","Aminoacyl site: the incoming charged tRNA binds the next codon here.","t8-29"],
["trl","P site","Peptidyl site: holds the tRNA attached to the growing polypeptide.","t8-29"],
["trl","E site","Exit site: the uncharged tRNA leaves from here as the ribosome moves 5′→3′.","t8-29"],
["trl","Initiator tRNA","Charged tRNA-Met with anticodon 3′-UAC-5′, pairing with AUG.","t8-29"],
["trl","Peptidyl transferase","Ribozyme in the large subunit that forms the peptide bond between the chain (P) and the new amino acid (A).","t8-30"],
["trl","How translation ends","A release factor binds the stop codon in the A site and hydrolyzes the polypeptide–tRNA bond.","t8-30"],
["trl","Polyribosome","Several ribosomes translating one mRNA at once to increase expression.","t8-36"],
["mut8","Silent (synonymous) mutation","Base change that keeps the same amino acid (often third-position).","t8-32"],
["mut8","Missense (nonsynonymous) mutation","Base change that substitutes a different amino acid.","t8-33"],
["mut8","Nonsense mutation","Base change that creates a stop codon, truncating the protein.","t8-34"],
["mut8","Signal sequence","N-terminal stretch of a polypeptide that binds targeting proteins to send it to a location.",null],
["mut8","Nuclear localization signal","Sequence marking a protein for import into the nucleus.",null],
["mut8","Post-translational modifications (examples)","Side-chain modification, adding carbohydrate (glycoprotein), cleavage, joining subunits.",null],
["tech8","What qPCR measures","Amount of a DNA sequence in a sample, via fluorescence of a DNA-binding dye (SYBR Green).","t8-22"],
["tech8","Cт value","Cycle number where fluorescence crosses the threshold. Lower Cт = more starting template.","t8-22"],
["tech8","Cт = N/A","Fluorescence never crossed the threshold: target not detected (not expressed).",null],
["tech8","RT-qPCR","Reverse transcriptase makes cDNA from mRNA, then qPCR quantifies it: measures gene expression.","t8-23"],
["tech8","Western blot uses","Detect a specific protein, estimate its size, compare its expression level.",null],
["tech8","Why boil and add SDS?","Denature proteins and give them a uniform negative charge so they separate by size.","t8-40"],
["tech8","Primary vs secondary antibody","Primary binds the target protein; labelled secondary binds the primary to make it visible.",null],
["tech8","Coomassie stain vs blot","Coomassie shows all proteins in a lane; the antibody blot shows only the target.","t8-42"],
["tech8","Which runs farther on SDS-PAGE?","The smaller protein.",null]
],
mcq:[
["cdog","An mRNA reads 5′-AUGGCA-3′. Which DNA strand has the same sequence (with T for U)?","The coding (sense) strand",["The template (antisense) strand","Both strands, read in opposite directions","Neither; DNA never matches mRNA"],"The coding strand matches the mRNA base for base (T↔U); the template is complementary to it.","t8-03",[["The RNA is made complementary to the template.","So the RNA has the same sequence as the strand that pairs with the template.","That strand is the coding strand."],["The template is complementary to the mRNA, not identical.","Each strand is only one sequence; reading it backwards doesn't make it the other.","The coding strand matches it exactly apart from T/U."],"Coding strand = mRNA (T for U). Template = complement."],1],
["cdog","Which is NOT one of the three differences between DNA and RNA given in lecture?","DNA uses phosphodiester bonds, RNA uses peptide bonds",["Deoxyribose vs ribose sugar","T vs U","Double- vs single-stranded"],"Both DNA and RNA backbones are phosphodiester; peptide bonds join amino acids.",null,null,1],
["cdog","Which property lets RNA form more varied structures than DNA?","U can wobble-pair with G as well as pairing with A",["RNA contains thymine","RNA is always double-stranded","RNA lacks a sugar–phosphate backbone"],"Wobble G–U pairing adds pairing options within one folding strand.",null,null,1],
["cdog","Which RNA acts as the 'translator' during protein synthesis?","tRNA",["rRNA","snRNA","lncRNA"],"tRNA reads codons with its anticodon and brings the matching amino acid.",null,null,1],
["cdog","snRNAs are mainly responsible for:","Recognizing conserved intron sequences during splicing",["Carrying amino acids to the ribosome","Forming the ribosome's large subunit","Coding for polypeptides"],"snRNAs in snRNPs base-pair with the GU, branch-point A and AG sites.",null,null,1],
["cdog","A ribonucleoprotein is:","A complex of RNA and protein, such as a ribosome",["A protein that is translated from rRNA","An RNA that codes for a protein","An enzyme that makes RNA from DNA"],"Ribosomes and snRNPs are RNA–protein complexes.",null,null,1],
["cdog","Which feature is found in a typical prokaryotic gene region but NOT a eukaryotic one, as drawn in lecture?","An operator next to a promoter controlling several genes in one transcript",["A promoter","A terminator","Exons"],"Operons (promoter + operator + several genes) are prokaryotic; eukaryotic genes are usually one gene per promoter with introns.","t8-09",[["Both diagrams have promoters and terminators.","Only the prokaryotic one has an operator and multiple genes (A–E) in one unit.","Eukaryotic genes have exons and introns instead."],["Both have promoters.","Both have terminators.","Exons are a eukaryotic feature in the lecture diagram; prokaryotic genes aren't split."],"Operon = prokaryotic; exons/introns = eukaryotic."],2],
["cdog","Where is the poly-A signal sequence located in a eukaryotic gene?","In the last exon, before the terminator",["In the promoter","In the first intron","Upstream of the TATA box"],"The lecture diagram puts the poly-A signal inside the final exon, just before the terminator.","t8-09",null,2],
["cdog","A ribozyme found in every ribosome is:","Peptidyl transferase",["Aminoacyl-tRNA synthetase","Release factor","RNA polymerase II"],"Peptidyl transferase activity belongs to rRNA in the large subunit.",null,null,2],
["cdog","Two genes lie next to each other on the same chromosome. Gene 1's mRNA matches the top strand; gene 2's mRNA matches the bottom strand. This means:","Gene 1 uses the bottom strand as template, gene 2 uses the top strand",["Both genes use the top strand as template","One of the genes cannot be transcribed","The genes must be in different operons that share a promoter"],"mRNA matches its coding strand, so each gene's template is the opposite strand. Genes can sit on either strand.","t8-12",[["mRNA = coding strand (T→U).","Gene 1's coding strand is top, so its template is bottom.","Gene 2's coding strand is bottom, so its template is top."],["Then both mRNAs would match the bottom strand.","Either strand can serve as template; promoters set which.","Operon genes share one promoter and one direction, so they'd use the same strand."],"Template is always the strand opposite to the one the mRNA matches."],2],
["txn","RNA polymerase synthesizes RNA in which direction, reading the template in which direction?","Builds 5′→3′, reads the template 3′→5′",["Builds 3′→5′, reads 5′→3′","Builds 5′→3′, reads 5′→3′","Either direction, depending on the promoter"],"Like DNA polymerase, it adds to a 3′ end, so the template is read 3′→5′.",null,null,1],
["txn","How does RNA polymerase differ from DNA polymerase in starting synthesis?","It needs no primer and starts de novo",["It needs an RNA primer made by primase","It needs a DNA primer","It can only extend existing RNA"],"RNA Pol initiates on its own at the promoter.",null,null,1],
["txn","Which eukaryotic RNA polymerase transcribes protein-coding genes?","RNA Pol II",["RNA Pol I","RNA Pol III","The single bacterial RNA Pol"],"Eukaryotes have three; Pol II makes pre-mRNA.",null,null,1],
["txn","In prokaryotes RNA Pol binds the promoter directly. In eukaryotes:","Transcription factors bind the promoter and recruit RNA Pol",["RNA Pol binds the terminator first","Ribosomes recruit RNA Pol","No promoter is needed"],"Eukaryotic promoters are bound by TFs that bring in RNA Pol II.",null,null,1],
["txn","A base sits 10 nucleotides before the transcription start site. Its position is:","−10",["−9","0","+10"],"The TSS is +1, there is no 0, and upstream positions are negative, so 10 nt upstream is −10.","t8-11",[["TSS = +1.","The base just upstream of +1 is −1 (no 0).","Counting 10 bases upstream gives −10."],["−9 would count a 0 position, which doesn't exist.","There is no position 0.","Positive numbers are downstream."],"No zero: …−2, −1, +1, +2…"],2],
["txn","The E. coli −10 consensus sequence is:","TATAAT",["TTGACAT","TATA box at −30","AUG"],"−35 is TTGACAT; −10 is TATAAT.","t8-11",null,1],
["txn","Which statement about the transcription bubble is correct?","RNA Pol unwinds about 12–22 nt of DNA at a time",["It contains an RNA primer","It is opened by helicase ahead of RNA Pol","It forms only at the terminator"],"RNA Pol itself opens a short bubble that travels with it.","t8-12",null,1],
["txn","You isolate mRNA 5′-AGGAGGUCCAUGCAGUCAUAAAAAUAA-3′. The DNA template strand written 5′→3′ is:","TTATTTTTATGACTGCATGGACCTCCT",["AGGAGGTCCATGCAGTCATAAAAATAA","AGGAGGUCCAUGCAGUCAUAAAAAUAA","UUAUUUUUAUGACUGCAUGGACCUCCU"],"Template = reverse complement of the mRNA, in DNA letters.",null,[["The template is complementary and antiparallel to the mRNA.","Complement of the mRNA, read from its 3′ end, gives the template 5′→3′.","Use T, not U, because it's DNA."],["That's the coding strand: same as mRNA with T.","That's the mRNA itself.","Right letters order but it contains U, so it isn't DNA."],"Template 5′→3′ = reverse complement of mRNA (DNA letters)."],2],
["txn","A template strand reads 3′-TACGGATTC-5′. The mRNA is:","5′-AUGCCUAAG-3′",["5′-UACGGAUUC-3′","5′-GAAUCCGUA-3′","5′-AUGCCTAAG-3′"],"Complement each base (A→U) and keep antiparallel: mRNA 5′-AUGCCUAAG-3′.",null,null,2],
["txn","A template strand is written 5′-CTTAGGCAT-3′. The mRNA, written 5′→3′, is:","AUGCCUAAG",["GAAUCCGUA","CUUAGGCAU","GUACGGAUUC"],"Reverse complement of CTTAGGCAT is ATGCCTAAG → AUGCCUAAG.",null,[["Template 5′-CTTAGGCAT-3′; its complement aligned is 3′-GAATCCGTA-5′.","As RNA, reading 5′→3′: AUGCCUAAG.","Check: it starts with AUG, a sensible start."],["Complemented but not reversed: that's written 3′→5′.","That's the template itself with U.","Has an extra base and wrong pairing."],"Template written 5′→3′ → reverse complement it."],3],
["txn","A coding strand reads 5′-ATGAAACCC-3′. The mRNA is:","5′-AUGAAACCC-3′",["5′-UACUUUGGG-3′","5′-GGGUUUCAU-3′","3′-AUGAAACCC-5′"],"mRNA = coding strand with U for T, same direction.",null,null,1],
["txn","The promoter of gene X points leftward on the drawn chromosome (top strand written 5′→3′ left to right). Which strand is gene X's template?","The top strand",["The bottom strand","Both strands","Can't be transcribed leftward"],"RNA is made 5′→3′ moving left, so the template must run 3′→5′ in that direction: that's the top strand (5′ at left means reading right-to-left goes 3′→5′).",null,[["RNA Pol moves in the direction of transcription, here leftward.","It reads its template 3′→5′ as it moves.","Moving leftward, the top strand (5′ left, 3′ right) is read 3′→5′. So top = template."],["The bottom strand runs 3′ left to 5′ right; reading it leftward would be 5′→3′, impossible.","Only one strand is template for a given gene.","Genes can face either way; orientation just picks the strand."],"Leftward genes use the top strand as template (top written 5′→3′ L→R)."],3],
["txn","Which statement is true of transcription but not DNA replication?","Only one strand of a given gene region is copied",["New strands are made 5′→3′","Nucleotides are added to a 3′-OH","The product is complementary to its template"],"Replication copies both strands; a gene is transcribed from its template only.",null,null,2],
["proc","True or false: in eukaryotes, pre-mRNA gets a 5′ guanine cap, a 3′ poly-A tail, and has its exons spliced out by the spliceosome.","False: introns, not exons, are spliced out",["True","False: the cap is added to the 3′ end","False: the poly-A tail is added to the 5′ end"],"Practice set Q2 trap: exons are kept; introns are removed.",null,null,1],
["proc","The 5′ cap and poly-A tail both:","Slow mRNA degradation in the cytoplasm",["Are translated into the N- and C-termini","Are added in the cytoplasm after export","Act as splice sites"],"Lecture: both modifications protect the mRNA from degradation.","t8-14",null,1],
["proc","How long is a typical poly-A tail?","50–250 adenines",["3 adenines","About 10 adenines","Over 5,000 adenines"],"Lecture gives 50–250 A.","t8-14",null,1],
["proc","Which sequences are present in a mature eukaryotic mRNA?","5′ UTR, coding exons and 3′ UTR",["Introns and exons","Only the coding segment","Promoter, exons and terminator"],"UTRs are exon sequence; introns are removed; promoters and terminators are DNA elements not transcribed into the mature message.","t8-15",null,2],
["proc","The three conserved intron sites recognized by snRNPs are:","5′ GU, branch-point A, 3′ AG",["5′ AG, branch-point G, 3′ GU","AUG, UAA, poly-A","TATA box, −35, −10"],"Introns begin GU, end AG, with a branch-point A in between.","t8-17",null,1],
["proc","The intron removed by the spliceosome is released as:","A lariat that is degraded",["A circular exon","A tRNA","A short peptide"],"Two transesterifications release the intron as a lariat loop.","t8-17",null,1],
["proc","Splicing is catalyzed by:","Two transesterification reactions in the spliceosome",["Peptidyl transferase","RNA polymerase II","Hydrolysis by a release factor"],"Lecture: the spliceosome catalyzes two transesterifications.","t8-17",null,2],
["proc","Alternative splicing explains why:","Humans make many more distinct proteins than they have genes",["Prokaryotes have operons","Some genes lack promoters","mRNAs have poly-A tails"],"Different exon combinations from one gene give different polypeptides.","t8-18",null,1],
["proc","Which is true of prokaryotes but not eukaryotes?","Transcription and translation of a gene can happen at the same time",["Multiple ribosomes can translate one mRNA","tRNAs have anticodons","Polypeptides are modified after translation"],"Practice set Q3: no nucleus and no processing lets ribosomes load on mRNA while it's still made.",null,[["In prokaryotes there's no nuclear envelope separating DNA from ribosomes.","mRNA needs no cap, tail or splicing before use.","So ribosomes start translating the 5′ end while RNA Pol is still transcribing."],["Polyribosomes occur in both.","All tRNAs have anticodons.","Post-translational modification happens in both."],"Coupled transcription–translation = prokaryotes."],2],
["proc","An intron must begin and end with which bases in the pre-mRNA?","GU … AG",["AG … GU","AUG … UAA","GT … AG in the mRNA"],"5′ splice site GU, 3′ splice site AG. (In DNA coding strand: GT…AG; in RNA: GU…AG.)",null,null,1],
["proc","Pre-mRNA 5′-CC AUG GCA GUAAGCCUAG UUC UGA-3′ encodes Met-Ala-Phe. Which is the intron?","GUAAGCCUAG",["GCAGUAAGCC","UAAGCCUAGU","AGUAAGCCUAG"],"Translate from AUG: AUG (Met) GCA (Ala) then GUA… (Val) doesn't match Phe. The intron starts at that GU and ends at the AG before UUC (Phe), UGA (stop).",null,[["AUG = Met, GCA = Ala: matches.","Next codon GUA would be Val, but the chain needs Phe: the intron starts here, and it starts with GU ✓.","Find an AG so that what follows is UUC (Phe) then a stop: …CCUAG | UUC UGA. Intron = GUAAGCCUAG."],["Removing GCAGUAAGCC deletes the Ala codon and doesn't start with GU.","Doesn't start with GU or end with AG.","Starts with AG, not GU."],"Translate until it breaks; intron = GU…AG that restores the chain."],3],
["proc","A find-the-intron problem gives the template strand 5′→3′. Your first step is:","Take its reverse complement (with U) to get the pre-mRNA 5′→3′",["Translate the template directly from its first ATG","Remove every GT…AG in the template","Complement it without reversing and translate"],"The pre-mRNA is the reverse complement of a template written 5′→3′; then find AUG and translate.",null,null,2],
["proc","Practice set Q6: the template 5′-ATGATCACAGGTCTCGTGTAGGTAACAACATCCCATACCTCCT-3′ makes Met-Gly-Cys-Tyr-Leu. The intron (5′→3′) is:","GUUACCUACACGAG",["GUGAUCAU","GGGAUGUGUUAC","GUAUGGGAUG"],"Pre-mRNA AGGAGGUAUGGGAUGU|GUUACCUACACGAG|ACCUGUGAUCAU: AUG GGA UGU then intron, then UAC CUG UGA.",null,[["Pre-mRNA = reverse complement: AGGAGGUAUGGGAUGUGUUACCUACACGAGACCUGUGAUCAU.","AUG GGA UGU = Met Gly Cys; next unspliced codon GUU would be Val, not Tyr. Intron starts at GU.","After removing GUUACCUACACGAG: UAC (Tyr) CUG (Leu) UGA (stop) ✓."],["That's the 3′ end; removing it doesn't fix the Tyr codon.","Doesn't start with GU and would remove Met's neighbours.","Contains the start codon itself."],"Translate, find the break, remove GU…AG, confirm stop."],3],
["proc","Why is an intron sequence usually not translated even if it lacks stop codons?","It is removed from the pre-mRNA before the mRNA leaves the nucleus",["Ribosomes skip any sequence starting with GU","Introns are on the template strand only","Introns are transcribed by a different polymerase"],"Splicing happens in the nucleus before export, so ribosomes never see it.",null,null,2],
["trl","How many of the 64 codons specify amino acids?","61",["64","60","20"],"Three are stops (UAA, UAG, UGA).","t8-26",null,1],
["trl","Degeneracy of the genetic code means:","Most amino acids are encoded by more than one codon",["One codon can code more than one amino acid","Codons overlap","The code differs between most organisms"],"61 codons for 20 amino acids.",null,null,1],
["trl","Which codon is a stop codon?","UGA",["UGG","AUG","GAU"],"Stops: UAA, UAG, UGA. UGG = Trp.","t8-26",null,1],
["trl","Which mRNA fragments would translate to His–Asn–Pro–Trp? (i) CACAACCCCUGG (ii) GGUCCCCAACAC (iii) CAUAAUCCUUGG","(i) and (iii)",["(i) and (ii)","(i) only","(ii) and (iii)"],"His = CAU/CAC, Asn = AAU/AAC, Pro = CCN, Trp = UGG. (ii) is (i) reversed: GGU CCC CAA CAC = Gly-Pro-Gln-His.","t8-26",[["(i) CAC AAC CCC UGG = His Asn Pro Trp ✓.","(iii) CAU AAU CCU UGG = His Asn Pro Trp ✓ (different synonymous codons).","(ii) reads GGU CCC CAA CAC = Gly Pro Gln His ✗."],["(ii) is the reverse of (i), so it reads as different codons.","(iii) also works, using other codons for the same amino acids.","(ii) is wrong."],"Read 5′→3′ in triplets; redundancy means several sequences can give one peptide."],2],
["trl","An anticodon reads 3′-AGU-5′. Which codon does it pair with?","5′-UCA-3′",["5′-AGU-3′","5′-UGA-3′","5′-ACU-3′"],"Antiparallel complement of 3′-AGU-5′ is 5′-UCA-3′ (Ser).","t8-27",[["Pair each base: A–U, G–C, U–A.","Keep antiparallel: anticodon 3′→5′ lines up with codon 5′→3′.","Codon 5′-UCA-3′ = Ser (lecture's tRNA-Ser)."],["That's the anticodon itself.","Complemented but read the wrong way (that's a stop).","Not complementary."],"Codon = antiparallel complement of anticodon."],2],
["trl","What charges a tRNA with its amino acid?","Aminoacyl-tRNA synthetase",["Peptidyl transferase","The ribosome's A site","Release factor"],"Synthetases attach the correct amino acid to each tRNA.","t8-27",null,1],
["trl","Prokaryotic ribosomes find the start codon by binding:","The Shine–Dalgarno sequence upstream of AUG",["The 5′ cap","The poly-A tail","The TATA box"],"Eukaryotes use the 5′ cap/Kozak; prokaryotes Shine–Dalgarno.","t8-28",null,1],
["trl","The incoming charged tRNA first binds in which site?","A site",["P site","E site","Peptidyl transferase centre"],"A = aminoacyl.","t8-29",null,1],
["trl","Just after a peptide bond forms, the growing polypeptide is attached to the tRNA in the:","A site, then the ribosome translocates it to P",["E site","P site, and it stays there","Release factor"],"Peptidyl transferase moves the chain onto the A-site tRNA; translocation then moves that tRNA to P.","t8-30",[["Before bond formation, the chain hangs on the P-site tRNA and a new aa-tRNA sits in A.","The bond joins the chain to the A-site amino acid, so the chain is now on the A-site tRNA.","Translocation (ribosome moves 5′→3′ one codon) shifts it to P; the empty tRNA goes to E."],["The E site holds an uncharged tRNA leaving.","Momentarily the chain leaves the P-site tRNA.","Release factors act only at stop codons."],"Bond forms → chain on A-site tRNA → translocate to P."],3],
["trl","Termination of translation occurs when a ____ enters the A site; this ____ the polypeptide's attachment to the P-site tRNA.","Release factor; hydrolyzes",["Uncharged tRNA; catalyzes","Release factor; catalyzes","Aminoacyl-tRNA synthetase; hydrolyzes"],"Practice set Q1. No tRNA reads a stop; a release factor triggers hydrolysis.","t8-30",null,1],
["trl","Peptidyl transferase is best described as:","A ribozyme in the large ribosomal subunit",["A protein in the small subunit","An aminoacyl-tRNA synthetase","A release factor"],"It's rRNA activity: a ribozyme.","t8-30",null,1],
["trl","How many amino acids are encoded by 5′-GG AUG UUU GGC UAA GCA-3′?","3",["4","5","6"],"From AUG: AUG (Met) UUU (Phe) GGC (Gly) UAA (stop). Stop adds nothing: 3 amino acids.",null,null,2],
["trl","5′-CCAUGAUGCCCUGAAUGUAA-3′. Translation starts at the first AUG. The polypeptide is:","Met-Met-Pro",["Met-Pro","Met-Met-Pro-Met","Met-Ile-Pro"],"AUG AUG CCC UGA → Met-Met-Pro, stop at UGA.",null,null,2],
["trl","An mRNA has a 5′ UTR of 40 nt, then AUG, then 299 codons before a UAA. How many amino acids are in the primary polypeptide?","300",["299","301","339"],"AUG + 299 codons = 300 amino acids; the stop isn't translated; the UTR isn't translated.",null,[["The UTR is never translated.","AUG is codon 1 and contributes Met.","299 more codons → 300 amino acids; UAA adds none."],["Forgets Met.","Counts the stop as an amino acid.","Counts the UTR."],"Count AUG through the last sense codon."],2],
["trl","Which best explains how the reading frame is set?","The start codon fixes which nucleotides are grouped into codons",["Every third G marks a codon boundary","The ribosome tries all frames and picks the longest","The poly-A tail sets the frame"],"Codons are read in triplets from AUG.",null,null,1],
["trl","A tRNA leaves the ribosome from the:","E site, uncharged",["A site, charged","P site, still carrying the polypeptide","A site, with a release factor"],"After translocation, the empty tRNA exits from E.","t8-29",null,1],
["trl","Polyribosomes increase:","How much protein is made from one mRNA",["The length of the polypeptide","The number of introns spliced","The rate of transcription"],"Many ribosomes translating one transcript at once.","t8-36",null,1],
["trl","The ribosome moves along mRNA in which direction, and the polypeptide grows from which end?","5′→3′; N-terminus to C-terminus",["3′→5′; N to C","5′→3′; C to N","3′→5′; C to N"],"Codons are read 5′→3′, new amino acids join the C-terminal end.",null,null,2],
["mut8","5′-AUG CUU GAA UAC ACG-3′: the C in the fourth codon (UAC) is replaced by A. This is a:","Nonsense mutation",["Synonymous mutation","Nonsynonymous mutation","Frameshift"],"UAC (Tyr) → UAA (stop).","t8-34",null,2],
["mut8","CUG (Leu) mutates to CUA (Leu). This is:","Synonymous (silent)",["Missense","Nonsense","Frameshift"],"Same amino acid.","t8-32",null,1],
["mut8","GAC (Asp) mutates to GAA. This is:","Nonsynonymous (missense): Asp → Glu",["Synonymous","Nonsense","No change, since both are acidic"],"GAA codes Glu, a different amino acid.","t8-33",null,2],
["mut8","Which single substitution in UGG (Trp) can be silent?","None: Trp has only one codon",["Third base G → A","First base U → C","Second base G → A"],"UGG is the only Trp codon, so every change alters the amino acid or makes a stop (UGA, UAG).",null,[["Trp is one of the amino acids with a single codon (with Met).","Any substitution gives a different codon.","UGA/UAG are stops; others code other amino acids."],["UGA is a stop: nonsense.","CGG = Arg: missense.","UAG is a stop: nonsense."],"Single-codon amino acids (Met, Trp) can't have silent SNPs."],3],
["mut8","Why are many SNPs at the third position of a codon silent?","Synonymous codons usually differ only at the third base",["The third base isn't read by tRNAs","Third positions are always in introns","Ribosomes skip the third base"],"Degeneracy is concentrated at the third position.",null,null,2],
["mut8","A protein bound for the nucleus contains:","A nuclear localization signal",["A Shine–Dalgarno sequence","A poly-A tail","A signal sequence that is always C-terminal"],"Lecture: nuclear proteins carry an NLS.",null,null,1],
["mut8","Adding a carbohydrate to a polypeptide makes:","A glycoprotein",["A ribonucleoprotein","A lipoprotein","An aminoacyl-tRNA"],"Peptide + carbohydrate = glycoprotein.",null,null,1],
["mut8","A signal sequence that targets a protein is found:","At the N-terminus of the polypeptide",["At the C-terminus","In the 3′ UTR","In an intron"],"Lecture: signal sequence at the N-terminal end associates with targeting proteins.",null,null,1],
["mut8","In practice Q6, a template-strand C becomes T, changing CUG to CUA in the mRNA. Which statement is correct?","It's synonymous because both codons are Leu",["It's nonsense because CUA is a stop","It's missense because the base changed","It can't happen because the template doesn't affect mRNA"],"Template changes are mirrored in the mRNA; CUG and CUA both code Leu.",null,null,2],
["mut8","A deletion of one nucleotide occurs in codon 5 of a 200-codon gene. The most likely result:","A frameshift changing every amino acid from codon 5 on, often reaching an early stop",["One amino acid missing, rest normal","No effect, due to degeneracy","Only codon 5 changes"],"Not a multiple of 3, so the reading frame shifts downstream.",null,null,2],
["mut8","A mutation changes AUG (the start) to AUA. The most likely consequence is:","Translation doesn't start at that site, so the normal protein isn't made",["Met is replaced by Ile in an otherwise normal protein","A synonymous change","The protein is longer by one amino acid"],"Without AUG the ribosome can't initiate there; it may start at a later AUG or not at all.",null,null,3],
["tech8","In qPCR, a sample with a lower Cт value has:","More starting template",["Less starting template","A longer amplicon","No template"],"It reaches the threshold sooner.","t8-22",null,1],
["tech8","RT-qPCR Cт values for gene TET1: A = 26, B = 14, C = never crossed threshold. Which conclusion is right?","B expresses TET1 most, A less, C not at all",["A expresses it most because 26 is the largest number","C expresses it most, beyond the detection range","All three express it equally"],"Practice set Q7: lower Cт = more mRNA; no crossing = not detected.","t8-23",null,1],
["tech8","Why is reverse transcriptase needed for RT-qPCR?","Taq polymerase copies DNA, so mRNA must first be converted to cDNA",["To add a poly-A tail","To splice out introns","To fluorescently label the mRNA"],"qPCR amplifies DNA; RT makes cDNA from the RNA.",null,null,1],
["tech8","Sample A crosses the threshold at cycle 16 and B at 24. Assuming perfect doubling, A started with about how many times more template?","256×",["8×","16×","24×"],"Difference of 8 cycles → 2⁸ = 256-fold.","t8-23",[["Each cycle doubles the DNA.","A reaches threshold 24 − 16 = 8 cycles earlier.","2⁸ = 256."],["8 is the number of cycles, not the fold change.","2⁴; wrong number of cycles.","Not how exponential amplification works."],"Fold difference ≈ 2^(ΔCт)."],3],
["tech8","SYBR Green is used in qPCR because it:","Fluoresces when bound to double-stranded DNA",["Binds only to the primers","Cuts DNA at specific sites","Stains proteins on a gel"],"Fluorescence tracks amplicon amount.","t8-22",null,1],
["tech8","Western blot samples are boiled and treated with SDS so that:","Proteins are denatured with a uniform negative charge and separate by size",["Antibodies can bind DNA","Proteins keep their native shape","Small proteins stay near the well"],"SDS-PAGE separates by size.","t8-40",null,1],
["tech8","On an SDS-PAGE western blot, protein IMR-β carries 30 extra leucines compared with IMR-λ. IMR-β will:","Run a shorter distance (higher band) than IMR-λ",["Run farther than IMR-λ","Run the same distance","Not enter the gel"],"Larger proteins migrate less far.",null,[["30 extra amino acids make IMR-β heavier.","Polyacrylamide sieves molecules: bigger moves more slowly.","So IMR-β's band sits higher (closer to the well)."],["That would be the smaller protein.","They differ in size, so they separate.","Both enter the gel; size just slows the bigger one."],"Bigger protein = higher band."],2],
["tech8","Which blot component reveals ONLY the protein of interest?","The primary antibody (detected by a labelled secondary antibody)",["Coomassie blue stain","The molecular-weight ladder","SDS"],"Coomassie stains every protein; the antibody probe is specific.","t8-42",null,1],
["tech8","On a western blot, sample X's band at the target size is much thicker than sample Y's. This means:","X has more of the target protein than Y",["X's protein is larger","Y doesn't express the gene","X's protein is a different isoform"],"Band intensity reflects amount; position reflects size.","t8-41",null,2],
["tech8","Which technique best tells you the SIZE of a specific protein in a cell extract?","Western blot",["RT-qPCR","Sanger sequencing","qPCR on genomic DNA"],"Westerns compare the band with a kDa ladder.",null,null,1],
["tech8","RT-qPCR shows high mRNA for gene G, but a western blot shows no G protein. Which is a reasonable explanation consistent with lecture?","The mRNA is made but the protein isn't translated, is unstable, or isn't recognized",["The RT-qPCR must be wrong because mRNA always means protein","Gene G has no promoter","SDS destroyed the antibody"],"Transcript and protein levels can differ; translation, degradation or modification affect protein amount.",null,null,3]
],
sa:[
["txn","Explain how you get an mRNA sequence (5′→3′) from a template strand written 5′→3′, and why the answer is reversed.",["mRNA is complementary to the template, with U for T","Strands are antiparallel","So the mRNA runs opposite to the template","Reverse-complement the template to write the mRNA 5′→3′"]],
["proc","Describe the three modifications made to eukaryotic pre-mRNA and why each matters.",["5′ modified-G cap","3′ poly-A tail of 50–250 A","Both slow degradation in the cytoplasm","Introns spliced out, exons joined by the spliceosome"]],
["proc","Explain how the spliceosome recognizes and removes an intron.",["snRNPs = snRNAs + proteins","snRNAs recognize conserved sites by base pairing","Sites: 5′ GU, branch-point A, 3′ AG","Two transesterifications release a lariat and join exons"]],
["trl","Walk through initiation, elongation and termination of translation, naming the A, P and E sites.",["tRNA-Met (UAC) pairs with AUG to start","Charged tRNA enters A; growing chain on tRNA in P","Peptidyl transferase (ribozyme) forms the bond; ribosome moves 5′→3′, empty tRNA exits at E","Stop codon: release factor in A site hydrolyzes chain off the tRNA"]],
["mut8","Define silent, missense and nonsense mutations and give a codon example of each.",["Silent: new codon, same amino acid (e.g. CUG→CUA, Leu)","Missense: different amino acid (e.g. GAC Asp→GAA Glu)","Nonsense: becomes a stop (e.g. UAC→UAA)","Degeneracy makes many third-position changes silent"]],
["tech8","Explain how RT-qPCR compares gene expression between two samples and how to interpret Cт values.",["Extract mRNA; reverse transcriptase makes cDNA","qPCR with a DNA-binding fluorescent dye","Cт = cycle where fluorescence crosses threshold","Lower Cт = more mRNA; no crossing = not expressed"]],
["tech8","Explain how a western blot can tell you both the size and the amount of a protein.",["Boil + SDS: denatured, uniform negative charge (SDS-PAGE)","Separate by size; smaller runs farther; compare to kDa ladder","Primary antibody binds target; labelled secondary detects it","Band intensity shows amount"]],
["cdog","Compare prokaryotic and eukaryotic gene structure and expression.",["Prokaryotes: operon of several genes under one promoter/operator","Eukaryotes: enhancers, TATA-box promoter, exons and introns, poly-A signal","Eukaryotic mRNA is capped, tailed and spliced; prokaryotic isn't","Prokaryotes can transcribe and translate simultaneously"]]
],
probs:[
{t:"proc",lvl:2,title:"Practice set Q6: find the intron",prompt:"<p>This DNA <b>template</b> strand is transcribed in its entirety. The polypeptide produced is N–Met–Gly–Cys–Tyr–Leu–C.</p><p class=\"mono\">5′-ATGATCACAGGTCTCGTGTAGGTAACAACATCCCATACCTCCT-3′</p><p>(i) Write the pre-mRNA 5′→3′. (ii) Is there an intron? If so, give its sequence 5′→3′. (iii) A template C changes so that a CUG codon in the mRNA becomes CUA. What kind of mutation is this?</p>",hints:["The template is written 5′→3′, so the mRNA is its reverse complement (with U).","Find the first AUG and translate. Where does it stop matching Met-Gly-Cys-Tyr-Leu?","The intron must start with GU and end with AG, and what follows must read Tyr-Leu-stop."],sol:"<p><b>(i)</b> 5′-AGGAGGUAUGGGAUGUGUUACCUACACGAGACCUGUGAUCAU-3′</p><p><b>(ii)</b> AUG GGA UGU = Met-Gly-Cys ✓, then GUU (Val) ≠ Tyr, so the intron starts at that GU. Removing <b>GUUACCUACACGAG</b> leaves …UGU | UAC CUG UGA: Tyr-Leu-stop ✓.</p><p><b>(iii)</b> CUG → CUA: both Leu → <b>synonymous (silent)</b>.</p>",keys:["Pre-mRNA correct (reverse complement, U not T)","Found AUG and translated Met-Gly-Cys","Intron GUUACCUACACGAG (starts GU, ends AG)","Synonymous, because both codons are Leu"],fig:"t8-17"},
{t:"txn",lvl:1,title:"Template, coding and mRNA",prompt:"<p>A segment of a gene has this double-stranded sequence. Transcription runs left to right.</p><p class=\"mono\">5′-ATGGCTTACGGATAA-3′<br>3′-TACCGAATGCCTATT-5′</p><p>(a) Which strand is the template? (b) Write the mRNA 5′→3′. (c) Write the polypeptide.</p>",hints:["RNA is made 5′→3′. Moving left to right, which strand runs 3′→5′?","The mRNA has the same sequence as the coding strand, with U.","Use the codon table from AUG."],sol:"<p><b>(a)</b> Bottom strand (3′ at left), because RNA Pol reads 3′→5′ while moving left to right.</p><p><b>(b)</b> 5′-AUGGCUUACGGAUAA-3′ (the top strand with U).</p><p><b>(c)</b> AUG GCU UAC GGA UAA → <b>Met-Ala-Tyr-Gly</b>, stop.</p>",keys:["Bottom strand is the template","mRNA 5′-AUGGCUUACGGAUAA-3′","Met-Ala-Tyr-Gly, stop at UAA"],fig:"t8-03"},
{t:"trl",lvl:2,title:"Anticodons in order",prompt:"<p>mRNA 5′-GCAUGUUCAAAGGCUGAU-3′.</p><p>(a) Write the polypeptide. (b) Write the anticodon (3′→5′) of each tRNA that brings an amino acid, in order. (c) When the third amino acid has just been added to the chain, which tRNA (by anticodon) is in the P site and which in the E site?</p>",hints:["Find AUG first; ignore bases before it.","Anticodon = antiparallel complement of the codon; write it 3′→5′ to line up.","After a peptide bond and translocation, the tRNA holding the chain is in P; the previous tRNA leaves through E."],sol:"<p><b>(a)</b> AUG UUC AAA GGC UGA → <b>Met-Phe-Lys-Gly</b>.</p><p><b>(b)</b> 3′-UAC-5′, 3′-AAG-5′, 3′-UUU-5′, 3′-CCG-5′.</p><p><b>(c)</b> After Lys (3rd) is added and the ribosome translocates, tRNA-Lys (3′-UUU-5′) holds the chain in <b>P</b>; tRNA-Phe (3′-AAG-5′) is in <b>E</b>, leaving.</p>",keys:["Met-Phe-Lys-Gly (stop at UGA)","All four anticodons correct and 3′→5′","P = UUU (Lys), E = AAG (Phe)"],fig:"t8-29"},
{t:"tech8",lvl:2,title:"Practice set Q7 + fold change",prompt:"<p>RT-qPCR for TET1 in pancreatic cells: individual A Cт = 26, B Cт = 14, C never crossed threshold.</p><p>(a) Rank expression and say what C means. (b) Assuming perfect doubling, how many times more TET1 cDNA did B start with than A?</p>",hints:["Lower Cт means the threshold was reached sooner.","Each cycle doubles the product.","Fold = 2^(difference in Cт)."],sol:"<p><b>(a)</b> B &gt; A; C doesn't express TET1 (not detected).</p><p><b>(b)</b> ΔCт = 26 − 14 = 12 → 2¹² = <b>4,096×</b>.</p>",keys:["B highest, then A","C not expressed / not detected","2^12 = 4096-fold"],fig:"t8-22"},
{t:"tech8",lvl:2,title:"Practice set Q5: read a western blot",prompt:"<p>Locus IMR has two alleles. IMR-β makes a protein with 30 repeated leucines at an STR site; IMR-λ makes the same protein without them. Lane 1 (control) contains both proteins. Lanes 2 (sample A) and 3 (sample B) each show one band, both level with the <b>lower</b> control band; lane 3's band is noticeably thicker.</p><p>(i) Which protein form is in both samples? (ii) Which sample expresses more IMR protein?</p>",hints:["Which control band is the bigger protein?","Bigger proteins move less far from the well.","Band thickness reflects amount."],sol:"<p><b>(i)</b> The lower band is the smaller protein: <b>IMR-λ</b> (no leucine repeat).</p><p><b>(ii)</b> <b>Sample B</b> (lane 3), the thicker band.</p>",keys:["Lower band = smaller = IMR-λ","Bigger protein (β) would sit higher","Sample B has more (thicker band)"],fig:"t8-41"},
{t:"mut8",lvl:3,title:"Classify three SNPs",prompt:"<p>mRNA 5′-CAUGUGGUACGAUAAG-3′ (translation starts at the first AUG).</p><p>Classify each change as synonymous, nonsynonymous or nonsense, and give the new amino acid or stop: (a) position 6 G → C; (b) position 7 G → A; (c) position 12 A → C.</p>",hints:["Number from the 5′ C as position 1. AUG = positions 2–4.","Codon 2 = positions 5–7, codon 3 = 8–10, codon 4 = 11–13.","Write the new codon, then look it up."],sol:"<p>Codons: AUG (2–4) UGG (5–7) UAC (8–10) GAU (11–13) AAG… Peptide Met-Trp-Tyr-Asp-Lys.</p><p><b>(a)</b> Position 6 is the G in UGG (second base, U-G-G at 5,6,7) → UCG = Ser: <b>nonsynonymous</b>.</p><p><b>(b)</b> Position 7 G → A: UGG → UGA: <b>nonsense</b>.</p><p><b>(c)</b> Position 12 A → C: GAU → GCU = Ala: <b>nonsynonymous</b>.</p>",keys:["Correct reading frame from AUG","(a) UCG Ser, nonsynonymous","(b) UGA, nonsense","(c) GCU Ala, nonsynonymous"]},
{t:"cdog",lvl:1,title:"Label a eukaryotic gene and its mRNA",prompt:"<p>From 5′ to 3′ on the coding strand, list the elements of a typical eukaryotic protein-coding gene from the distal enhancer to the terminator. Then list the parts of its mature mRNA from 5′ to 3′.</p>",hints:["Upstream regulatory sequence → transcribed region → downstream.","The mature mRNA has two modifications that aren't encoded as such in the gene."],sol:"<p><b>Gene:</b> distal enhancer/silencer → proximal control elements → promoter (TATA box) → exon – intron – exon – intron – exon (with poly-A signal) → terminator → (downstream enhancer/silencer).</p><p><b>mRNA:</b> 5′ cap – 5′ UTR – coding segment (AUG … stop) – 3′ UTR – poly-A tail.</p>",keys:["Enhancer/proximal elements/TATA promoter upstream","Exons and introns, poly-A signal in last exon, terminator","mRNA: cap, 5′ UTR, coding, 3′ UTR, poly-A"],fig:"t8-09"}
]
});
