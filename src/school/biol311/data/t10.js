/* BIOL 311 final hub · Topic 10: eukaryotic gene regulation (Banerjee, Nov 23–27; Ch 12.1–12.4, 8.3–8.4)
   Built from the "WITH BLANKS" notes: blanks filled from the textbook and flagged until the lectures are in. */
(function(){
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" font-size="${o.fs||13}" font-weight="${o.fw||600}" font-family="${o.ff||"var(--f-body)"}" fill="${o.c||"var(--ink)"}">${s}</text>`;
const R=(x,y,w,h,f,s,rx)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx??5}" fill="${f}" stroke="${s||"var(--ink)"}" stroke-width="1.5"/>`;
const E=(cx,cy,rx,ry,f,s)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s||"var(--ink)"}" stroke-width="1.5"/>`;
const layout=`<svg viewBox="0 0 680 230" role="img" aria-label="Eukaryotic regulatory layout: enhancer far upstream, proximal elements, core promoter with general transcription factors and RNA Pol II, coactivator bridging">
 <line x1="10" y1="170" x2="670" y2="170" stroke="var(--ink)" stroke-width="3"/>
 ${R(30,156,110,28,"var(--good-soft)","var(--good)")}${T(85,175,"enhancer",{fs:12})}
 ${R(330,156,90,28,"var(--warn-soft)","var(--warn)")}${T(375,175,"proximal",{fs:12})}
 ${R(430,156,80,28,"var(--bad-soft)","var(--bad)")}${T(470,175,"core (TATA)",{fs:11})}
 ${R(520,156,140,28,"var(--accent-soft)","var(--accent)")}${T(590,175,"gene",{fs:12})}
 ${E(85,128,36,18,"var(--good-soft)","var(--good)")}${T(85,132,"activator",{fs:10,c:"var(--good)"})}
 ${E(375,132,32,16,"var(--warn-soft)","var(--warn)")}${T(375,136,"specific TF",{fs:9})}
 ${E(475,130,62,22,"var(--sunk)")}${T(475,126,"GTFs + RNA Pol II",{fs:10})}${T(475,139,"pre-initiation complex",{fs:9,fw:500,c:"var(--muted)"})}
 <path d="M 105 112 Q 250 20 430 110" fill="none" stroke="var(--good)" stroke-width="2" stroke-dasharray="5 4"/>
 ${E(260,52,52,18,"var(--surface)","var(--good)")}${T(260,56,"coactivator",{fs:11,c:"var(--good)"})}
 ${T(260,82,"binds proteins, not DNA",{fs:10,fw:500,c:"var(--muted)"})}
 ${T(85,205,"can be kb away, either side",{fs:10,fw:500,c:"var(--muted)"})}${T(590,205,"5′ → 3′",{fs:10,fw:500,c:"var(--muted)"})}
</svg>`;
const gal=`<svg viewBox="0 0 680 250" role="img" aria-label="GAL switch: no galactose Gal80 covers Gal4 activation domain, off; galactose Gal3 pulls Gal80 away, on">
 ${T(170,20,"No galactose → OFF",{fw:700,c:"var(--bad)"})}${T(510,20,"Galactose → ON",{fw:700,c:"var(--good)"})}
 <line x1="340" y1="10" x2="340" y2="240" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="5 5"/>
 ${[0,340].map(o=>`<line x1="${o+20}" y1="190" x2="${o+320}" y2="190" stroke="var(--ink)" stroke-width="3"/>${R(o+40,176,90,28,"var(--good-soft)","var(--good)")}${T(o+85,195,"UAS",{fs:12})}${R(o+190,176,120,28,"var(--accent-soft)","var(--accent)")}${T(o+250,195,"GAL1/7/10…",{fs:11})}`).join("")}
 ${R(55,140,60,34,"var(--warn-soft)","var(--warn)",14)}${T(85,161,"Gal4",{fs:12})}
 ${R(100,108,64,30,"var(--bad-soft)","var(--bad)",14)}${T(132,128,"Gal80",{fs:12,c:"var(--bad)"})}${T(132,94,"covers activation domain",{fs:10,fw:500,c:"var(--muted)"})}
 ${R(395,140,60,34,"var(--warn-soft)","var(--warn)",14)}${T(425,161,"Gal4",{fs:12})}
 ${R(470,72,64,30,"var(--bad-soft)","var(--bad)",14)}${T(502,92,"Gal80",{fs:12,c:"var(--bad)"})}${R(540,72,58,30,"var(--good-soft)","var(--good)",14)}${T(569,92,"Gal3",{fs:12,c:"var(--good)"})}
 <circle cx="612" cy="62" r="9" fill="var(--accent)"/>${T(640,50,"galactose",{fs:10,c:"var(--accent)"})}
 <path d="M 460 145 Q 520 130 560 172" fill="none" stroke="var(--good)" stroke-width="2"/><path d="M 562 175 l -2 -11 -8 7 z" fill="var(--good)"/>${T(560,125,"RNA Pol II recruited",{fs:10,fw:500,c:"var(--good)"})}
 ${T(170,230,"Gal4 bound at UAS but blocked",{fs:11,c:"var(--muted)",fw:500})}${T(510,230,"Gal3 sensor removes Gal80",{fs:11,c:"var(--muted)",fw:500})}
</svg>`;
const chrom=`<svg viewBox="0 0 680 230" role="img" aria-label="Heterochromatin: tightly packed, deacetylated, methylated CpG, off. Euchromatin: spaced nucleosomes, acetylated tails with bromodomain coactivator, on">
 ${T(170,20,"Heterochromatin · closed · OFF",{fw:700,c:"var(--bad)"})}${T(510,20,"Euchromatin · open · ON",{fw:700,c:"var(--good)"})}
 <line x1="340" y1="10" x2="340" y2="220" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="5 5"/>
 ${[50,96,142,188,234,280].map(x=>E(x,100,22,30,"var(--warn-soft)","var(--warn)")).join("")}
 <path d="M 28 135 ${[50,96,142,188,234,280].map(x=>`Q ${x} 155 ${x+23} 135`).join(" ")}" fill="none" stroke="var(--ink)" stroke-width="2"/>
 ${[96,188].map(x=>`<circle cx="${x}" cy="150" r="6" fill="var(--bad)"/>`).join("")}${T(170,180,"HDAC removes acetyl · DNMT adds 5mC (●)",{fs:11,c:"var(--muted)",fw:500})}
 ${[400,520,640].map(x=>E(x,100,22,30,"var(--warn-soft)","var(--warn)")+`<path d="M ${x-8} 72 l -8 -18 M ${x+8} 72 l 8 -18" stroke="var(--warn)" stroke-width="2"/><circle cx="${x-17}" cy="52" r="5" fill="var(--good)"/><circle cx="${x+17}" cy="52" r="5" fill="var(--good)"/>`).join("")}
 <path d="M 360 135 Q 400 150 440 135 L 480 135 Q 520 150 560 135 L 600 135 Q 640 150 670 135" fill="none" stroke="var(--ink)" stroke-width="2"/>
 ${E(460,58,30,14,"var(--good-soft)","var(--good)")}${T(460,62,"BRD",{fs:10,c:"var(--good)"})}
 ${T(510,180,"HAT adds acetyl (●) to lysines · bromodomain coactivator binds",{fs:11,c:"var(--muted)",fw:500})}
 ${T(510,200,"less positive charge → looser grip on DNA",{fs:11,c:"var(--muted)",fw:500})}
</svg>`;
const cpg=`<svg viewBox="0 0 680 170" role="img" aria-label="CpG island at a promoter: unmethylated means gene expressed, methylated means silenced">
 ${[["Unmethylated CpG island","expressed",false,"var(--good)"],["Methylated CpG island","silenced",true,"var(--bad)"]].map(([h,s,m,c],i)=>{const y=30+i*70;return `${T(10,y+8,h,{a:"start",fw:700,fs:12})}
  <line x1="200" y1="${y+20}" x2="670" y2="${y+20}" stroke="var(--ink)" stroke-width="2.5"/>
  ${R(220,y+8,190,24,"var(--sunk)")}${T(315,y+25,"CG CG CG CG CG CG",{fs:11,ff:"var(--f-mono)"})}${R(430,y+8,230,24,"var(--accent-soft)","var(--accent)")}${T(545,y+25,"gene",{fs:12})}
  ${m?[240,270,300,330,360,390].map(x=>`<circle cx="${x}" cy="${y+3}" r="5" fill="var(--bad)"/>`).join(""):""}
  ${T(10,y+30,s,{a:"start",fs:12,c})}`}).join("")}
 ${T(450,165,"200–4000 bp; ~half of CpG islands sit at promoters",{fs:11,c:"var(--muted)",fw:500})}
</svg>`;

HUB.add({
blocks:[{id:"t10",n:10,name:"Eukaryotic gene regulation",prof:"Banerjee",c:"#2E6B4F",s:"#D9EDE2",cd:"#7FD0A8",sd:"#123024"}],
topics:[
 {id:"euk",block:"t10",lec:"Banerjee · Ch 12.1–12.2",title:"Eukaryotic regulation: elements, TFs & coregulators"},
 {id:"gal",block:"t10",lec:"Banerjee · Ch 12.2",title:"The GAL system, yeast two-hybrid & GAL4-UAS"},
 {id:"chrom",block:"t10",lec:"Banerjee · Ch 12.3",title:"Chromatin: nucleosomes, histones, hetero/euchromatin"},
 {id:"epig",block:"t10",lec:"Banerjee · Ch 12.3–12.4",title:"Epigenetics: histone marks, DNA methylation, CpG islands"}
],
figs:{
 "t10-layout":{svg:layout,cap:"Eukaryotic control: general TFs and RNA Pol II assemble at the core promoter (pre-initiation complex); specific TFs bind proximal elements and enhancers, which can sit far away; coactivators bind those proteins, not DNA, and boost transcription."},
 "t10-gal":{svg:gal,cap:"The GAL switch. Gal4 sits on the UAS either way. Without galactose, Gal80 covers Gal4's activation domain: off. With galactose, the Gal3 sensor pulls Gal80 away and Gal4 activates the GAL genes."},
 "t10-chrom":{svg:chrom,cap:"Heterochromatin is compact and transcriptionally inactive (deacetylated histones, methylated DNA). Euchromatin is open and active: acetylated lysines loosen the histones and recruit bromodomain coactivators."},
 "t10-cpg":{svg:cpg,cap:"CpG islands at promoters: unmethylated in expressed genes (open chromatin), methylated in silenced genes (closed chromatin)."}
},
notes:{
euk:`
<div class="warn">Topic 10 lectures run Nov 25–27 and your posted notes have blanks. The blanks here are filled from the textbook (Griffiths Ch 12). Check them against what Dr. Banerjee says in class. The learning outcomes also list post-transcriptional mRNA processing (splicing, alternative splicing, epitranscriptomic RNA modifications). Those slides aren't posted yet; splicing is in the Topic 8 notes meanwhile.</div>
<h4>How eukaryotes differ from prokaryotes</h4>
<p>Instead of simple ON/OFF genetic switches, eukaryotes have <b>fine-tuned, graded control</b> built from many regulatory proteins acting in combination.</p>
<div class="tbl"><table><tr><th></th><th>Prokaryotes (Topic 9)</th><th>Eukaryotes</th></tr>
<tr><td>Genes</td><td>fewer, tightly packed</td><td>far more, spaced further apart</td></tr>
<tr><td>Operons</td><td>yes, one promoter for several genes</td><td><b>no</b>: each gene regulated individually</td></tr>
<tr><td>RNA polymerases</td><td>one</td><td>three; <b>RNA Pol II</b> transcribes mRNA</td></tr>
<tr><td>DNA packaging</td><td>no chromatin</td><td><b>chromatin</b> organization of DNA</td></tr>
<tr><td>Control</td><td>switches (repressors, activators)</td><td>many TFs + coregulators + chromatin state</td></tr></table></div>
<h4>DNA binding sites</h4>
<ul>
<li><b>Core promoter</b>: right at the gene (e.g. TATA box); where general TFs and RNA Pol II assemble.</li>
<li><b>Promoter-proximal elements</b> (proximal promoter): just upstream; bound by specific TFs.</li>
<li><b>Enhancers</b> (and silencers): can be thousands of bp away, upstream, downstream or in introns. DNA loops so proteins bound there can reach the promoter.</li>
</ul>
<!--fig:t10-layout-->
<h4>Regulatory proteins</h4>
<ul>
<li><b>Transcription factors (TFs)</b> bind DNA directly.
 <ul><li><b>General</b> TFs assemble with RNA Pol II at the core promoter to form the <b>pre-initiation complex</b>. Needed for every Pol II gene.</li>
 <li><b>Specific</b> TFs (activators/repressors) bind proximal elements or enhancers and control particular genes.</li></ul></li>
<li><b>Coregulators</b> do <b>not</b> bind DNA directly; they bind or modify other regulatory proteins (or chromatin).
 <ul><li><b>Coactivators</b> increase expression.</li><li><b>Corepressors</b> decrease expression.</li></ul></li>
</ul>
<h4>Transcription factor domains</h4>
<div class="tbl"><table><tr><th>Domain</th><th>Found in</th><th>Job</th></tr>
<tr><td><b>DNA-binding domain</b></td><td>all TFs</td><td>recognizes a specific DNA sequence</td></tr>
<tr><td><b>Activation / repression domain</b></td><td>all TFs</td><td>interacts with other proteins to turn transcription up or down</td></tr>
<tr><td>Ligand-binding domain</td><td>some TFs</td><td>binds hormones or vitamins; changes activity depending on ligand presence/absence</td></tr>
<tr><td>Dimerization domain</td><td>some TFs</td><td>pairs TF subunits: <b>homodimers</b> (same subunits) or <b>heterodimers</b> (different)</td></tr></table></div>
<p>Because the domains are modular, a DNA-binding domain from one protein can be fused to an activation domain from another, which is exactly what the yeast two-hybrid system exploits.</p>`,
gal:`
<h4>The GAL system in baker's yeast (<i>Saccharomyces cerevisiae</i>)</h4>
<ul>
<li><b>4 enzyme genes</b>: GAL1, GAL2, GAL7, GAL10 (no need to memorize the galactose pathway).</li>
<li><b>1 transcription factor</b>: <b>Gal4</b>.</li>
<li><b>1 enhancer</b>: the <b>UAS</b> (<b>upstream activating sequence</b>), where Gal4 binds.</li>
<li><b>2 coregulators</b>: <b>Gal80</b> (corepressor) and <b>Gal3</b> (sensor and inducer).</li>
</ul>
<h4>How the switch works</h4>
<ul>
<li>GAL genes should be expressed only when <b>galactose is present</b>.</li>
<li>Gal80 and Gal3 are made <b>constitutively</b> (all the time).</li>
<li><b>No galactose</b>: Gal4 is bound at the UAS, but <b>Gal80 binds Gal4's activation domain</b> and prevents transcription.</li>
<li><b>Galactose present</b>: <b>Gal3</b> senses it and <b>removes Gal80</b>, so Gal4's activation domain is free to recruit the transcription machinery: GAL genes ON.</li>
</ul>
<!--fig:t10-gal-->
<div class="tbl"><table><tr><th>Mutation</th><th>No galactose</th><th>Galactose</th><th>Why</th></tr>
<tr><td>wild type</td><td>off</td><td>on</td><td>inducible</td></tr>
<tr><td>gal4⁻</td><td>off</td><td>off</td><td>no activator</td></tr>
<tr><td>UAS deleted</td><td>off</td><td>off</td><td>Gal4 has nowhere to bind (cis)</td></tr>
<tr><td>gal80⁻</td><td>on</td><td>on</td><td>nothing blocks Gal4: constitutive</td></tr>
<tr><td>gal3⁻</td><td>off</td><td>off</td><td>Gal80 is never removed</td></tr>
<tr><td>gal80⁻ gal3⁻</td><td>on</td><td>on</td><td>Gal3 only matters if Gal80 is there (gal80⁻ is epistatic)</td></tr></table></div>
<p class="cite">Lac parallels: Gal80 is like a repressor that blocks the activator instead of the DNA; Gal3 + galactose is like the inducer; the UAS is cis-acting like an operator; Gal4, Gal80 and Gal3 are trans-acting proteins.</p>
<h4>Technique: yeast two-hybrid (Y2H)</h4>
<ul>
<li>Tests whether <b>two proteins interact</b>.</li>
<li>Protein X is fused to the <b>Gal4 DNA-binding domain</b> (the “bait”); protein Y to the <b>Gal4 activation domain</b> (the “prey”). Neither half activates transcription alone.</li>
<li>If X and Y interact, the two Gal4 domains come close together at the UAS and the <b>reporter gene is expressed</b>.</li>
</ul>
<h4>Technique: GAL4-UAS as a genetic tool</h4>
<p>A <b>driver line</b> expresses Gal4 in chosen cells; a <b>responder line</b> carries UAS + a target gene. Crossing them turns the target on only where Gal4 is made (used heavily in Drosophila). It allows:</p>
<ul>
<li><b>Combinatorial flexibility</b>: one or a few driver lines can be matched with one or a few responder lines instead of building many custom lines.</li>
<li>Studying <b>lethal or toxic</b> genes: the parent lines stay healthy; only the progeny that carry both halves express the gene.</li>
<li>Testing gene function in <b>specific tissues</b>: drivers can be designed to express Gal4 only in certain tissues.</li>
</ul>`,
chrom:`
<h4>Chromatin</h4>
<ul>
<li><b>Chromatin</b> = DNA packaged with <b>histone</b> proteins. It compacts DNA to a small fraction of its linear length.</li>
<li>The basic unit is the <b>nucleosome</b>: a core of <b>8 histone proteins</b> (an octamer) with <b>146 bp</b> of DNA wrapped around it <b>1.7 times</b>.</li>
<li><b>Chromosomes</b> are complete segments of chromatin; they become highly condensed during cell division.</li>
</ul>
<h4>Histones</h4>
<ul>
<li><b>Core histones</b> (make up the nucleosome): <b>H2A, H2B, H3, H4</b> (two of each = octamer).</li>
<li>About <b>20% of their amino acids are lysine and arginine</b> (basic residues), so they're positively charged and attract negatively charged DNA.</li>
<li>They have <b>tails</b> that stick out and interact with other proteins (and carry modifications).</li>
<li><b>Histone H1</b> is a <b>linker histone</b>: it binds the DNA linking adjacent nucleosomes.</li>
</ul>
<h4>Heterochromatin vs euchromatin</h4>
<div class="tbl"><table><tr><th></th><th>Heterochromatin</th><th>Euchromatin</th></tr>
<tr><td>Packing</td><td>more compact</td><td>less compact</td></tr>
<tr><td>DNA accessible to proteins?</td><td>less</td><td>more</td></tr>
<tr><td>Transcription</td><td>inactive</td><td>active</td></tr>
<tr><td>Types</td><td><b>Constitutive</b>: always compact. <b>Facultative</b>: can revert to euchromatin and back.</td><td></td></tr></table></div>
<!--fig:t10-chrom-->
<h4>Studying histone–DNA association: ChIP</h4>
<ol>
<li>Cross-link proteins to the DNA they're bound to (e.g. formaldehyde).</li>
<li>Shear the chromatin into small fragments.</li>
<li><b>Immunoprecipitate</b> with an antibody against the protein (or histone modification) of interest.</li>
<li>Reverse the cross-links and identify the DNA that came down (PCR, qPCR or sequencing).</li>
</ol>
<p>So ChIP tells you <b>where in the genome</b> a given protein or histone mark sits.</p>`,
epig:`
<h4>Two ways to alter chromatin</h4>
<div class="tbl"><table><tr><th>Chromatin remodeling</th><th>Chromatin modification</th></tr>
<tr><td>Physically repositioning, removing or replacing core histones (ATP-driven remodeling complexes). Alters DNA accessibility.</td><td><b>Histone modification</b> and <b>DNA modification</b>: both forms of <b>epigenetic</b> modification.</td></tr></table></div>
<h4>Epigenetic modifications</h4>
<ul><li>Chemical changes to DNA or histones that do <b>not change the DNA sequence</b>.</li>
<li>They make a gene more or less likely to be transcribed.</li>
<li>Because they change chromatin structure, they can be passed on when cells divide: <b>epigenetic inheritance</b>.</li></ul>
<h4>Histone acetylation</h4>
<ul>
<li>Adds an <b>acetyl group to lysine</b> residues, mainly on histone <b>tails</b>.</li>
<li><b>HAT</b> (histone acetyltransferase) adds it; <b>HDAC</b> (histone deacetylase) removes it.</li>
<li>Result 1: <b>reduced compaction</b>. Acetylation removes lysine's positive charge, so the tails grip DNA less; genes become more accessible to TFs and RNA Pol II.</li>
<li>Result 2: creates a binding site for a protein domain called a <b>bromodomain</b>. Many <b>coactivators contain bromodomains</b>; they bind acetylated lysines and activate transcription.</li>
</ul>
<p>Other histone modifications: <b>methylation</b>, <b>phosphorylation</b>, <b>ubiquitination</b>, and more. The <b>histone code hypothesis</b> proposes that <b>combinations</b> of these marks control gene expression by regulating how DNA is accessed.</p>
<h4>DNA methylation: 5mC</h4>
<ul>
<li>The main DNA modification in vertebrates: <b>DNA methyltransferase (DNMT)</b> methylates cytosine to <b>5-methylcytosine (5mC)</b> at <b>CpG</b> sites (a C followed by a G).</li>
<li>~<b>85%</b> of CpGs are <b>methylated</b> and scattered throughout the genome.</li>
<li>Most <b>unmethylated</b> CpGs are clustered in 200–4000 bp regions called <b>CpG islands</b>.</li>
<li>~50% of CpG islands sit at promoters, and most promoters have a CpG island.</li>
</ul>
<h4>CpG islands and expression</h4>
<ul><li><b>Unmethylated</b> CpG islands → open chromatin, active transcription (expressed genes).</li>
<li><b>Methylated</b> CpG islands → closed chromatin, repressed transcription (unexpressed genes).</li></ul>
<!--fig:t10-cpg-->
<div class="tbl"><table><tr><th>Mark</th><th>Usual effect on transcription</th></tr>
<tr><td>Histone acetylation (HAT)</td><td>up</td></tr><tr><td>Deacetylation (HDAC)</td><td>down</td></tr>
<tr><td>Promoter CpG methylation (DNMT)</td><td>down</td></tr><tr><td>Unmethylated CpG island</td><td>permissive / up</td></tr></table></div>`
},
cards:[
["euk","Eukaryotic vs prokaryotic control (one line)","Eukaryotes: fine-tuned, graded, combinatorial control of individual genes; prokaryotes: on/off switches on operons.",null],
["euk","Which polymerase transcribes eukaryotic mRNA?","RNA Pol II.",null],
["euk","Do eukaryotes have operons?","No: each gene is regulated individually.",null],
["euk","Core promoter","DNA right at the gene (e.g. TATA box) where general TFs and RNA Pol II assemble.","t10-layout"],
["euk","Promoter-proximal elements","Sequences just upstream of the core promoter, bound by specific TFs.","t10-layout"],
["euk","Enhancer","Binding site for activators that can act from far away, either side of the gene; DNA loops to reach the promoter.","t10-layout"],
["euk","General transcription factors","TFs that assemble with RNA Pol II at the core promoter to form the pre-initiation complex.","t10-layout"],
["euk","Specific transcription factors","Activators or repressors that bind proximal elements or enhancers of particular genes.",null],
["euk","Coregulator","Protein that doesn't bind DNA; binds or modifies other regulatory proteins. Coactivators ↑, corepressors ↓.","t10-layout"],
["euk","Two domains in every TF","DNA-binding domain and activation/repression domain.",null],
["euk","Ligand-binding domain","Found in some TFs; binds a hormone or vitamin and changes activity accordingly.",null],
["euk","Homodimer vs heterodimer","Dimer of identical subunits vs of different subunits (dimerization domain).",null],
["gal","GAL system parts","4 enzyme genes (GAL1/2/7/10), TF Gal4, enhancer UAS, coregulators Gal80 and Gal3.","t10-gal"],
["gal","UAS","Upstream activating sequence: the enhancer Gal4 binds.","t10-gal"],
["gal","Gal4","The transcription activator of the GAL genes; binds the UAS.","t10-gal"],
["gal","Gal80","Corepressor: binds Gal4's activation domain and blocks transcription when galactose is absent.","t10-gal"],
["gal","Gal3","Sensor/inducer: with galactose, removes Gal80 from Gal4.","t10-gal"],
["gal","When are GAL genes on?","When galactose is present.","t10-gal"],
["gal","gal80⁻ phenotype","Constitutive GAL expression (nothing blocks Gal4).",null],
["gal","gal3⁻ phenotype","Uninducible: Gal80 is never removed.",null],
["gal","Yeast two-hybrid (Y2H)","Tests if two proteins interact: X fused to Gal4 DNA-binding domain, Y to activation domain; interaction → reporter on.",null],
["gal","GAL4-UAS tool: driver vs responder","Driver line makes Gal4 in chosen cells; responder carries UAS + target gene. Cross to express the target only there.",null],
["gal","Three advantages of GAL4-UAS","Combinatorial flexibility; studying lethal/toxic genes; testing function in specific tissues.",null],
["chrom","Chromatin","DNA packaged with histone proteins.",null],
["chrom","Nucleosome","Octamer of core histones with 146 bp of DNA wrapped 1.7 times.","t10-chrom"],
["chrom","Core histones","H2A, H2B, H3, H4 (two each).",null],
["chrom","Why histones bind DNA","~20% lysine + arginine → positive charge attracts negative DNA.",null],
["chrom","Histone H1","Linker histone: binds the DNA between nucleosomes.",null],
["chrom","Heterochromatin","Compact, DNA inaccessible, transcriptionally inactive.","t10-chrom"],
["chrom","Euchromatin","Loose, DNA accessible, transcriptionally active.","t10-chrom"],
["chrom","Constitutive vs facultative heterochromatin","Constitutive is always compact; facultative can switch to euchromatin and back.",null],
["chrom","ChIP","Chromatin immunoprecipitation: cross-link, shear, pull down a protein with an antibody, identify the bound DNA.",null],
["epig","Chromatin remodeling","Physically repositioning, removing or replacing histones to change DNA access.",null],
["epig","Epigenetic modification","Change to DNA or histones that alters expression without changing the sequence; can be inherited through cell division.",null],
["epig","HAT vs HDAC","HAT adds acetyl groups to histone lysines (opens); HDAC removes them (closes).","t10-chrom"],
["epig","Two effects of histone acetylation","Looser chromatin (less positive charge) and a binding site for bromodomain coactivators.","t10-chrom"],
["epig","Bromodomain","Protein domain that binds acetylated lysine; found in many coactivators.",null],
["epig","Histone code hypothesis","Combinations of histone modifications control expression by regulating DNA access.",null],
["epig","5mC","5-methylcytosine, made by DNMT at CpG sites.",null],
["epig","CpG island","200–4000 bp cluster of mostly unmethylated CpGs; ~half at promoters.","t10-cpg"],
["epig","% of CpGs methylated","~85%, scattered through the genome.",null],
["epig","Methylated vs unmethylated promoter CpG island","Methylated → closed, repressed. Unmethylated → open, active.","t10-cpg"]
],
mcq:[
["euk","Which statement describes eukaryotic but NOT prokaryotic gene regulation?","Each gene is regulated individually, with no operons",["Genes are controlled by on/off switches","One RNA polymerase transcribes all genes","Repressors can bind DNA"],"Eukaryotes lack operons and use graded, combinatorial control.",null,null,1],
["euk","Eukaryotic mRNA is transcribed by:","RNA Pol II",["RNA Pol I","RNA Pol III","The single bacterial RNA polymerase"],"Pol II makes pre-mRNA.",null,null,1],
["euk","Where do general transcription factors assemble with RNA Pol II?","The core promoter",["An enhancer","The 3′ UTR","A CpG site far downstream"],"They form the pre-initiation complex at the core promoter.","t10-layout",null,1],
["euk","An enhancer can:","Activate transcription from thousands of base pairs away, on either side of the gene",["Only act when directly next to the TATA box","Only act downstream of the gene","Encode a coactivator protein"],"DNA loops so enhancer-bound activators reach the promoter.","t10-layout",null,1],
["euk","Coactivators differ from activators because they:","Don't bind DNA directly; they bind other regulatory proteins",["Bind DNA more tightly","Are only found in prokaryotes","Always decrease expression"],"Coregulators work through protein–protein contacts.",null,null,1],
["euk","Which two TF domains are present in every transcription factor?","DNA-binding domain and activation/repression domain",["Ligand-binding and dimerization domains","DNA-binding and ligand-binding domains","Dimerization and activation domains"],"Ligand-binding and dimerization domains are found in only some TFs.",null,null,1],
["euk","A steroid hormone receptor activates its target genes only when the hormone is present. Which domain senses the hormone?","Ligand-binding domain",["DNA-binding domain","Dimerization domain","Bromodomain"],"Ligand-binding domains bind hormones or vitamins and change TF activity.",null,null,2],
["euk","A TF made of two different subunits is a:","Heterodimer",["Homodimer","Nucleosome","Coactivator"],"Hetero = different.",null,null,1],
["euk","A mutation deletes an enhancer of gene X on one chromosome of a diploid cell. The other chromosome is normal. Which copy loses enhanced expression?","Only the copy on the chromosome with the deletion",["Both copies","Neither copy","Only the normal copy"],"An enhancer is a DNA site: cis-acting, like an operator.",null,[["Enhancers are DNA sequences.","DNA sites act only on genes on the same DNA molecule (cis).","So only the copy beside the deleted enhancer is affected."],["A protein would act on both; a DNA site can't.","The deleted copy loses its enhancer.","The normal copy keeps its own enhancer."],"Same cis/trans logic as Topic 9."],3],
["euk","A null mutation in a gene encoding a specific TF reduces expression of target genes on both homologous chromosomes. This shows the TF is:","Trans-acting",["Cis-acting","A DNA element","An enhancer"],"Proteins diffuse and act on any copy.",null,null,2],
["euk","Which is true of corepressors?","They decrease expression without binding DNA directly",["They bind the TATA box","They are general TFs","They add acetyl groups to histones"],"Corepressors bind or modify other regulatory proteins (often recruiting HDACs).",null,null,2],
["gal","The GAL system's enhancer is called the:","UAS (upstream activating sequence)",["TATA box","Operator","CpG island"],"Gal4 binds the UAS.","t10-gal",null,1],
["gal","Without galactose, GAL genes are off because:","Gal80 binds Gal4's activation domain",["Gal4 can't bind the UAS","Gal3 is not made","RNA Pol II is degraded"],"Gal4 sits on the UAS but is masked by Gal80.","t10-gal",null,1],
["gal","Gal3's role is to:","Sense galactose and remove Gal80 from Gal4",["Bind the UAS","Encode a galactose enzyme","Repress Gal4 in the absence of galactose"],"Gal3 is the sensor/inducer.","t10-gal",null,1],
["gal","Gal80 and Gal3 are expressed:","Constitutively",["Only with galactose","Only without galactose","Only in diploid cells"],"They're always present, ready to respond.",null,null,1],
["gal","A gal80⁻ null mutant shows GAL gene expression:","With and without galactose (constitutive)",["Never","Only with galactose","Only without galactose"],"Nothing blocks Gal4's activation domain.",null,null,2],
["gal","A gal3⁻ null mutant shows GAL gene expression:","Never (uninducible)",["Always","Only with galactose","Only without galactose"],"Gal80 is never removed.",null,null,2],
["gal","A gal4⁻ null mutant:","Never expresses the GAL genes",["Expresses them constitutively","Expresses them only without galactose","Is identical to wild type"],"No activator at all.",null,null,1],
["gal","gal80⁻ gal3⁻ double mutant, with galactose:","GAL genes on: gal80⁻ is epistatic to gal3⁻",["GAL genes off: gal3⁻ is epistatic","Half expression","Only GAL1 is expressed"],"Gal3 only works by removing Gal80; with no Gal80, Gal3 isn't needed.",null,[["Gal3's only job is to take Gal80 off Gal4.","In a gal80⁻ cell there's nothing to remove.","So Gal4 is always active, with or without Gal3: on."],["Gal3 has nothing to act on.","It's on/off, not halved.","All Gal4 targets behave alike."],"Order the pathway: galactose → Gal3 ⊣ Gal80 ⊣ Gal4 → GAL genes."],3],
["gal","A mutant Gal80 binds Gal4 but can't be removed by Gal3. Its phenotype, with galactose:","Off (uninducible), like lac Iˢ",["On, like lac I⁻","Constitutive","Expression only without galactose"],"A superrepressor-like corepressor.",null,null,3],
["gal","The UAS upstream of GAL1 is deleted on one chromosome of a diploid; the other is wild type. With galactose:","Only GAL1 on the intact chromosome is expressed",["Both copies are expressed","Neither copy is expressed","Both copies are constitutive"],"The UAS is cis-acting.",null,null,3],
["gal","In a yeast two-hybrid, X is fused to the Gal4 DNA-binding domain and Y to the Gal4 activation domain. The reporter is expressed. Conclusion?","X and Y interact",["X binds DNA","Y is a transcription factor","Neither protein is needed"],"Interaction brings the activation domain to the UAS.",null,null,1],
["gal","Why doesn't the Gal4 DNA-binding domain alone (fused to X) turn on the reporter?","It binds the UAS but has no activation domain to recruit the machinery",["It can't bind the UAS","It's degraded","It represses the reporter"],"Modular domains: binding and activating are separate jobs.",null,null,2],
["gal","A biologist wants to express a toxic gene only in fly muscle. Using GAL4-UAS, she should:","Cross a muscle-specific Gal4 driver line to a UAS-toxic gene responder line",["Put the toxic gene directly under a muscle promoter in the parent line","Inject Gal80 into muscle","Delete the UAS"],"Parents stay healthy; only progeny express it, only in muscle.",null,null,2],
["gal","Which is NOT an advantage of GAL4-UAS listed in lecture?","It changes the DNA sequence of the target gene",["Combinatorial flexibility between driver and responder lines","Studying lethal or toxic genes","Testing gene function in specific tissues"],"It controls where a gene is expressed; it doesn't mutate it.",null,null,2],
["chrom","A nucleosome consists of:","8 histone proteins with 146 bp of DNA wrapped ~1.7 times",["4 histones with 50 bp of DNA","One histone H1 and 200 bp of DNA","8 histones with 1000 bp of DNA"],"Octamer of H2A, H2B, H3, H4 (two each).","t10-chrom",null,1],
["chrom","Why are histones attracted to DNA?","They're rich in lysine and arginine, so positively charged",["They're rich in glutamate, so negatively charged","They bind DNA through hydrogen bonds to bases only","They're covalently linked to DNA"],"Positive histones attract the negative phosphate backbone.",null,null,1],
["chrom","Histone H1 is a:","Linker histone that binds DNA between nucleosomes",["Core histone in the octamer","Histone acetyltransferase","Transcription factor"],"H1 sits on linker DNA.",null,null,1],
["chrom","Which describes heterochromatin?","Compact, less accessible, transcriptionally inactive",["Loose, accessible, active","Found only in prokaryotes","Always converts to euchromatin in mitosis"],"Heterochromatin is closed.",null,null,1],
["chrom","Facultative heterochromatin differs from constitutive heterochromatin because it:","Can revert to euchromatin and back",["Is always compact","Lacks histones","Is never transcribed"],"Facultative = can change.",null,null,1],
["chrom","ChIP (chromatin immunoprecipitation) tells you:","Where in the genome a specific protein or histone mark is bound",["The sequence of a protein","How much mRNA a gene makes","The size of a protein"],"Antibody pull-down of cross-linked chromatin.",null,null,1],
["chrom","In ChIP, the antibody is used to:","Pull down the protein of interest along with the DNA cross-linked to it",["Cut DNA at specific sites","Amplify the DNA","Remove histones from DNA"],"Immunoprecipitation.",null,null,2],
["chrom","Most active genes are found in:","Euchromatin",["Constitutive heterochromatin","Condensed mitotic chromosomes","Linker histone H1"],"Accessible DNA can be bound by TFs and RNA Pol II.",null,null,1],
["epig","Epigenetic modifications:","Change gene expression without changing the DNA sequence",["Change the DNA sequence","Only occur in prokaryotes","Cannot be inherited by daughter cells"],"They alter chromatin and can be passed on through cell division.",null,null,1],
["epig","Chromatin remodeling differs from chromatin modification because remodeling:","Physically repositions, removes or replaces histones",["Adds acetyl groups to histones","Methylates cytosines","Changes the DNA sequence"],"Modification = chemical marks on histones or DNA.",null,null,2],
["epig","Histone acetylation is added by ___ and removed by ___.","HAT; HDAC",["HDAC; HAT","DNMT; HAT","HAT; DNMT"],"Acetyltransferase adds; deacetylase removes.",null,null,1],
["epig","Why does acetylating histone lysines loosen chromatin?","It removes lysine's positive charge, weakening the grip on negatively charged DNA",["It adds a positive charge","It cuts the DNA","It removes histones from the nucleus"],"Less positive charge → less attraction to DNA.","t10-chrom",null,2],
["epig","Many coactivators recognize acetylated lysines through a:","Bromodomain",["DNA-binding domain","Ligand-binding domain","Dimerization domain"],"Bromodomain binds acetyl-lysine.",null,null,1],
["epig","A drug inhibits HDACs. The likely effect on many genes is:","Increased expression, because histones stay acetylated",["Decreased expression","No effect on chromatin","More DNA methylation"],"Blocking removal keeps chromatin open.",null,[["HDACs remove acetyl groups.","Inhibiting them means acetylation builds up.","More acetylation → looser chromatin and bromodomain coactivators → more transcription."],["That's what blocking HATs would do.","Acetylation directly affects chromatin.","HDACs aren't DNMTs."],"Inhibit the enzyme that removes the mark → more of the mark."],2],
["epig","The histone code hypothesis proposes that:","Combinations of histone modifications control expression by regulating DNA access",["Each histone gene codes for one trait","Histones carry the genetic code instead of DNA","Only acetylation matters"],"Many marks act in combination.",null,null,1],
["epig","5-methylcytosine (5mC) is made by:","DNA methyltransferase (DNMT) at CpG sites",["HAT on histone tails","HDAC at enhancers","RNA Pol II during transcription"],"DNMT methylates cytosines in CpG dinucleotides.",null,null,1],
["epig","About what fraction of CpG sites in vertebrate genomes are methylated?","~85%",["~15%","~50%","Nearly 0%"],"Most are methylated and scattered; islands are mostly unmethylated.",null,null,1],
["epig","A CpG island is:","A 200–4000 bp cluster of mostly unmethylated CpGs, often at a promoter",["A single methylated cytosine","A region with no cytosines","A histone-free region of the centromere"],"About half of CpG islands are at promoters.","t10-cpg",null,1],
["epig","The promoter CpG island of a gene is heavily methylated. The gene is most likely:","Silenced, with closed chromatin",["Highly expressed","Constitutive","Amplified"],"Methylated islands go with closed chromatin and repression.","t10-cpg",null,1],
["epig","A tumour suppressor gene's promoter CpG island becomes methylated in a cancer cell. The gene's DNA sequence is unchanged. This is an example of:","Epigenetic silencing",["A missense mutation","A frameshift","Gene amplification"],"Expression drops without a sequence change.",null,null,2],
["epig","Which pair of conditions most favours transcription of a gene?","Acetylated histones and an unmethylated promoter CpG island",["Deacetylated histones and a methylated CpG island","Acetylated histones and a methylated CpG island","Heterochromatin and active HDACs"],"Both marks point toward open chromatin.",null,null,2],
["epig","Epigenetic marks can be inherited when cells divide because:","They change chromatin structure, which is copied onto daughter chromosomes",["They are encoded in the DNA sequence","They are made into proteins","They are part of the mRNA"],"Lecture: epigenetic inheritance.",null,null,2],
["epig","Which is NOT one of the histone modifications listed in lecture?","Glycosylation of the DNA backbone",["Methylation","Phosphorylation","Ubiquitination"],"Lecture lists acetylation, methylation, phosphorylation, ubiquitination and more.",null,null,2]
],
sa:[
["euk","Compare general and specific transcription factors and coregulators, saying where each binds.",["General TFs + RNA Pol II form the pre-initiation complex at the core promoter","Specific TFs bind proximal elements or enhancers of particular genes","Coregulators don't bind DNA; they bind other regulatory proteins","Coactivators increase, corepressors decrease expression"]],
["gal","Explain how the GAL genes are kept off without galactose and switched on when it appears.",["Gal4 binds the UAS (enhancer) either way","No galactose: Gal80 binds Gal4's activation domain and blocks transcription","Galactose: the Gal3 sensor removes Gal80","Gal4 activation domain then turns on GAL1/2/7/10"]],
["gal","Explain how the yeast two-hybrid system detects a protein–protein interaction.",["Gal4 DNA-binding domain fused to protein X (bait)","Gal4 activation domain fused to protein Y (prey)","Neither alone activates the reporter","If X and Y interact the domains come together at the UAS and the reporter is expressed"]],
["chrom","Describe the structure of a nucleosome and how heterochromatin and euchromatin differ.",["Octamer of core histones H2A, H2B, H3, H4","146 bp of DNA wrapped 1.7 times; H1 binds linker DNA","Heterochromatin: compact, inaccessible, inactive","Euchromatin: loose, accessible, active"]],
["epig","Explain two ways histone acetylation increases transcription.",["HAT adds acetyl groups to histone tail lysines","Removes positive charge → looser chromatin","DNA more accessible to TFs and RNA Pol II","Acetyl-lysine is bound by bromodomain coactivators"]],
["epig","Explain how DNA methylation at CpG islands relates to gene expression.",["DNMT makes 5mC at CpG sites","~85% of CpGs are methylated; CpG islands are mostly unmethylated","Unmethylated promoter islands → open chromatin, active","Methylated islands → closed chromatin, repressed; no sequence change"]]
],
probs:[
{t:"gal",lvl:2,title:"GAL mutants: predict and explain",prompt:"<p>Predict GAL1 expression (on/off) with and without galactose for each haploid yeast strain, and explain in one line: (a) wild type; (b) gal80⁻; (c) gal3⁻; (d) gal4⁻; (e) gal80⁻ gal3⁻; (f) UAS deleted upstream of GAL1.</p>",hints:["Write the chain: galactose → Gal3 ⊣ Gal80 ⊣ Gal4 → GAL genes.","A mutation removes one link. What does losing a repressor-of-a-repressor do?","The UAS is a DNA site."],sol:"<p>(a) off / on: inducible. (b) on / on: nothing blocks Gal4. (c) off / off: Gal80 never removed. (d) off / off: no activator. (e) on / on: no Gal80, so Gal3 isn't needed (gal80⁻ epistatic). (f) off / off: Gal4 can't bind near GAL1 (cis).</p>",keys:["Wild type inducible","gal80⁻ constitutive","gal3⁻ and gal4⁻ uninducible","Double mutant on; UAS deletion off (cis)"],fig:"t10-gal"},
{t:"epig",lvl:2,title:"Reading chromatin marks",prompt:"<p>Gene A has acetylated H3 tails at its promoter and an unmethylated CpG island. Gene B has deacetylated histones and a methylated CpG island. (a) Which is likely expressed? (b) Name the enzyme behind each mark. (c) A cell is treated with an HDAC inhibitor: which gene's chromatin changes most, and how? (d) Would ChIP with an anti-acetyl-H3 antibody pull down gene A, B or both?</p>",hints:["Both marks on A point the same way.","HAT/HDAC for acetyl; DNMT for 5mC.","An HDAC inhibitor stops acetyl removal.","ChIP pulls down DNA bound to whatever the antibody recognizes."],sol:"<p>(a) <b>Gene A</b>. (b) Acetylation: <b>HAT</b> (removed by HDAC); 5mC: <b>DNMT</b>. (c) Gene B's histones would gain acetylation (HDACs can't remove it), loosening its chromatin; methylation at its CpG island would still oppose expression. (d) <b>Gene A</b>, which carries acetylated H3.</p>",keys:["Gene A expressed","HAT / HDAC / DNMT named","HDAC inhibitor increases acetylation (B most affected)","ChIP pulls down gene A"],fig:"t10-chrom"}
]
,checks:{
euk:[
 {at:2,q:"In one line: what's the biggest difference between prokaryotic and eukaryotic regulation?",a:"Prokaryotes flip operons on or off with simple switches; eukaryotes fine-tune each gene individually with many TFs, coregulators and chromatin state acting together."},
 {at:3,q:"An enhancer is moved 10 kb further from its gene, in the same orientation. What do you predict?",o:["It still enhances: enhancers work at a distance","It stops working entirely","It now represses the gene","It enhances genes on other chromosomes instead"],why:"DNA loops bring enhancer-bound activators to the promoter."},
 {at:4,q:"Coactivators raise expression but never touch DNA. How do they work?",o:["By binding other regulatory proteins (or modifying chromatin)","By binding the TATA box","By being general TFs","By cutting the DNA"],why:"Coregulators act through protein–protein contacts."},
 {at:99,q:"Which TF domain lets a single TF respond to a hormone?",o:["Ligand-binding domain","DNA-binding domain","Activation domain","Dimerization domain"],why:"Present in only some TFs; binds hormones or vitamins."}
],
gal:[
 {at:2,q:"Before reading on: Gal80 and Gal3 are always made. How can GAL genes still be off without galactose?",a:"Being made isn't the same as being active. Without galactose, Gal80 sits on Gal4's activation domain. Gal3 only removes Gal80 once it senses galactose."},
 {at:3,q:"gal3⁻ strain, galactose present. GAL genes?",o:["Off: Gal80 is never removed","On","On only in diploids","Constitutive"],why:"Gal3 is the sensor that pulls Gal80 off Gal4."},
 {at:4,q:"In Y2H, if X and Y don't interact, what happens to the reporter?",o:["Not expressed","Expressed","Expressed only with galactose","Deleted"],why:"The activation domain never reaches the UAS."},
 {at:99,q:"Why can GAL4-UAS study a gene that kills the fly?",o:["The parent lines are healthy; only progeny carrying both driver and responder express it","Gal4 neutralizes the toxin","The UAS mutates the gene","Flies are immune to their own toxic genes"],why:"Driver and responder are kept apart until the cross."}
],
chrom:[
 {at:2,q:"What keeps DNA wrapped around histones?",o:["Positive lysines/arginines attracting negative DNA","Covalent bonds","Base pairing with histones","Hydrophobic interactions only"],why:"About 20% of histone residues are basic."},
 {at:3,q:"Is a gene in constitutive heterochromatin likely to be expressed?",o:["No: it's always compact and inaccessible","Yes, always","Only in mitosis","Only if it has a TATA box"],why:"Heterochromatin is transcriptionally inactive."},
 {at:99,q:"Explain ChIP in two sentences.",a:"Cross-link proteins to DNA, shear the chromatin, and use an antibody to pull down one protein or histone mark with its DNA. Then identify that DNA to see where in the genome the protein or mark sits."}
],
epig:[
 {at:2,q:"Is chromatin remodeling an epigenetic modification in the lecture's scheme?",o:["No: histone and DNA modifications are; remodeling physically moves histones","Yes, it's the main one","Only in yeast","Only when it changes the sequence"],why:"The lecture's tree splits alteration into remodeling vs modification (histone + DNA = epigenetic)."},
 {at:4,q:"Predict: a HAT is recruited to a gene's promoter. What happens?",o:["Acetylation loosens chromatin and recruits bromodomain coactivators: expression ↑","Expression ↓","DNA gets methylated","The gene is deleted"],why:"Two effects: charge loss and a bromodomain binding site."},
 {at:6,q:"Most CpGs are methylated. Why are CpG islands special?",a:"They're clusters of mostly unmethylated CpGs, often at promoters. Whether they stay unmethylated (open, active) or become methylated (closed, silenced) helps decide whether the gene is expressed."},
 {at:99,q:"A gene is silenced but its sequence is normal. Which finding best explains it?",o:["Its promoter CpG island is methylated","Its histones are hyperacetylated","It's in euchromatin","Its enhancer has a bromodomain"],why:"Methylated promoter islands go with closed chromatin and repression."}
]
}
});
})();
