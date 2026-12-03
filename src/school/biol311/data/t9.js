/* BIOL 311 final hub · Topic 9: prokaryotic gene regulation (Banerjee, Nov 16–20; Ch 11.1–11.5)
   Blanks in the posted notes were filled from the textbook before the lectures ran; marked in the notes. */
(function(){
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" font-size="${o.fs||13}" font-weight="${o.fw||600}" font-family="${o.ff||"var(--f-body)"}" fill="${o.c||"var(--ink)"}">${s}</text>`;
const R=(x,y,w,h,f,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${f}" stroke="${s||"var(--ink)"}" stroke-width="1.5"/>`;
const lacMap=`<svg viewBox="0 0 680 190" role="img" aria-label="lac operon map: lacI, then promoter with CAP site, operator, lacZ, lacY, lacA">
 <line x1="10" y1="90" x2="670" y2="90" stroke="var(--ink)" stroke-width="3"/>
 ${R(20,72,90,36,"var(--sunk)")}${T(65,95,"<tspan font-style='italic'>lacI</tspan>")}
 ${R(150,72,74,36,"var(--warn-soft)")}${T(187,95,"P")}
 ${R(150,40,34,26,"var(--good-soft)","var(--good)")}${T(167,58,"CAP",{fs:10,c:"var(--good)"})}
 ${R(224,72,46,36,"var(--bad-soft)","var(--bad)")}${T(247,95,"O")}
 ${R(270,72,180,36,"var(--accent-soft)","var(--accent)")}${T(360,95,"<tspan font-style='italic'>lacZ</tspan>")}
 ${R(450,72,110,36,"var(--accent-soft)","var(--accent)")}${T(505,95,"<tspan font-style='italic'>lacY</tspan>")}
 ${R(560,72,90,36,"var(--accent-soft)","var(--accent)")}${T(605,95,"<tspan font-style='italic'>lacA</tspan>")}
 ${T(65,130,"repressor gene",{fs:12,c:"var(--muted)"})}${T(65,146,"own promoter, always on",{fs:11,c:"var(--muted)",fw:500})}
 ${T(167,30,"positive (CAP-cAMP)",{fs:11,c:"var(--good)"})}${T(247,130,"negative",{fs:12,c:"var(--bad)"})}${T(247,146,"repressor binds",{fs:11,c:"var(--muted)",fw:500})}
 ${T(360,130,"β-galactosidase",{fs:12,c:"var(--muted)"})}${T(360,146,"lactose → glucose + galactose",{fs:11,c:"var(--muted)",fw:500})}
 ${T(505,130,"permease",{fs:12,c:"var(--muted)"})}${T(505,146,"imports lactose",{fs:11,c:"var(--muted)",fw:500})}
 ${T(605,130,"transacetylase",{fs:12,c:"var(--muted)"})}
 <path d="M 270 168 L 650 168" stroke="var(--accent)" stroke-width="2"/><path d="M 650 168 l -9 -5 v 10 z" fill="var(--accent)"/>${T(460,184,"one polycistronic mRNA from one promoter",{fs:11,c:"var(--accent)"})}
</svg>`;
const lacStates=`<svg viewBox="0 0 680 270" role="img" aria-label="Three conditions: no lactose off, lactose with glucose low, lactose without glucose high">
 ${[["No lactose","repressor on O","OFF","var(--bad)",false,true],["Lactose + glucose","repressor off · no cAMP-CAP","LOW (+)","var(--warn)",false,false],["Lactose, no glucose","repressor off · CAP-cAMP bound","HIGH (++)","var(--good)",true,false]].map(([h,s,lv,c,cap,rep],i)=>{const y=20+i*84;return `
  ${T(10,y+14,h,{a:"start",fs:13,fw:700})}${T(10,y+32,s,{a:"start",fs:11,c:"var(--muted)",fw:500})}
  <line x1="210" y1="${y+40}" x2="560" y2="${y+40}" stroke="var(--ink)" stroke-width="2.5"/>
  ${R(230,y+28,60,24,"var(--warn-soft)")}${T(260,y+45,"P",{fs:12})}${R(290,y+28,36,24,"var(--bad-soft)","var(--bad)")}${T(308,y+45,"O",{fs:12})}${R(326,y+28,200,24,"var(--accent-soft)","var(--accent)")}${T(426,y+45,"Z  Y  A",{fs:12})}
  ${cap?`<ellipse cx="245" cy="${y+18}" rx="22" ry="11" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.5"/>${T(245,y+22,"CAP",{fs:9,c:"var(--good)"})}`:""}
  ${rep?`<rect x="285" y="${y+8}" width="46" height="22" rx="10" fill="var(--bad)" />${T(308,y+23,"rep",{fs:10,c:"var(--surface)"})}`:`<rect x="${cap?560:575}" y="${y+6}" width="46" height="22" rx="10" fill="none" stroke="var(--bad)" stroke-dasharray="4 3"/>${T(cap?583:598,y+21,"rep",{fs:10,c:"var(--bad)"})}`}
  ${T(650,y+45,lv,{a:"end",fs:13,fw:700,c})}`}).join("")}
</svg>`;
const attn=`<svg viewBox="0 0 680 250" role="img" aria-label="trp attenuation: high tryptophan gives 3-4 terminator, low tryptophan gives 2-3 antiterminator">
 ${T(170,20,"Tryptophan high",{fw:700})}${T(510,20,"Tryptophan low",{fw:700})}
 <line x1="340" y1="10" x2="340" y2="240" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="5 5"/>
 <line x1="20" y1="200" x2="320" y2="200" stroke="var(--ink)" stroke-width="2.5"/>
 ${R(30,186,60,28,"var(--warn-soft)")}${T(60,205,"1",{fs:13})}${R(95,186,60,28,"var(--sunk)")}${T(125,205,"2",{fs:13})}
 <ellipse cx="110" cy="182" rx="56" ry="22" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>${T(110,175,"ribosome",{fs:11,c:"var(--accent)"})}${T(110,190,"covers 1 → 2",{fs:10,c:"var(--accent)",fw:500})}
 <path d="M 200 200 L 200 110 Q 230 70 260 110 L 260 200" fill="none" stroke="var(--bad)" stroke-width="5"/>
 ${T(186,160,"3",{fs:13,c:"var(--bad)"})}${T(274,160,"4",{fs:13,c:"var(--bad)"})}
 ${T(300,192,"UUUU",{fs:11,ff:"var(--f-mono)",c:"var(--muted)"})}
 ${T(170,236,"3–4 terminator forms → RNA Pol releases → LOW",{fs:12,c:"var(--bad)"})}
 <line x1="360" y1="200" x2="660" y2="200" stroke="var(--ink)" stroke-width="2.5"/>
 ${R(370,186,60,28,"var(--warn-soft)")}${T(400,205,"1",{fs:13})}
 <ellipse cx="400" cy="172" rx="44" ry="20" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>${T(400,168,"stalled",{fs:11,c:"var(--accent)"})}${T(400,182,"at UGG UGG",{fs:10,c:"var(--accent)",fw:500})}
 <path d="M 470 200 L 470 110 Q 500 70 530 110 L 530 200" fill="none" stroke="var(--good)" stroke-width="5"/>
 ${T(456,160,"2",{fs:13,c:"var(--good)"})}${T(544,160,"3",{fs:13,c:"var(--good)"})}
 ${R(570,186,60,28,"var(--sunk)")}${T(600,205,"4",{fs:13})}${T(600,178,"unpaired",{fs:10,c:"var(--muted)",fw:500})}
 ${T(510,236,"2–3 antiterminator → transcription continues → HIGH",{fs:12,c:"var(--good)"})}
</svg>`;
const term=`<svg viewBox="0 0 680 170" role="img" aria-label="Rho-dependent versus Rho-independent termination">
 ${T(170,20,"Rho-dependent",{fw:700})}${T(510,20,"Factor-independent",{fw:700})}
 <line x1="340" y1="10" x2="340" y2="160" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="5 5"/>
 <line x1="20" y1="110" x2="300" y2="110" stroke="var(--ink)" stroke-width="2.5"/>
 <ellipse cx="250" cy="100" rx="38" ry="20" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2"/>${T(250,104,"RNA Pol",{fs:11})}
 <circle cx="120" cy="92" r="20" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>${T(120,96,"Rho",{fs:11,c:"var(--accent)"})}
 <path d="M 145 92 L 205 92" stroke="var(--accent)" stroke-width="2"/><path d="M 208 92 l -9 -5 v 10 z" fill="var(--accent)"/>
 ${T(170,140,"Rho binds C-rich RNA, chases RNA Pol, releases it",{fs:11,c:"var(--muted)",fw:500})}
 <line x1="360" y1="130" x2="660" y2="130" stroke="var(--ink)" stroke-width="2.5"/>
 <path d="M 450 130 L 450 70 Q 480 34 510 70 L 510 130" fill="none" stroke="var(--bad)" stroke-width="5"/>
 ${T(480,104,"GC",{fs:11,c:"var(--bad)"})}${T(560,122,"UUUUUUUU",{fs:11,ff:"var(--f-mono)",c:"var(--muted)"})}
 ${T(510,156,"GC-rich stem-loop then ~7–8 U: RNA Pol pauses and falls off",{fs:11,c:"var(--muted)",fw:500})}
</svg>`;

HUB.add({
blocks:[{id:"t9",n:9,name:"Prokaryotic gene regulation",prof:"Banerjee",c:"#A0207F",s:"#F6DDEE",cd:"#EE8BD3",sd:"#3A1430"}],
topics:[
 {id:"switch",block:"t9",lec:"Banerjee · Ch 11.1–11.2",title:"Operons, genetic switches & allostery"},
 {id:"lac",block:"t9",lec:"Banerjee · Ch 11.2",title:"lac operon: induction & mutants"},
 {id:"mero",block:"t9",lec:"Banerjee · Ch 11.2",title:"Merozygotes, cis vs trans"},
 {id:"capc",block:"t9",lec:"Banerjee · Ch 11.3",title:"CAP-cAMP & solving lac questions"},
 {id:"trp",block:"t9",lec:"Banerjee · Ch 11.4–11.5",title:"Termination, trp operon & attenuation"}
],
figs:{
 "t9-lac":{svg:lacMap,cap:"The lac region. lacI (own promoter) makes the repressor. The promoter carries the CAP site (positive regulation); the operator binds the repressor (negative regulation). lacZ, lacY and lacA share one promoter and one mRNA."},
 "t9-states":{svg:lacStates,cap:"Combining negative and positive control. No lactose: repressor on the operator, OFF. Lactose + glucose: repressor released but little cAMP, so CAP can't help: LOW. Lactose, no glucose: repressor off and CAP-cAMP bound: HIGH."},
 "t9-attn":{svg:attn,cap:"trp attenuation. High Trp: the ribosome translates the leader peptide and covers regions 1–2, so 3 pairs with 4 (terminator) and transcription stops. Low Trp: the ribosome stalls at the UGG UGG codons in region 1, 2 pairs with 3 (antiterminator), 4 stays unpaired, transcription continues."},
 "t9-term":{svg:term,cap:"Bacterial termination. Rho-dependent: Rho protein recognizes a C-rich site and releases RNA Pol. Factor-independent (Rho-independent): a GC-rich stem-loop followed by a run of U makes RNA Pol pause and release."}
},
notes:{
switch:`
<h4>Why regulate genes at all?</h4>
<p>Otherwise every gene would be expressed all the time: lots of unnecessary proteins and RNAs would be made and resources would be greatly wasted (lecture). Cells express a gene only when its product is needed, so they don't spend energy on, say, lactose enzymes when there's no lactose.</p>
<ul><li>Prokaryotic regulation is relatively simple: it relies on <b>genetic switches</b> that toggle specific genes on or off.</li>
<li>The cell must sense environmental conditions, and regulation responds to them.</li></ul>
<h4>Operons</h4>
<p>An <b>operon</b> is a sequence containing multiple loci that are transcribed together, from <b>one promoter</b> into one (polycistronic) mRNA.</p>
<ul><li>Single promoter, so expression is <b>all or nothing</b> for the whole set.</li><li>The genes are usually functionally related (e.g. enzymes of one pathway). Gene order often matches the order the products act in the pathway (no need to memorize the trp pathway).</li></ul>
<!--fig:t9-lac-->
<h4>Genetic switches: negative and positive regulation</h4>
<div class="tbl"><table><tr><th></th><th>Negative regulation</th><th>Positive regulation</th></tr>
<tr><td>Regulatory protein</td><td><b>Repressor</b></td><td><b>Activator</b></td></tr>
<tr><td>Binds</td><td>The <b>operator</b></td><td>An activator binding site near the promoter</td></tr>
<tr><td>Effect when bound</td><td>Blocks RNA Pol → transcription OFF</td><td>Helps RNA Pol bind → transcription UP</td></tr>
<tr><td>lac example</td><td>lac repressor (lacI)</td><td>CAP-cAMP</td></tr></table></div>
<h4>Allosteric regulation</h4>
<ul>
<li><i>Allos</i> = other, <i>steros</i> = shape. <b>Allosteric effectors</b> are small molecules that bind a regulatory protein at a site other than its DNA-binding site, usually carrying a signal about the environment.</li>
<li>Binding changes the protein's shape, so its DNA-binding site gains or loses the ability to bind DNA.</li>
<li>Examples: <b>allolactose</b> (inducer) makes the lac repressor <b>release</b> the operator; <b>tryptophan</b> (corepressor) makes the trp repressor <b>bind</b> the operator; <b>cAMP</b> makes CAP <b>bind</b> its site.</li>
</ul>`,
lac:`
<h4>The lactose operon</h4>
<p>Needed to import and break down lactose. It should switch <b>ON when lactose is present AND glucose is low or absent</b> (glucose is the preferred sugar).</p>
<ul><li><b>Negative regulation</b> (repressor) switches the operon on when <b>lactose is present</b>.</li><li><b>Positive regulation</b> (CAP-cAMP) fine-tunes expression depending on <b>available glucose</b>.</li></ul>
<div class="tbl"><table><tr><th>Locus</th><th>What it is</th><th>Type</th></tr>
<tr><td><i>lacI</i></td><td>Regulatory gene for the <b>lac repressor</b>, just upstream of the operon (its own promoter, expressed constantly)</td><td>codes a protein: trans</td></tr>
<tr><td><i>lacP</i></td><td><b>Promoter</b>, includes the CAP binding site (<b>positive</b> regulation)</td><td>DNA site: cis</td></tr>
<tr><td><i>lacO</i></td><td><b>Operator</b>, where the repressor binds (<b>negative</b> regulation)</td><td>DNA site: cis</td></tr>
<tr><td><i>lacZ</i></td><td><b>β-galactosidase</b>: cleaves lactose into glucose + galactose (also makes allolactose)</td><td>structural</td></tr>
<tr><td><i>lacY</i></td><td><b>Permease</b>: imports lactose</td><td>structural</td></tr></table></div>
<h4>Induction (negative regulation)</h4>
<ul>
<li><b>Lactose absent</b>: the repressor binds the operator and blocks RNA Pol. <b>No expression.</b></li>
<li><b>Lactose present</b>: some is converted to <b>allolactose</b>, the <b>allosteric effector (inducer)</b>. It binds the repressor, changing its shape so it releases the operator, and transcription proceeds.</li>
</ul>
<h4>Jacob & Monod's mutants</h4>
<p>Wild type gets a <b>+</b> (I⁺ P⁺ O⁺ Z⁺ Y⁺); inactive mutants a <b>−</b> (I⁻ P⁻ Z⁻ Y⁻). Two special ones:</p>
<div class="warn">In these experiments the cells grew on <b>glycerol</b> (no lactose, no glucose) and “induced” means <b>artificial induction with IPTG</b>, a lactose look-alike that the repressor binds. So the Noninduced/Induced tables test the repressor only.</div>
<ul><li><b>O<sup>C</sup></b> = <b>constitutive mutation of lacO</b>: the operator sequence is changed so the repressor can't bind, so operon expression is always ON.</li>
<li><b>I<sup>S</sup></b> = <b>superrepressor</b>: the repressor can't bind the inducer, so it stays on the operator.</li></ul>
<div class="tbl"><table><tr><th>Genotype</th><th>Z non-ind.</th><th>Z induced</th><th>Y non-ind.</th><th>Y induced</th><th>Why</th></tr>
<tr><td>I⁺ P⁺ O⁺ Z⁺ Y⁺</td><td>−</td><td>+</td><td>−</td><td>+</td><td>normal inducible</td></tr>
<tr><td>P⁻ O⁺ Z⁺ Y⁺</td><td>−</td><td>−</td><td>−</td><td>−</td><td>no promoter, nothing transcribed</td></tr>
<tr><td>P⁺ O⁺ Z⁻ Y⁺</td><td>−</td><td>−</td><td>−</td><td>+</td><td>only Z is broken</td></tr>
<tr><td>P⁺ O⁺ Z⁺ Y⁻</td><td>−</td><td>+</td><td>−</td><td>−</td><td>only Y is broken</td></tr>
<tr><td>P⁺ O<sup>C</sup> Z⁺ Y⁺</td><td>+</td><td>+</td><td>+</td><td>+</td><td><b>constitutive</b>: repressor can't bind the operator</td></tr>
<tr><td>I⁻ P⁺ O⁺ Z⁺ Y⁺</td><td>+</td><td>+</td><td>+</td><td>+</td><td><b>constitutive</b>: repressor inactive, so expression is always ON</td></tr>
<tr><td>I<sup>S</sup> P⁺ O⁺ Z⁺ Y⁺</td><td>−</td><td>−</td><td>−</td><td>−</td><td>repressor can't be released (uninducible)</td></tr>
<tr><td>I<sup>S</sup> P⁺ O<sup>C</sup> Z⁺ Y⁺</td><td>+</td><td>+</td><td>+</td><td>+</td><td>O<sup>C</sup> <b>masks</b> I<sup>S</sup> (a kind of epistasis)</td></tr></table></div>
<p><b>Constitutive</b> = expressed all the time, regardless of inducer.</p>`,
mero:`
<h4>Merozygotes</h4>
<ul><li>An <b>F′ plasmid</b> carries the F factor plus a piece of the chromosome (Topic 5). An F′ lac plasmid makes the cell <b>partially diploid</b> for the lac region: a <b>merozygote</b>.</li>
<li>Written <span class="mono">chromosome / F′ plasmid</span>, e.g. I⁺ P⁺ O⁺ Z⁻ Y⁺ / F′ I⁻ P⁺ O⁺ Z⁺ Y⁺.</li>
<li>Merozygotes show which alleles are dominant and whether a locus acts on its own DNA only or on both copies.</li></ul>
<h4>Cis- vs trans-acting</h4>
<div class="tbl"><table><tr><th></th><th>Cis-acting</th><th>Trans-acting</th></tr>
<tr><td>What</td><td><b>DNA sequence elements</b> (promoter, operator)</td><td><b>Diffusible products</b>, usually proteins (repressor, CAP, the enzymes)</td></tr>
<tr><td>Acts on</td><td>Only genes on the <b>same</b> DNA molecule, next to it</td><td>Genes on <b>any</b> DNA molecule in the cell</td></tr>
<tr><td>lac examples</td><td>P, O (O<sup>C</sup> controls only the Z and Y beside it)</td><td>I (I⁺, I⁻, I<sup>S</sup>), CAP; Z and Y products work wherever they're made</td></tr></table></div>
<h4>What the merozygote experiments showed</h4>
<div class="tbl"><table><tr><th>Genotype</th><th>Z non-ind.</th><th>Z ind.</th><th>Y non-ind.</th><th>Y ind.</th><th>Conclusion</th></tr>
<tr><td>I⁺P⁺O⁺Z⁺Y⁺ / F′ I⁺P⁺O⁺Z⁻Y⁺</td><td>−</td><td>+</td><td>−</td><td>+</td><td><b>Z⁺ is dominant</b> to Z⁻ (same for Y)</td></tr>
<tr><td>I⁺P⁺O⁺Z⁻Y⁺ / F′ I⁺P⁺O<sup>C</sup>Z⁺Y⁻</td><td>+</td><td>+</td><td>−</td><td>+</td><td><b>O<sup>C</sup> is cis-acting</b> (cis-dominant): only the Z⁺ beside it is constitutive</td></tr>
<tr><td>I⁺P⁺O⁺Z⁻Y⁺ / F′ I⁻P⁺O⁺Z⁺Y⁺</td><td>−</td><td>+</td><td>−</td><td>+</td><td><b>I⁺ is dominant</b> to I⁻ and <b>I⁺ is trans-acting</b>: repressor from the chromosome controls the plasmid</td></tr>
<tr><td>I⁺P⁺O⁺Z⁺Y⁺ / F′ I<sup>S</sup>P⁺O⁺Z⁺Y⁺</td><td>−</td><td>−</td><td>−</td><td>−</td><td><b>I<sup>S</sup> is dominant</b> (trans-dominant) over I⁺: superrepressor sits on both operators</td></tr></table></div>
<p>Dominance order for lacI: <b>I<sup>S</sup> &gt; I⁺ &gt; I⁻</b>. A trans-acting protein reaches every O⁺; an operator only controls its own operon.</p>`,
capc:`
<h4>Positive regulation: CAP-cAMP</h4>
<ul>
<li>Glucose <b>inhibits</b> (lowers) the conversion of ATP to <b>cyclic AMP (cAMP)</b> by adenylate cyclase. So: glucose high → cAMP low; glucose low → cAMP high.</li>
<li>The activator is <b>CAP</b> (catabolite activator protein). <b>cAMP is its allosteric effector.</b></li>
<li>CAP-cAMP binds the CAP site in the promoter region and helps RNA Pol bind, <b>enhancing</b> expression.</li>
<li>Without CAP-cAMP the promoter is weak: a released operator gives only <b>minimal</b> transcription.</li>
</ul>
<h4>Combining negative and positive regulation</h4>
<div class="tbl"><table><tr><th>No lactose</th><th>Lactose + high glucose</th><th>Lactose + low glucose</th></tr><tr><td><b>OFF</b> (−)</td><td><b>LOW</b> (+)</td><td><b>HIGH</b> (++)</td></tr></table></div>
<!--fig:t9-states-->
<h4>CAP mutants (induced cells)</h4>
<div class="tbl"><table><tr><th>Genotype</th><th>Z: lac only</th><th>Z: lac + glc</th><th>Y: lac only</th><th>Y: lac + glc</th></tr>
<tr><td>CAP⁺ I⁺ P⁺ O⁺ Z⁺ Y⁺</td><td>++</td><td>+</td><td>++</td><td>+</td></tr>
<tr><td>CAP⁻ I⁺ P⁺ O⁺ Z⁺ Y⁺</td><td>+</td><td>+</td><td>+</td><td>+</td></tr>
<tr><td>CAP⁺ I⁺ P⁺ O<sup>C</sup> Z⁺ Y⁻ / F′ CAP⁻ I⁺ P⁺ O⁺ Z⁻ Y⁺</td><td>++</td><td>+</td><td>++</td><td>+</td></tr></table></div>
<p>Conclusion: <b>CAP⁺ is trans-acting and dominant</b> to CAP⁻; the chromosome's CAP protein enhances the plasmid's Y⁺ too.</p>
<h4>Solving lac operon questions (lecture method)</h4>
<p><b>Step 1: is each structural gene expressed?</b></p>
<ol><li>Cross out non-functional Z and Y.</li><li>Cross out anything downstream of an inactive promoter (P⁻).</li><li>What <b>cis</b>-acting elements act on the remaining Zs and Ys? (O<sup>C</sup> → that copy ignores the repressor.)</li><li>What <b>trans</b>-acting factors act on them? (Any I<sup>S</sup> → every O⁺ copy is stuck off; else any I⁺ → O⁺ copies need inducer; only I⁻ → no repressor.)</li><li>Is expression constitutive? If not, is it induced?</li></ol>
<p><b>Step 2: minimal (+) or enhanced (++)?</b></p>
<ol><li>Is CAP functional anywhere in the cell? If not, it can't be enhanced.</li><li>Is glucose present? If so, it can't be enhanced.</li></ol>
<div class="warn"><b>Lecture example</b> (note the media: lactose only vs <b>glucose only</b>): CAP⁺ I⁺ P⁺ O<sup>C</sup> Z⁺ Y⁻ / F′ CAP⁻ I⁻ P⁺ O⁺ Z⁻ Y⁺.
<div class="tbl"><table><tr><th></th><th>Lactose only</th><th>Glucose only</th></tr><tr><td>lacZ</td><td>++</td><td>+</td></tr><tr><td>lacY</td><td>++</td><td>−</td></tr></table></div>
Z⁺ is beside O<sup>C</sup>: <b>constitutive</b>, so it's on even without lactose, but glucose keeps it at +. Y⁺ is beside O⁺ and I⁺ (trans, dominant) is present: <b>induced only when lactose is there</b>, so it's off in glucose only. CAP⁺ is functional, so expression is enhanced in lactose only.</div>
<div class="warn"><b>Two traps the lecture flagged:</b> don't assume induction by IPTG unless the question says so, and always read the growth medium. “Glucose only” means no inducer, so an inducible copy is off (−), not minimal.</div>
<div class="tbl"><table><tr><th>Medium</th><th>Inducer?</th><th>Can CAP enhance?</th><th>Wild type</th></tr>
<tr><td>Glycerol (no sugar)</td><td>no</td><td>yes</td><td>−</td></tr>
<tr><td>Glucose only</td><td>no</td><td>no</td><td>−</td></tr>
<tr><td>Lactose only</td><td>yes</td><td>yes</td><td>++</td></tr>
<tr><td>Lactose + glucose</td><td>yes</td><td>no</td><td>+</td></tr>
<tr><td>IPTG in glycerol</td><td>yes</td><td>yes</td><td>++</td></tr></table></div>`,
trp:`
<h4>Ending transcription in bacteria</h4>
<ul>
<li><b>Rho-dependent</b> termination: <b>Rho factor</b> proteins recognize C-rich termination sites on the RNA and trigger release of RNA Pol.</li>
<li><b>Factor-independent</b> (also called Rho-independent or intrinsic) termination: a <b>GC-rich</b> stretch followed by <b>7–8 As</b> in the template. The GC-rich RNA folds into a <b>stem-loop</b>; the run of Us makes RNA Pol pause and backtrack, it meets the stem-loop and releases.</li>
</ul>
<!--fig:t9-term-->
<h4>The tryptophan operon</h4>
<p>Makes the enzymes that <b>synthesize</b> Trp. It should switch <b>ON when Trp is insufficient</b> and fine-tune expression depending on <b>how much Trp is needed</b>.</p>
<ul><li><b>Negative regulation</b> switches it on when Trp is insufficient.</li><li><b>Attenuation</b> fine-tunes it depending on available Trp.</li></ul>
<h4>Negative regulation: a repressible operon</h4>
<ul>
<li><i>trpR</i>, elsewhere in the genome, encodes the trp repressor (trans-acting).</li>
<li><b>Trp low/absent</b>: the repressor <b>can't</b> bind the operator → operon <b>ON</b>.</li>
<li><b>Trp present</b>: Trp is the allosteric effector (<b>corepressor</b>); bound to it, the repressor binds the operator and blocks RNA Pol → <b>OFF</b>.</li>
<li>Contrast lac: lac is <b>inducible</b> (the effector removes the repressor); trp is <b>repressible</b> (the effector activates the repressor).</li>
</ul>
<h4>Attenuation</h4>
<ul>
<li>“Attenuate” = decrease. Attenuation is another kind of <b>negative</b> regulation: expression is reduced when Trp is <b>abundant</b>.</li>
<li>It acts <b>after</b> transcription starts and depends on ribosomes translating the nascent mRNA, which only works because prokaryotes couple transcription and translation.</li>
<li>The 162-bp <b>leader sequence</b> encodes <b>trpL</b>, a short (14-amino-acid) leader peptide containing <b>two adjacent Trp codons (UGG UGG)</b>, and an <b>attenuator</b>: a GC-rich sequence followed by 8 Us, a Rho-independent terminator.</li>
<li>The leader RNA has 4 regions that can pair two ways: <b>1–2 and 3–4</b>, <b>or 2–3</b>. 3–4 is the terminator; 2–3 is the antiterminator.</li>
</ul>
<div class="tbl"><table><tr><th>Trp level</th><th>Ribosome</th><th>Pairing</th><th>Result</th></tr>
<tr><td><b>High</b> (Trp-tRNA plentiful)</td><td>Translates the whole leader peptide, moving from region 1 onto region 2</td><td>Region 2 is covered, so <b>3–4</b> forms</td><td>Terminator → RNA Pol undergoes factor-independent termination: <b>LOW</b> expression</td></tr>
<tr><td><b>Low</b></td><td><b>Stalls</b> at the UGG UGG codons in region 1</td><td><b>2–3</b> pair, leaving 4 unpaired</td><td>No terminator → transcription continues: <b>HIGH</b> expression</td></tr></table></div>
<!--fig:t9-attn-->
<p>Other amino-acid biosynthesis operons (e.g. his, leu, phe) are attenuated the same way, with leader peptides rich in their own amino acid.</p>`
},
cards:[
["switch","Why regulate gene expression?","To make products only when needed and save energy and resources.",null],
["switch","What is an operon? (Topic 9)","Genes transcribed together from one promoter into one mRNA; expression is all or nothing.","t9-lac"],
["switch","Negative regulation","A repressor binds the operator and blocks transcription.",null],
["switch","Positive regulation","An activator binds near the promoter and increases transcription.",null],
["switch","Allosteric effector","Small molecule that binds a regulatory protein away from its DNA-binding site and changes its shape (and DNA binding).",null],
["switch","Inducible vs repressible operon","Inducible (lac): effector removes the repressor → ON. Repressible (trp): effector activates the repressor → OFF.",null],
["lac","When should the lac operon be ON (high)?","Lactose present AND glucose low/absent.","t9-states"],
["lac","lacI","Regulatory gene encoding the lac repressor; just upstream of the operon.","t9-lac"],
["lac","lacP","Promoter; includes the CAP binding site (positive regulation).","t9-lac"],
["lac","lacO","Operator; the repressor binds here (negative regulation).","t9-lac"],
["lac","lacZ","β-galactosidase: cleaves lactose into glucose + galactose.","t9-lac"],
["lac","lacY","Permease: imports lactose into the cell.","t9-lac"],
["lac","Inducer of the lac operon","Allolactose: allosteric effector that releases the repressor from the operator.",null],
["lac","Oᶜ","Constitutive mutation of lacO: repressor can't bind the operator → always expressed (cis).",null],
["lac","IPTG","Artificial inducer that binds the lac repressor; used with glycerol medium in the Jacob–Monod experiments.",null],
["capc","Glucose only: inducible lac copy vs Oᶜ copy","Inducible copy off (no inducer); Oᶜ copy on but only minimal (+), since glucose blocks CAP.",null],
["lac","Iˢ","Superrepressor: can't bind inducer, stays on the operator → never induced; dominant.",null],
["lac","I⁻","No functional repressor → constitutive; recessive to I⁺.",null],
["lac","P⁻","Inactive promoter: nothing downstream of it on that DNA is transcribed.",null],
["lac","Constitutive","Expressed all the time, regardless of inducer.",null],
["lac","Iˢ Oᶜ phenotype","Constitutive: Oᶜ masks Iˢ (the repressor can't bind the mutant operator).",null],
["mero","Merozygote","Partial diploid bacterium carrying an F′ plasmid with an extra copy of a region (e.g. lac).",null],
["mero","Cis-acting element","DNA sequence (promoter, operator) affecting only genes on the same DNA molecule.",null],
["mero","Trans-acting factor","Diffusible product (usually protein) affecting genes on any DNA molecule in the cell.",null],
["mero","Is Oᶜ cis or trans?","Cis: only the Z and Y on its own DNA become constitutive.",null],
["mero","Is I⁺ cis or trans?","Trans: the repressor protein reaches operators on both chromosome and plasmid.",null],
["mero","lacI dominance order","Iˢ > I⁺ > I⁻.",null],
["mero","I⁺ Z⁻ / F′ I⁻ Z⁺ (all else +) phenotype","Inducible Z: I⁺ repressor acts in trans on the plasmid operon.",null],
["capc","Effect of glucose on cAMP","Glucose inhibits the conversion of ATP to cAMP: high glucose → low cAMP.",null],
["capc","CAP","Catabolite activator protein; with cAMP bound it binds the promoter region and enhances lac transcription.","t9-states"],
["capc","Allosteric effector for CAP","cAMP.",null],
["capc","Lac operon: no lactose / lactose + glucose / lactose, no glucose","OFF / LOW / HIGH.","t9-states"],
["capc","Is CAP⁺ cis or trans?","Trans and dominant to CAP⁻.",null],
["capc","When can lac expression be enhanced (++)?","Only when it's expressed, CAP is functional, and glucose is absent.",null],
["trp","Rho-dependent termination","Rho protein recognizes a C-rich site and releases RNA Pol.","t9-term"],
["trp","Rho-independent termination","Also called factor-independent: GC-rich stem-loop followed by a run of U; RNA Pol pauses and releases.","t9-term"],
["trp","trp operon job","Synthesizes tryptophan; ON when Trp is insufficient.",null],
["trp","trpR","Gene elsewhere in the genome encoding the trp repressor.",null],
["trp","Corepressor","Tryptophan: binding it lets the trp repressor bind the operator.",null],
["trp","Attenuation","Post-initiation negative regulation: transcription terminates in the leader when Trp is abundant.","t9-attn"],
["trp","trpL leader peptide","14 amino acids with two adjacent Trp codons (UGG UGG).",null],
["trp","Two leader conformations","1–2 and 3–4 (terminator), or 2–3 (antiterminator).","t9-attn"],
["trp","High Trp: what pairs?","Ribosome covers region 2, so 3–4 forms the terminator → low expression.","t9-attn"],
["trp","Low Trp: what pairs?","Ribosome stalls at region 1; 2–3 pairs; 4 unpaired → no termination, high expression.","t9-attn"],
["trp","Why can't eukaryotes attenuate like this?","Transcription (nucleus) and translation (cytoplasm) aren't coupled.",null]
],
mcq:[
["switch","An operon is best defined as:","A set of genes transcribed from a single promoter into one mRNA",["A group of genes on different chromosomes controlled by one protein","A gene with several promoters","Any gene that encodes a regulatory protein"],"One promoter, one transcript, all or nothing.","t9-lac",null,1],
["switch","Why do bacteria regulate operons such as lac?","To avoid spending energy making proteins that aren't needed",["Because RNA polymerase can only transcribe one gene at a time","To prevent mutations in the structural genes","Because operons can't be translated without regulation"],"Expression is costly; regulation matches it to the environment.",null,null,1],
["switch","In negative regulation, the regulatory protein:","Is a repressor that blocks transcription when bound to DNA",["Is an activator that increases transcription when bound","Cuts the mRNA","Is always a small molecule"],"Repressor on the operator = off.",null,null,1],
["switch","An allosteric effector works by:","Binding a regulatory protein and changing the shape of its DNA-binding site",["Binding the DNA directly at the operator","Being transcribed into the operon's mRNA","Phosphorylating RNA polymerase"],"Allos = other, steros = shape.",null,null,1],
["switch","Which pair correctly matches effector and effect?","Allolactose: releases the lac repressor from DNA",["Tryptophan: releases the trp repressor from DNA","cAMP: releases CAP from DNA","Glucose: activates CAP directly"],"Trp makes its repressor bind; cAMP makes CAP bind; glucose lowers cAMP.",null,null,2],
["switch","The lac operon is inducible and the trp operon is repressible. This means:","The lac effector turns transcription on; the trp effector turns it off",["lac is always on; trp is always off","lac uses an activator only; trp uses no regulation","Both effectors turn transcription off"],"Inducer removes repressor; corepressor activates repressor.",null,null,2],
["switch","Genes in an operon are usually:","Functionally related, often acting in the same pathway",["Copies of the same gene","On different strands of DNA","Each preceded by its own promoter"],"One promoter for related products; order often follows the pathway.",null,null,1],
["lac","The lac operon is expressed at its highest level when:","Lactose is present and glucose is absent",["Lactose and glucose are both present","Lactose is absent and glucose is present","Neither sugar is present"],"Repressor released and CAP-cAMP bound.","t9-states",null,1],
["lac","Which lac locus is the binding site for the repressor?","lacO",["lacP","lacI","lacZ"],"The operator.","t9-lac",null,1],
["lac","β-galactosidase is encoded by:","lacZ",["lacY","lacI","lacO"],"lacY = permease; lacI = repressor.","t9-lac",null,1],
["lac","Permease's job is to:","Import lactose into the cell",["Cleave lactose into glucose and galactose","Bind the operator","Make cAMP"],"lacY.","t9-lac",null,1],
["lac","With no lactose present in a wild-type cell:","The repressor is bound to the operator and the operon is off",["CAP is bound and the operon is on","The repressor is degraded","Allolactose binds the operator"],"No inducer, repressor stays on.","t9-states",null,1],
["lac","The molecule that actually binds the lac repressor and induces the operon is:","Allolactose",["Lactose itself","Glucose","cAMP"],"Lactose is converted to allolactose, the allosteric effector.",null,null,2],
["lac","A strain is I⁺ P⁺ Oᶜ Z⁺ Y⁺. Without lactose, β-galactosidase is:","Expressed (constitutive)",["Not expressed","Expressed only if glucose is absent","Expressed only after induction"],"The repressor can't bind the mutant operator.",null,null,1],
["lac","A strain is I⁻ P⁺ O⁺ Z⁺ Y⁺. Its phenotype is:","Constitutive for Z and Y",["Uninducible","Inducible","Z constitutive, Y off"],"No functional repressor is made.",null,null,1],
["lac","A strain is Iˢ P⁺ O⁺ Z⁺ Y⁺. With lactose present:","Neither Z nor Y is expressed",["Both are expressed","Only Y is expressed","Only Z is expressed"],"The superrepressor can't bind inducer, so it stays on the operator.",null,null,2],
["lac","A strain is Iˢ P⁺ Oᶜ Z⁺ Y⁺. Its phenotype is:","Constitutive: Oᶜ masks Iˢ",["Uninducible: Iˢ masks Oᶜ","Inducible","Off unless glucose is absent"],"A repressor that can't bind the operator can't block it, however super it is.",null,[["Iˢ makes a repressor that never lets go of a normal operator.","Oᶜ is an operator the repressor can't bind at all.","So the repressor never gets on: Z and Y are always made. Oᶜ is epistatic to Iˢ."],["Iˢ needs a bindable operator to act.","No inducer is needed if the repressor can't bind.","CAP affects level, not on/off here."],"Ask: can the repressor reach this operator at all?"],2],
["lac","P⁻ Oᶜ Z⁺ Y⁺ (single copy) is:","Never expressed",["Constitutive","Inducible","Expressed only in glucose"],"No promoter, nothing is transcribed, whatever the operator does.",null,null,2],
["lac","P⁺ O⁺ Z⁻ Y⁺, induced. Which is true?","Permease is made; β-galactosidase isn't",["Neither is made","Both are made","β-galactosidase is made; permease isn't"],"Z⁻ only breaks Z; the operon is still transcribed.",null,null,1],
["lac","Why is Oᶜ called a constitutive mutation?","The repressor can't bind the operator, so transcription is never blocked",["It makes the repressor unable to bind inducer","It removes the promoter","It increases cAMP"],"Constitutive = always on.",null,null,1],
["lac","Why is I⁻ called a constitutive mutation?","No functional repressor is made, so nothing blocks the operator",["The repressor binds permanently","The operator is deleted","CAP is always bound"],"No repressor → always on.",null,null,1],
["lac","The Iˢ repressor differs from wild type because it:","Can't bind the inducer, so it can't release the operator",["Can't bind the operator","Is never made","Binds cAMP instead of allolactose"],"Superrepressor = uninducible.",null,null,1],
["mero","A merozygote is:","A bacterium that is partially diploid because it carries an F′ plasmid",["A eukaryotic cell with two nuclei","A phage carrying bacterial genes","A cell lacking the lac operon"],"F′ carries a chromosome segment such as lac.",null,null,1],
["mero","Which is a cis-acting element?","The lac operator",["The lac repressor","CAP","β-galactosidase"],"Operators and promoters are DNA sites acting on their own DNA molecule.",null,null,1],
["mero","Which is a trans-acting factor?","The lac repressor",["The lac operator","The lac promoter","The CAP binding site"],"Proteins diffuse and act on any copy.",null,null,1],
["mero","I⁺ P⁺ O⁺ Z⁻ Y⁺ / F′ I⁺ P⁺ Oᶜ Z⁺ Y⁻. Without inducer:","β-galactosidase is made; permease isn't",["Both are made","Neither is made","Permease is made; β-galactosidase isn't"],"Z⁺ sits beside Oᶜ (cis): constitutive. Y⁺ sits beside O⁺ and is repressed.",null,[["Cross out Z⁻ (chromosome) and Y⁻ (plasmid).","Remaining Z⁺ is on the plasmid next to Oᶜ: always on.","Remaining Y⁺ is on the chromosome next to O⁺ with I⁺ repressor present: off without inducer."],["Y⁺ isn't next to Oᶜ; Oᶜ is cis-acting.","Z⁺ is constitutive.","Reversed."],"Oᶜ only helps genes on its own DNA."],2],
["mero","I⁺ P⁺ O⁺ Z⁻ Y⁺ / F′ I⁻ P⁺ O⁺ Z⁺ Y⁺. Z expression is:","Inducible",["Constitutive","Never expressed","Constitutive without glucose only"],"I⁺ repressor acts in trans on the plasmid's O⁺; I⁺ is dominant to I⁻.",null,null,2],
["mero","I⁺ P⁺ O⁺ Z⁺ Y⁺ / F′ Iˢ P⁺ O⁺ Z⁺ Y⁺, with lactose:","Neither Z nor Y is expressed",["Both expressed normally","Only the chromosome's Z and Y are expressed","Expression is constitutive"],"Superrepressor is trans-acting and dominant, so it sits on both O⁺ operators.",null,null,2],
["mero","Rank the lacI alleles from most to least dominant.","Iˢ > I⁺ > I⁻",["I⁺ > Iˢ > I⁻","I⁻ > I⁺ > Iˢ","I⁺ > I⁻ > Iˢ"],"Superrepressor beats normal repressor; normal beats none.",null,null,2],
["mero","I⁻ P⁺ Oᶜ Z⁻ Y⁺ / F′ I⁺ P⁺ O⁺ Z⁺ Y⁻. Without inducer:","Permease is made; β-galactosidase isn't",["Both made","Neither made","β-galactosidase made; permease isn't"],"Y⁺ is beside Oᶜ: constitutive. Z⁺ is beside O⁺ and I⁺ repressor (trans) is present: off until induced.",null,[["Cross out Z⁻ (chromosome) and Y⁻ (plasmid).","Y⁺ (chromosome) is next to Oᶜ: on regardless of repressor.","Z⁺ (plasmid) is next to O⁺; I⁺ on the plasmid makes repressor, which blocks it without inducer."],["Z⁺'s operator works and repressor is present.","Y⁺ is constitutive.","Reversed."],"Pair each structural gene with its own operator first."],3],
["mero","I⁺ P⁻ Oᶜ Z⁺ Y⁺ / F′ I⁺ P⁺ O⁺ Z⁻ Y⁻. With lactose:","Nothing functional is made",["Both are constitutive","Both inducible","Z inducible only"],"The only Z⁺ Y⁺ are downstream of P⁻; the plasmid's genes are both broken.",null,null,3],
["mero","Which experiment shows Oᶜ is cis-acting?","Oᶜ on one copy makes only the genes on that same copy constitutive",["Oᶜ makes genes on both copies constitutive","Oᶜ has no effect in a merozygote","Oᶜ makes the repressor inactive"],"Partner copy with O⁺ stays inducible.",null,null,2],
["mero","An I⁻ mutation is complemented by I⁺ on an F′ plasmid. This shows the lacI product is:","Diffusible (trans-acting)",["Cis-acting","Part of the operator","A DNA sequence element"],"A protein from one DNA molecule acts on the other.",null,null,2],
["capc","Glucose affects the lac operon by:","Lowering cAMP levels, so CAP can't activate transcription",["Binding the repressor","Binding the operator","Degrading β-galactosidase directly"],"Glucose inhibits ATP → cAMP.",null,null,1],
["capc","The allosteric effector of CAP is:","cAMP",["Allolactose","Glucose","ATP"],"cAMP lets CAP bind its site.",null,null,1],
["capc","Lactose and high glucose are both present. A wild-type cell shows:","Low (minimal) lac expression",["No expression","High (enhanced) expression","Constitutive expression"],"Repressor gone but CAP-cAMP absent.","t9-states",null,2],
["capc","CAP⁻ I⁺ P⁺ O⁺ Z⁺ Y⁺ with lactose and no glucose gives:","Minimal (+) expression",["Enhanced (++) expression","No expression","Constitutive ++ expression"],"Induced but can't be enhanced without CAP.",null,null,2],
["capc","CAP⁺ I⁺ P⁺ Oᶜ Z⁺ Y⁻ / F′ CAP⁻ I⁺ P⁺ O⁺ Z⁻ Y⁺, lactose only. Z and Y levels?","Z ++, Y ++",["Z ++, Y +","Z +, Y ++","Z +, Y +"],"CAP⁺ is trans-acting and dominant, so it enhances both copies.",null,null,3],
["capc","Same genotype, lactose + glucose. Z and Y levels?","Z +, Y +",["Z ++, Y ++","Z ++, Y +","Z −, Y −"],"Glucose lowers cAMP, so no enhancement; both are still expressed.",null,null,2],
["capc","In the lecture's step 2, expression can only be enhanced if:","CAP is functional AND glucose is absent",["The operator is Oᶜ","Lactose is absent","The repressor is Iˢ"],"Both conditions needed.",null,null,1],
["capc","A mutation in adenylate cyclase prevents cAMP synthesis. With lactose and no glucose, lac expression is:","Minimal (+)",["Enhanced (++)","Off","Constitutive and enhanced"],"No cAMP → CAP can't bind, even though glucose is absent.",null,null,3],
["capc","A mutant CAP binds its DNA site even without cAMP. With lactose and high glucose, expression is likely:","Enhanced (++)",["Minimal (+)","Off","Uninducible"],"The glucose signal acts through cAMP; this CAP doesn't need it.",null,null,3],
["capc","Without lactose but with no glucose, a wild-type cell has lots of cAMP-CAP. lac expression is:","Off",["High","Low","Constitutive"],"The repressor still blocks the operator; CAP can't override it.",null,null,2],
["lac","In which medium would the lac operon be maximally expressed? (lecture comprehension check)","Low glucose, high lactose",["Low glucose, low lactose","High glucose, low lactose","High glucose, high lactose"],"Lactose removes the repressor; low glucose means high cAMP, so CAP-cAMP enhances.","t9-states",null,1],
["lac","Jacob and Monod grew cells on glycerol and induced with IPTG. Why glycerol?","It contains neither lactose nor glucose, so only the added IPTG controls induction and CAP isn't blocked",["Glycerol is the natural inducer","Glycerol inactivates the repressor","Glycerol is needed to make permease"],"Removing both sugars isolates the repressor's behaviour.",null,null,2],
["capc","CAP⁺ I⁺ P⁺ Oᶜ Z⁺ Y⁻ / F′ CAP⁻ I⁻ P⁺ O⁺ Z⁻ Y⁺ in glucose only. Z and Y?","Z +, Y −",["Z ++, Y ++","Z +, Y +","Z −, Y −"],"Lecture example. Z is constitutive (beside Oᶜ) but glucose blocks enhancement; Y⁺ is inducible and there's no lactose.",null,[["Cross out Z⁻ and Y⁻.","Z⁺ sits beside Oᶜ: on without inducer. Glucose → no CAP-cAMP → only +.","Y⁺ sits beside O⁺; I⁺ (trans) is present, and glucose only has no inducer → −."],["That's lactose only.","Treats Y as induced, but there's no lactose.","Z is constitutive."],"Read the medium: glucose only = no inducer."],3],
["capc","A wild-type cell in glucose only shows lac expression of:","− (none)",["+ (minimal)","++ (enhanced)","Constitutive +"],"No inducer, so the repressor stays on. Glucose doesn't induce.","t9-states",null,2],
["capc","An I⁻ strain (all else wild type, CAP⁺) in glycerol with no sugar. lac expression?","++",["−","+","Only with IPTG"],"No repressor → constitutive; no glucose → CAP-cAMP enhances.",null,null,3],
["trp","Rho-independent termination needs:","A GC-rich stem-loop followed by a run of U in the RNA",["Rho protein bound to C-rich RNA","A poly-A tail","A release factor"],"Intrinsic terminator.","t9-term",null,1],
["trp","Rho factor:","Recognizes C-rich sites in the RNA and releases RNA Pol",["Forms a GC-rich stem-loop","Binds the operator","Adds U to the transcript"],"Rho-dependent termination.","t9-term",null,1],
["trp","The trp operon should be ON when:","Tryptophan is insufficient",["Tryptophan is abundant","Lactose is present","Glucose is absent"],"It makes Trp.",null,null,1],
["trp","When tryptophan is abundant, the trp repressor:","Binds Trp and then binds the operator, turning the operon off",["Releases the operator","Is degraded","Binds cAMP"],"Trp is the corepressor.",null,null,1],
["trp","The trp repressor is encoded by trpR, elsewhere in the genome. A trpR⁻ (null) strain will:","Transcribe the operon even when Trp is present, though attenuation still reduces it",["Never transcribe the operon","Be identical to wild type","Make no leader peptide"],"No repressor, but attenuation still works.",null,null,2],
["trp","Attenuation acts:","After transcription initiation, in the leader sequence",["Before RNA Pol binds the promoter","During splicing","During translation of the structural genes only"],"It decides whether transcription continues past the leader.","t9-attn",null,1],
["trp","Attenuation requires transcription and translation to be:","Coupled (happening at the same time on the same RNA)",["Separated by the nuclear membrane","Performed by the same enzyme","Completed before the other begins"],"The ribosome's position on the leader steers RNA folding.",null,null,2],
["trp","With high Trp, which leader regions pair?","3–4, forming a terminator",["2–3, forming an antiterminator","1–4","None"],"Ribosome covers region 2.","t9-attn",null,2],
["trp","With low Trp, which leader regions pair?","2–3, leaving 4 unpaired",["3–4","1–2 and 3–4","1–3"],"Ribosome stalls at region 1.","t9-attn",null,2],
["trp","Why does the ribosome stall on the leader when Trp is low?","The leader contains two adjacent Trp codons and charged tRNA-Trp is scarce",["The leader has no start codon","RNA Pol blocks the ribosome","The repressor binds the ribosome"],"UGG UGG in region 1.",null,null,2],
["trp","Region 3 of the trp leader is deleted. What happens?","No terminator or antiterminator forms, so transcription continues even with high Trp",["Transcription always terminates","The repressor can't bind","The leader peptide can't be translated"],"3 is needed for both 2–3 and 3–4.","t9-attn",[["The terminator is 3–4; the antiterminator is 2–3.","Without region 3, neither stem forms.","No terminator → RNA Pol continues regardless of Trp: attenuation is lost."],["Region 4 can't pair alone.","Repressor binds the operator, not the leader.","The peptide is encoded in region 1."],"Find which stems need the deleted region."],3],
["trp","The two Trp codons in the leader are changed to Ala codons. With low Trp (but plenty of Ala), expression would be:","Low, because the ribosome no longer stalls, so 3–4 forms",["High, as in wild type","Unchanged by attenuation","Off, because the repressor binds"],"The sensor for Trp is gone; ribosome reads through and covers region 2.",null,null,3],
["trp","Both the trp repressor and attenuation respond to:","The level of tryptophan",["The level of glucose","The level of lactose","cAMP"],"Repressor via Trp binding; attenuation via charged tRNA-Trp.",null,null,1],
["trp","Which statement compares lac and trp correctly?","lac is inducible by its substrate; trp is repressed by its product",["Both are inducible","Both use CAP-cAMP","trp is turned on by allolactose"],"Catabolic vs anabolic logic.",null,null,2],
["trp","A leader mutation makes 2–3 pairing less likely and 3–4 pairing more likely. Under low Trp, trp operon expression would be: (lecture comprehension check)","Decreased compared with wild type",["Increased compared with wild type","Unchanged","Not enough information"],"Low Trp normally forms the 2–3 antiterminator. Favouring 3–4 forms the terminator more often, so transcription stops more.","t9-attn",null,2],
["trp","Why does attenuation not occur in eukaryotes?","Transcription in the nucleus is separated from translation in the cytoplasm",["Eukaryotes lack ribosomes","Eukaryotic RNA Pol can't pause","Eukaryotic mRNA can't form stem-loops"],"No coupling.",null,null,2]
],
sa:[
["switch","Compare negative and positive regulation, using one lac protein as an example of each, and explain what an allosteric effector does.",["Negative: repressor binds operator, blocks transcription (lac repressor)","Positive: activator binds near promoter, increases transcription (CAP)","Allosteric effector binds the regulator away from its DNA-binding site","Changes shape → changes DNA binding (allolactose, cAMP)"]],
["lac","Explain how the lac operon is induced when lactose appears.",["Without lactose the repressor (lacI) binds the operator","Lactose → allolactose, the inducer","Allolactose binds the repressor and changes its shape","Repressor releases the operator; RNA Pol transcribes Z, Y, A"]],
["mero","Using merozygotes, explain how you'd show that Oᶜ is cis-acting and I⁺ is trans-acting.",["F′ lac plasmid makes a partial diploid","Oᶜ on one copy makes only genes on that copy constitutive","I⁺ on one copy makes genes on both copies inducible","Cis = DNA site acting on its own molecule; trans = diffusible protein"]],
["capc","Explain why lac expression is high only when lactose is present and glucose is absent.",["Lactose → allolactose removes the repressor","Glucose inhibits ATP → cAMP","cAMP binds CAP; CAP-cAMP binds promoter region and enhances transcription","No lactose: off; lactose + glucose: low; lactose, no glucose: high"]],
["trp","Explain attenuation of the trp operon at high and low tryptophan.",["Leader encodes a peptide with two Trp codons; transcription and translation are coupled","High Trp: ribosome translates through, covers region 2, 3–4 terminator forms, transcription stops","Low Trp: ribosome stalls at region 1, 2–3 antiterminator forms","Region 4 unpaired → no termination → operon expressed"]],
["trp","Compare Rho-dependent and Rho-independent termination.",["Rho-dependent: Rho protein recognizes C-rich site","Rho releases RNA Pol","Rho-independent: GC-rich stem-loop then run of U","RNA Pol pauses, backtracks and releases"]]
],
probs:[
{t:"capc",lvl:3,title:"Lecture method: a full merozygote",prompt:"<p>For the merozygote <b>CAP⁺ I⁺ P⁺ O<sup>C</sup> Z⁺ Y⁻ / F′ CAP⁻ I⁻ P⁺ O⁺ Z⁻ Y⁺</b>, give β-galactosidase and permease levels (−, +, ++) with (a) lactose only and (b) glucose only. Also say whether each is constitutive or inducible.</p>",hints:["Cross out Z⁻ and Y⁻ first. Which copy is each remaining gene on?","The remaining Z⁺ is beside O<sup>C</sup>. The remaining Y⁺ is beside O⁺: is there a functional repressor anywhere in the cell?","CAP⁺ is trans-acting. Glucose blocks enhancement. Is there any inducer in glucose only?"],sol:"<p>Z⁺ is on the chromosome beside O<sup>C</sup> → <b>constitutive</b>. Y⁺ is on the plasmid beside O⁺; I⁺ from the chromosome is trans and dominant → <b>inducible</b>.</p><p>(a) Lactose only: induced, CAP⁺ (trans) present, no glucose → <b>Z ++, Y ++</b>.</p><p>(b) Glucose only: no lactose, so the inducible Y⁺ stays off; Z⁺ is constitutive but glucose blocks enhancement → <b>Z +, Y −</b>. This is the lecture's worked example.</p>",keys:["Crossed out Z⁻ and Y⁻","Z constitutive (cis O<sup>C</sup>)","Y inducible (I⁺ trans, dominant)","Lactose only ++ / ++; glucose only + / −"],fig:"t9-states"},
{t:"mero",lvl:2,title:"Read Jacob & Monod's merozygotes",prompt:"<p>Fill in Z and Y (noninduced / induced) for each strain and state the conclusion:</p><ol><li>I⁺ P⁺ O⁺ Z⁺ Y⁺ / F′ I⁺ P⁺ O⁺ Z⁻ Y⁺</li><li>I⁺ P⁺ O⁺ Z⁻ Y⁺ / F′ I⁺ P⁺ O<sup>C</sup> Z⁺ Y⁻</li><li>I⁺ P⁺ O⁺ Z⁻ Y⁺ / F′ I⁻ P⁺ O⁺ Z⁺ Y⁺</li><li>I⁺ P⁺ O⁺ Z⁺ Y⁺ / F′ I<sup>S</sup> P⁺ O⁺ Z⁺ Y⁺</li></ol>",hints:["Pair each functional Z and Y with the operator on its own DNA molecule.","A repressor protein reaches every O⁺ in the cell.","I<sup>S</sup> can't be removed by inducer."],sol:"<ol><li>Z −/+, Y −/+: <b>Z⁺ dominant</b> to Z⁻.</li><li>Z +/+, Y −/+: <b>O<sup>C</sup> is cis-acting</b>.</li><li>Z −/+, Y −/+: <b>I⁺ dominant and trans-acting</b>.</li><li>Z −/−, Y −/−: <b>I<sup>S</sup> dominant</b> (trans).</li></ol>",keys:["Strain 1 inducible; Z⁺ dominant","Strain 2 Z constitutive, Y inducible; O<sup>C</sup> cis","Strain 3 inducible; I⁺ trans and dominant","Strain 4 uninducible; I<sup>S</sup> dominant"]},
{t:"trp",lvl:2,title:"Attenuation mutants",prompt:"<p>Predict trp operon transcription past the attenuator at <b>high</b> and <b>low</b> Trp, and explain, for: (a) wild type; (b) leader start codon mutated so trpL isn't translated; (c) region 2 deleted; (d) a trpR null with intact leader.</p>",hints:["Without a ribosome on the leader, which pairing forms first as the RNA is made? (1–2, then 3–4.)","Without region 2, can the antiterminator form?","The repressor acts at the operator; attenuation still acts."],sol:"<p>(a) High: 3–4 terminator, low transcription. Low: stall, 2–3, high.</p><p>(b) No ribosome: 1–2 pairs, then 3–4 → termination at <b>both</b> levels (low expression).</p><p>(c) No region 2 → no antiterminator → 3–4 always forms → <b>low at both</b>.</p><p>(d) Initiation happens even at high Trp (no repressor), but attenuation still terminates most transcripts at high Trp, and high expression at low Trp.</p>",keys:["Wild type correct at both levels","No translation → 1–2 + 3–4 → terminates","Δ region 2 → 3–4 always → low","trpR⁻: initiation constitutive, attenuation still fine-tunes"],fig:"t9-attn"}
]
});
})();
