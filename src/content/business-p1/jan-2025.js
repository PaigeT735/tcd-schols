export default {
  id: 'jan-2025',
  label: 'Jan 2025',
  kind: 'paper',
  title: 'January 2025 paper (2024/25 Schols)',
  summary: `The paper that was missing from this site, and it changes the analysis. **Three of six questions are about climate and sustainability** (degrowth, ESG, COP29 finance), so the old claim that Paper 1 "dropped sustainability after 2021" was wrong. It also asks about **return to office**, **university philanthropy** and a **social-enterprise business-model case** (Late-Plate). Questions are short and blunt here: most are one or two sentences ending in "Discuss", unlike the long context paragraphs of 2023 and 2026.`,
  meta: [['Format', 'Six questions, answer two'], ['Time', '2 h 15 min'], ['Length limit', 'Max three written pages per answer'], ['Examiners', 'Malan, O’Hagan Luff, Campbell, Donnelly-Cox'], ['News window', '2024']],
  questions: [
    /* ------------------------------------------------------------------ Q1 */
    {
      id: 'q1',
      n: 1,
      title: 'Degrowth or green growth, and which levers would make either succeed?',
      tags: ['Climate', 'Political economy', 'Growth', 'Policy levers'],
      prompt: `Given that a continuation of our current patterns of production and consumption will lead to irreversible and catastrophic environmental degradation, should we aim to pursue a future of degrowth or of green growth, and what are the key levers which would make either approach a success?`,
      plan: `## Introduction
- **Hook:** the 2025 Global Carbon Budget projected record fossil CO₂ emissions of **38.1 billion tonnes** (+1.1%), and warned that the remaining **1.5°C budget (170bn t)** would be used up **before 2030** at current rates.
- **Premise accepted:** the question grants that "business as usual" is catastrophic, so the debate is about **which kind of change**, not whether to change.
- **Define:**
  - **Green growth:** keep GDP rising while cutting emissions and resource use in **absolute** terms (OECD, *Towards Green Growth*, 2011).
  - **Degrowth:** a planned, democratic **reduction of energy and material throughput** in rich countries, with wellbeing protected (Kallis; Hickel, *Less is More*, 2020; Jackson, *Prosperity without Growth*, 2009).
- **Thesis:** rich economies should pursue **green growth as the main engine** (it is happening and it is politically feasible), **disciplined by degrowth's insights** (sufficiency, wellbeing metrics, limits on material use) where decoupling is too slow.
- **Roadmap:** the evidence on decoupling; the case for degrowth; levers for each; verdict.

## Main point 1 — Green growth: decoupling is real, but too slow
- **Claim:** absolute decoupling now happens at scale, which undermines the claim that growth must stop.
  - **Evidence for:** the ECIU found **43 countries** absolutely decoupled emissions from GDP in 2015–2023, covering **46%** of world GDP (2025); the Global Carbon Project counts **35 countries** cutting emissions while growing, twice as many as a decade earlier.
  - **Investment shift:** the IEA expects **$2.2tn** of clean-energy investment in 2025, twice the **$1.1tn** going to fossil fuels.
  - **Technology curves:** EV sales passed **17m** in 2024 (over **20%** of global car sales); solar and battery costs have fallen by around 90% in a decade.
- **Counter-argument:** decoupling rates are far too slow. Vogel and Hickel (*Lancet Planetary Health*, 2023) found the 11 high-income countries that decoupled in 2013–2019 would need to cut emissions roughly **ten times faster** to meet fair-share Paris targets.
- **Further caution:** territorial figures can hide **offshored emissions**; the **Jevons paradox** means efficiency can raise total use.

> [!judge] Mini-verdict
> Green growth works in direction but not yet at the required speed.

## Main point 2 — Degrowth: right about limits, weak on politics and the Global South
- **Claim:** degrowth correctly says that **material throughput**, not just carbon, is the problem, and that GDP is a poor measure of welfare.
  - **Beyond carbon:** biodiversity loss, water and materials are harder to decouple than electricity.
  - **Wellbeing alternatives:** Raworth's **Doughnut** (social floor, ecological ceiling); Ireland's **Wellbeing Framework** (2022); New Zealand's Wellbeing Budget (2019).
  - **Fairness:** the richest 10% cause a disproportionate share of emissions, so cutting luxury consumption is efficient and just.
- **Counter-argument:**
  - **Politics:** no democracy has voted for shrinking income. Recessions cut emissions but cause unemployment and backlash (2009, 2020).
  - **Debt and welfare states:** pensions and public debt rely on growth.
  - **Global South:** about **700m** people still live in extreme poverty; degrowth is meant only for rich countries, but rich-country demand drives poorer countries' exports.

> [!judge] Mini-verdict
> Degrowth is stronger as a **critique and a set of tools** than as a whole programme.

## Main point 3 — The levers that make either approach work
- **For green growth:**
  - **Carbon pricing:** the EU ETS covers about 40% of EU emissions; ETS2 (buildings and road transport) is now delayed to **2028**.
  - **Industrial policy and public investment:** the US Inflation Reduction Act (2022), partly reversed by the July 2025 tax law, shows how fragile this lever is.
  - **Finance:** cheaper capital for developing countries (the COP29 goal of **$300bn a year by 2035**).
  - **Regulation and standards:** EU car CO₂ standards; binding targets (EU **90% cut by 2040**, with up to 5 points from international credits).
- **For degrowth / sufficiency:**
  - **Working-time reduction:** four-day-week trials covering 2,896 workers in 141 firms found better wellbeing with output maintained (*Nature Human Behaviour*, 2025).
  - **Universal basic services**, repair rights and longer product lives (EU Right to Repair Directive, 2024).
  - **Taxing luxury emissions** (private jets, frequent flyers).
- **Business levers:** circular business models (Patagonia's Worn Wear, Interface carpets), product-as-a-service, honest disclosure.
- **Ireland check:** emissions fell only **2.2%** in 2025 and are **14.5%** below 2018 against a **51%** legal target for 2030 (EPA), which shows that targets without levers fail.

## Conclusion
- **Answer:** pursue **green growth with limits**: rapid decarbonisation driven by prices, public investment and regulation, combined with sufficiency measures where technology cannot move fast enough.
- **Key test:** judge success by **absolute emissions and material use**, not GDP.
- **Final line:** the choice is less "growth or no growth" than "growth of what, for whom, and within which limits".`,
      evidence: `!stat 38.1bn t | Fossil CO₂ emissions, 2025 record (+1.1%) (Global Carbon Budget)
!stat 170bn t | Remaining 1.5°C carbon budget, gone before 2030 at current rates
!stat 43 | Countries absolutely decoupled 2015–2023, 46% of world GDP (ECIU, 2025)
!stat 10× | Speed-up in decoupling rich countries need for Paris fair shares (Vogel and Hickel, 2023)
!stat $2.2tn vs $1.1tn | Clean vs fossil energy investment, 2025 (IEA)
!stat 1.47°C | 2025 warming above pre-industrial; 2023–25 average above 1.5°C (Copernicus)

#### Theories and thinkers
- **Green growth:** OECD (2011); Stern Review (2006); the Porter hypothesis (regulation spurs innovation).
- **Degrowth:** Jackson (2009); Hickel (2020); Kallis; Raworth's Doughnut (2017).
- **Jevons paradox;** the **Kaya identity** (emissions = population × GDP per head × energy intensity × carbon intensity).

#### Extra examples
- **UK:** emissions roughly halved since 1990 while GDP grew (territorial basis).
- **China:** emissions growth slowed sharply in 2024–25 as renewables expanded.
- **Ireland:** agriculture is the hardest sector; cattle numbers fell 3.3% in 2025 but farm emissions barely moved.

#### Pitfalls
- Answer **both** parts: the choice **and** the levers.
- Don't caricature degrowth as "recession"; it is a planned, selective programme.`,
    },
    /* ------------------------------------------------------------------ Q2 */
    {
      id: 'q2',
      n: 2,
      title: 'Forcing a complete return to the office is wrong-headed and will not work',
      tags: ['Work', 'HR / OB', 'Management', 'Evidence'],
      prompt: `Forcing a complete return to the office (post Covid) is wrong-headed and it simply will not work. Discuss.`,
      plan: `## Introduction
- **Hook:** Amazon ordered about **350,000** corporate staff back **five days a week from 2 January 2025**; Dell, JPMorgan, AT&T and others followed.
- **Note the wording:** the statement makes **two claims**: mandates are **wrong-headed** (a judgement about values and strategy) and they **will not work** (an empirical prediction). Treat them separately.
- **Define:** "complete return" means five days on site with no routine remote option, as distinct from **hybrid** (typically 2–3 days at home).
- **Thesis:** largely agree. Blanket five-day mandates are usually **wrong-headed for knowledge work**, because the best evidence shows hybrid keeps productivity and cuts quits. But they **can "work"** in a narrow sense (compliance, culture, and sometimes deliberately trimming staff), and some roles do need presence.
- **Roadmap:** the evidence on hybrid; why firms mandate anyway; when presence matters; verdict.

## Main point 1 — The evidence favours hybrid, not full return
- **Claim:** the strongest causal evidence shows hybrid work keeps performance and improves retention.
  - **Randomised trial:** Bloom, Han and Liang (*Nature*, 2024) studied **1,612** Trip.com graduates; two home days a week **cut quits by one-third** with **no effect on performance or promotion**. Quit falls were largest for women, non-managers and long commuters.
  - **Talent:** surveys after Amazon's announcement found most staff considered leaving; mandates tend to lose **senior and high-performing** staff who have outside options.
  - **Engagement is already low:** Gallup found global engagement fell to **21%** in 2024 (costing about **$438bn**) and **20%** in 2025, led by falling **manager** engagement.
- **Theory:** **self-determination theory** (autonomy drives motivation); the **psychological contract** (taking away a granted benefit feels like a breach).

> [!judge] Mini-verdict
> Forcing full return throws away a cheap retention tool.

## Main point 2 — Why firms mandate anyway, and in what sense it "works"
- **Claim:** mandates often succeed in what leaders actually want, which is not always productivity.
  - **Collaboration and learning:** a Microsoft study of **61,000** employees found remote work made networks more siloed and communication more asynchronous (Yang et al., *Nature Human Behaviour*, 2022). Juniors learn by watching ("osmosis"; the **Allen curve**: communication falls sharply with distance).
  - **Culture and control:** proximity makes monitoring easier (principal–agent problem).
  - **Sunk costs:** long office leases and city-centre politics.
  - **Quiet headcount cuts:** some executives admit mandates are expected to prompt voluntary exits, which "works" as a cheaper layoff, though it loses the people firms most want to keep.
- **Counter-argument:** "working" by attrition is **wrong-headed** precisely because it is unselective and damages trust.

> [!judge] Mini-verdict
> Mandates can achieve compliance, but at a hidden cost in talent and goodwill.

## Main point 3 — Context matters: role, firm and country
- **Claim:** the right answer depends on task type, not ideology.
  - **Tasks:** creative, onboarding-heavy and client-facing roles benefit from presence; focused individual work often does not.
  - **Ireland:** the **Code of Practice on the right to request remote work** (March 2024) gives a legal right to ask, not to receive. Almost **20%** of Irish workers worked from home at least half the time in 2024 vs an EU average of **8.9%** (Eurostat). Home-working has been easing since 2025.
  - **Regional benefits:** remote work helps rural Ireland and eases Dublin housing and transport pressure.
  - **Equity:** remote work helps carers and disabled workers, but also risks **proximity bias**, where those in the office get promoted.

> [!judge] Mini-verdict
> "complete" is the problem word; a designed hybrid usually beats both extremes.

## Conclusion
- **Answer:** agree that **forcing a complete** return is wrong-headed for most knowledge work, because hybrid gives the collaboration benefits without the retention costs.
- **Qualify "will not work":** mandates can be enforced, but they rarely deliver productivity gains and often lose the best staff.
- **Recommendation:** team-level agreements, purposeful "anchor days", output-based management and better management training.
- **Final line:** the question is not where people work, but whether managers can lead by results rather than by sight.`,
      evidence: `!stat 2 Jan 2025 | Amazon's five-day mandate begins (~350,000 corporate staff)
!stat −33% | Quit rate from hybrid working, no performance loss (Bloom et al., Nature, 2024)
!stat 1,612 | Employees in the Trip.com randomised trial
!stat 20% | Global employee engagement in 2025, lowest since 2020 (Gallup)
!stat ~20% vs 8.9% | Irish vs EU workers mostly working from home, 2024 (Eurostat)
!stat 61,000 | Microsoft employees in the remote-collaboration study (2022)

#### Theories and thinkers
- **Self-determination theory (Deci and Ryan);** **psychological contract (Rousseau).**
- **Agency theory** and monitoring; **proximity bias;** the **Allen curve.**
- **Herzberg:** flexibility as a motivator or a hygiene factor?

#### Extra examples
- **JPMorgan** (five days from March 2025); **Dell** (five days from March 2025).
- **Ireland:** Work Life Balance and Miscellaneous Provisions Act 2023 and the WRC Code (March 2024).
- **Four-day week trials** as the opposite direction of travel.

#### Pitfalls
- Separate "wrong-headed" from "won't work".
- Distinguish hybrid from fully remote; much negative evidence is about fully remote work.`,
    },
    /* ------------------------------------------------------------------ Q3 */
    {
      id: 'q3',
      n: 3,
      title: 'Is ESG driven by business considerations or ethical ones?',
      tags: ['ESG', 'Ethics', 'Finance', 'Corporate responsibility'],
      prompt: `Environmental, Social and Governance (ESG) issues inform both investment decisions and organisational behaviour. Is the ESG agenda driven predominantly by business considerations or ethical considerations?`,
      plan: `## Introduction
- **Hook:** in 2025 global sustainable funds suffered their **first annual net outflows** since Morningstar began tracking them (**$84bn**), and the UN-backed **Net-Zero Banking Alliance** voted to shut down in October 2025 after every major US bank left.
- **Define ESG:** a framework for assessing firms on **environmental** (emissions, resources), **social** (labour, communities) and **governance** (boards, pay, ethics) factors. It began as an **investment-risk** concept (UN Global Compact's *Who Cares Wins*, 2004).
- **Thesis:** ESG is driven **predominantly by business considerations** (risk, cost of capital, regulation, reputation and client demand), with ethics as the **origin and the justification**. The 2024–25 retreat shows this: when the business case weakened politically, commitments weakened too.
- **Roadmap:** the business drivers; the ethical drivers; what the backlash reveals; verdict.

## Main point 1 — ESG as a business tool
- **Claim:** most ESG activity is justified by risk and return.
  - **Investor logic:** ESG factors as **financially material risks** (stranded assets, litigation, supply-chain disruption). Larry Fink's letters framed climate as "investment risk" (2020).
  - **Evidence of value:** a meta-study of about 2,000 studies found around **90%** show a non-negative link between ESG and financial performance (Friede, Busch and Bassen, 2015).
  - **Regulation:** EU disclosure rules (SFDR, CSRD) made ESG a **compliance** matter.
  - **Instrumental stakeholder theory** (Donaldson and Preston, 1995): treat stakeholders well because it pays.
  - **Creating shared value** (Porter and Kramer, 2011).
- **Counter-argument:** if ESG is only instrumental, it will be dropped when it stops paying, which is what happened.

## Main point 2 — The ethical engine
- **Claim:** ethics supplies the purpose, especially for firms and investors with mission-led owners.
  - **Roots:** faith-based exclusion screens (Quakers, Methodists), the anti-apartheid divestment movement of the 1980s.
  - **Normative stakeholder theory** (Freeman): stakeholders have moral claims regardless of profit.
  - **Mission-led firms:** Patagonia transferred ownership to a trust and a non-profit (2022); B Corps such as Ben & Jerry's.
  - **Employees and young consumers** reward values, not only returns.
- **Counter-argument:** **greenwashing** shows how ethics is used as marketing, e.g. the SEC fined DWS **$19m** in 2023 over ESG claims.

## Main point 3 — What the 2024–25 retreat reveals
- **Claim:** the backlash is the best natural experiment, and it points to business drivers.
  - **US politics:** anti-ESG state laws and antitrust threats led JPMorgan, Citi, Bank of America, Morgan Stanley, Wells Fargo and Goldman Sachs to leave the NZBA; it closed on **3 October 2025**. Wells Fargo dropped its 2050 financed-emissions target.
  - **EU simplification:** the **Omnibus I** deal (December 2025) cut CSRD reporting to firms with over **1,000 employees and €450m turnover**, and due diligence to over **5,000 employees and €1.5bn**.
  - **Markets:** fund outflows were led by performance concerns and the AI-driven rally in tech and energy.
- **But:** most banks kept their **internal** net-zero targets, and clean-energy investment still hit records, suggesting the **underlying business case** for decarbonisation survives even as the **label** "ESG" fades ("greenhushing").
- **Friedman's point** (1970): managers spending shareholders' money on social goals is a "tax"; ESG's retreat partly vindicates this.

## Conclusion
- **Answer:** **predominantly business**. ESG spread because it was framed as risk management and was enforced by regulators and clients; it retreated when political and legal costs rose.
- **Ethics matters** at the margin: it explains founders like Patagonia's, sets the agenda, and keeps commitments alive after the label falls out of fashion.
- **Final line:** a durable ESG agenda needs both: ethics to decide what matters, and business incentives (or law) to make it stick.`,
      evidence: `!stat −$84bn | Global sustainable fund net outflows in 2025, first annual outflow (Morningstar)
!stat 3 Oct 2025 | Net-Zero Banking Alliance ceases operations
!stat ~150 banks | NZBA at its peak, >40% of global banking assets
!stat 1,000 / €450m | New CSRD reporting thresholds (Omnibus I, Dec 2025)
!stat ~90% | Studies showing a non-negative ESG–performance link (Friede et al., 2015)
!stat $19m | SEC fine on DWS for misleading ESG claims (2023)

#### Theories and thinkers
- **Friedman (1970);** **Freeman (1984);** **Donaldson and Preston (1995).**
- **Porter and Kramer (2011)** shared value; **legitimacy theory;** **greenwashing / greenhushing.**

#### Extra examples
- **Unilever** scaled back some purpose-led targets in 2024 under investor pressure.
- **Norway's sovereign wealth fund** as a long-term ethical investor with exclusion lists.

#### Pitfalls
- Don't treat "business" and "ethics" as opposites; show how they interact.
- Cover both parts of the question: investment decisions **and** organisational behaviour.`,
    },
    /* ------------------------------------------------------------------ Q4 */
    {
      id: 'q4',
      n: 4,
      title: 'Universities place themselves in great danger by accepting large philanthropic gifts',
      tags: ['Ethics', 'Governance', 'Higher education', 'Stakeholders'],
      prompt: `Universities place themselves in great danger by accepting large philanthropic gifts. Discuss.`,
      plan: `## Introduction
- **Hook:** in December 2023 the University of Pennsylvania's president, Liz Magill, resigned days after donor **Ross Stevens** threatened to withdraw a **$100m** gift; at Harvard, donors such as Len Blavatnik paused giving.
- **Define:** "large philanthropic gifts" are private donations big enough to fund buildings, chairs or institutes, often carrying naming rights or conditions.
- **Thesis:** large gifts carry **real but manageable** dangers: to **academic freedom**, **reputation** and **mission**. The danger becomes "great" only when governance is weak, gifts are conditional or the source is tainted. With strong gift-acceptance rules, the benefits usually outweigh the risks.
- **Roadmap:** the benefits; three dangers; how to govern gifts.

## Main point 1 — Why universities need and benefit from gifts
- **Claim:** philanthropy funds what states and fees will not.
  - **Access:** Michael Bloomberg's **$1.8bn** gift (2018) let Johns Hopkins admit students regardless of ability to pay.
  - **Research:** large gifts founded the Broad Institute (Harvard–MIT).
  - **Ireland:** Chuck Feeney's Atlantic Philanthropies invested **over €1bn** in Ireland, much of it in university buildings and research.
  - **Funding squeeze:** public funding per student has fallen in many systems, and in the US the July 2025 tax law raised the endowment tax to as much as **8%** for the richest private universities.

> [!judge] Mini-verdict
> Refusing large gifts entirely would cost students and research.

## Main point 2 — The dangers
- **Reputational contagion:**
  - **Sackler / OxyContin:** Tufts removed the Sackler name from five facilities in 2019; others refused future gifts.
  - **Epstein:** MIT accepted about **$800,000**; its president apologised in 2019 and the Media Lab director resigned.
  - **LSE and Gaddafi (2011):** a £1.5m pledge from Saif Gaddafi's foundation led to the director's resignation.
- **Influence and academic freedom:**
  - **Penn and Harvard (2023):** donors used gifts as leverage over leadership and speech policies.
  - **Resource dependence theory** (Pfeffer and Salancik, 1978): whoever controls critical resources gains power over the organisation.
  - Gifts can skew research priorities towards donors' interests (e.g. fossil-fuel-funded energy centres).
- **Mission and equity:**
  - Gifts favour already-rich universities, widening inequality between institutions.
  - Critics such as Reich (*Just Giving*, 2018) argue big philanthropy is a form of unaccountable power, subsidised by tax relief.
- **Counter-argument:** most gifts come without scandal; the dangers come from a small number of donors and poor due diligence.

## Main point 3 — Governing the danger
- **Claim:** good governance turns a "great danger" into a manageable risk.
  - **Due diligence and ethics committees:** the **Woolf Inquiry** into LSE (2011) recommended a gift-acceptance code and ethics committee.
  - **No conditions on academic content:** donors fund areas, not conclusions; independent hiring.
  - **Transparency:** publish major gifts and conditions.
  - **Naming policies with exit clauses:** Trinity's 2023 decision to remove Berkeley's name from its library shows names can be revisited.
  - **Diversified funding** so no single donor has leverage.

> [!judge] Mini-verdict
> The danger lies less in the gift than in dependence and secrecy.

## Conclusion
- **Answer:** partly agree: large gifts **can** endanger independence and reputation, as Penn, MIT and LSE show.
- **But** the danger is not inherent; it is a governance failure.
- **Final line:** universities should accept generosity, but never sell the one thing donors cannot buy without destroying it: their independence.`,
      evidence: `!stat $100m | Gift Ross Stevens threatened to withdraw from Penn (Dec 2023)
!stat ~$800,000 | Epstein donations to MIT (apology 2019)
!stat £1.5m | Gaddafi foundation pledge to LSE; director resigned (2011)
!stat $1.8bn | Bloomberg gift to Johns Hopkins for need-blind admission (2018)
!stat up to 8% | New US endowment tax rate for the richest private universities (July 2025)
!stat 5 | Tufts facilities stripped of the Sackler name (2019)

#### Theories and thinkers
- **Resource dependence theory (Pfeffer and Salancik);** **stakeholder salience (Mitchell et al., 1997).**
- **Reich, *Just Giving* (2018);** **Giridharadas, *Winners Take All* (2018).**
- **Academic freedom** as a public good.

#### Extra examples
- **Harvard and the US federal government (2025):** frozen federal funding shows the same dependence risk with the state.
- **TCD's Berkeley Library renaming (2023)** as a naming-rights example.

#### Pitfalls
- "Great danger" is strong; test it rather than accept it.
- Separate the **source** problem (tainted money) from the **leverage** problem (influence).`,
    },
    /* ------------------------------------------------------------------ Q5 */
    {
      id: 'q5',
      n: 5,
      title: 'COP29 climate finance: why should rich nations pay, and why the backlash?',
      tags: ['Climate', 'Global justice', 'Finance', 'Politics'],
      prompt: `The COP29 resulted in an agreement to triple the level of finance to developing countries, but this has been described as 'utterly inadequate' by both developing countries and environmentalists. Why should wealthier nations be expected to agree to provide this finance and why was there such a negative reaction to the agreement?`,
      plan: `## Introduction
- **Hook:** at COP29 in Baku (November 2024) developed countries agreed a **New Collective Quantified Goal** of at least **$300bn a year by 2035**, tripling the old **$100bn** goal, alongside a call on "all actors" to scale finance to **$1.3tn a year** by 2035.
- **Two questions:** a normative one (**why should** rich countries pay?) and an explanatory one (**why** the negative reaction?). Answer both.
- **Thesis:** wealthier nations should pay because of **responsibility, capacity and self-interest**, now reinforced by international law; the backlash was justified because the deal is **too small, too slow, too loan-heavy and too vague** relative to need.

## Main point 1 — Why wealthier nations should pay
- **Historical responsibility:** rich countries emitted most of the CO₂ already in the atmosphere. The **UNFCCC (1992)** set "common but differentiated responsibilities and respective capabilities" (CBDR-RC).
- **Polluter pays and benefit principles:** rich countries grew wealthy on fossil fuels, so they benefited from the harm.
- **Ability to pay:** capacity matters even apart from blame.
- **Law:** the **ICJ advisory opinion** (23 July 2025, unanimous) found states have climate obligations under treaties, human rights and customary law; failure to act, including fossil-fuel subsidies or licences, may be an internationally wrongful act.
- **Self-interest:** climate damage abroad spreads through supply chains, migration, conflict and food prices; cheap finance for emerging-market clean energy is the cheapest emissions cut available.
- **Counter-argument:** China is now the largest emitter and is classed as "developing" under the UNFCCC; rich-country voters face their own pressures.
- **Rebuttal:** COP29 encouraged voluntary contributions from developing countries (such as China) for the first time; responsibility is shared but not equal.

## Main point 2 — Why the reaction was so negative
- **Scale vs need:** developing countries had asked for **$1.3tn** from developed countries; estimates of their needs run to **$5–7tn** up to 2030. Johan Rockström called the deal "too little, too late".
- **Timing and inflation:** $300bn by **2035** is worth much less in real terms; the original $100bn goal (set in 2009 for 2020) was only met in **2022**.
- **Quality:** much climate finance comes as **loans**, adding to the debt of countries already paying high interest; "mobilised" private finance is hard to count.
- **Vagueness:** the $1.3tn is a call on "all actors", with no binding split between public and private money.
- **Process:** the gavel came down in the final hours with objections from India and small island states; India called the sum paltry.
- **Politics since:** the US withdrew from the Paris Agreement (January 2025), raising doubts about delivery; COP30 (Belém, 2025) agreed to triple **adaptation** finance by 2035 but dropped a fossil-fuel roadmap.

## Main point 3 — What would make the finance adequate?
- **More grants for adaptation and loss and damage** (the Loss and Damage Fund agreed at COP27–28).
- **Lower cost of capital:** guarantees, multilateral development bank reform (Bridgetown Initiative led by Barbados).
- **New sources:** levies on aviation, shipping or fossil-fuel windfall profits.
- **Ireland's role:** Ireland pledged **€225m a year** in climate finance by 2025; delivery is a test of credibility.

## Conclusion
- **Answer:** wealthier nations should pay out of **justice, law and self-interest**.
- **Reaction:** the negative response was **largely justified**: the goal is a step forward on paper but small, late and vague relative to the scale of harm.
- **Final line:** climate finance is not charity; it is the price of a stable climate that rich countries also need.`,
      evidence: `!stat $300bn | Developed-country climate finance goal per year by 2035 (COP29)
!stat $1.3tn | "All actors" goal per year by 2035; what developing countries had asked for
!stat $100bn | Old goal, set for 2020, first met in 2022
!stat $5–7tn | Developing-country needs estimates up to 2030
!stat 23 Jul 2025 | ICJ advisory opinion on states' climate obligations
!stat €225m | Ireland's annual climate-finance pledge by 2025

#### Theories and thinkers
- **CBDR-RC (UNFCCC, 1992);** **polluter-pays principle;** **Rawls** (fair terms of cooperation).
- **Collective action / free-rider problem** (Olson); **global public goods.**

#### Extra examples
- **COP30 (Belém):** "Global Mutirão" decision; triple adaptation finance by 2035.
- **Pakistan floods (2022):** about $30bn in damage, a case for loss and damage funding.

#### Pitfalls
- Answer **both** "why should" and "why the reaction".
- Separate public grants, loans and private finance.`,
    },
    /* ------------------------------------------------------------------ Q6 */
    {
      id: 'q6',
      n: 6,
      title: 'Late-Plate: venture capital or venture philanthropy?',
      tags: ['Entrepreneurship', 'Business models', 'Social enterprise', 'Governance'],
      prompt: `You have developed 'Late-Plate', an app that connects diners looking for an inexpensive meal with restaurants willing to offer cut price dining to clear breakfast buffets and lunch / dinner menus that will go to waste after day's end. You are looking for the right business model and organization structure. Two investors are keen to finance Late-Plate's development but they are urging you to adopt quite different organization and governance models. A venture capitalist wants to invest and take an ownership stake to support you in building scale, and then sell this business. A venture philanthropist is urging you to take a grant and loan package from them to develop a sustainable social enterprise with stakeholder representation in its governance. Compare and contrast the two business models that might emerge. Explain which you would choose and why.`,
      plan: `## Introduction
- **Context:** food waste is a big, measurable problem; real firms show both paths. **Too Good To Go** (Copenhagen, 2016) is VC-backed, a certified **B Corp**, and claims **over 120m users** and **600m+ meals saved** by 2025. **FoodCloud**, founded by two Trinity students, is a **non-profit social enterprise** that has redistributed about **450m meals** with Tesco and others.
- **Task:** compare and contrast the two models, then **choose and justify**. Write as the founder ("I would choose...").
- **Thesis:** I would choose a **mission-locked hybrid**: take **venture capital** to win a market with strong network effects, but adopt a legal structure (B Corp / benefit company with a mission clause) that protects the food-waste purpose. If that is not on offer, I would pick the VC route with conditions rather than the philanthropic route, because Late-Plate is a **revenue-generating marketplace**, not a charity service.

## Main point 1 — The VC model
- **How it works:** equity for cash; investors seek returns from a few big winners (**power law**) within a **fund life of around 10 years**, so they push for fast growth and an **exit** (trade sale or IPO).
- **Business model:** two-sided marketplace; revenue from commission per meal, a restaurant subscription, or a small consumer fee. Value grows with **network effects**: more diners attract more restaurants.
- **Strengths:** capital to solve the **cold-start problem** in many cities at once; expertise and networks; speed against rivals.
- **Weaknesses:** **mission drift** (pressure to sell any discounted food, not only surplus); loss of control; an exit to a buyer who may not care about waste; "growth at all costs".

## Main point 2 — The venture-philanthropy / social-enterprise model
- **How it works:** grants plus loans (patient capital) with non-financial support; success measured by **social impact** (meals saved, CO₂ avoided) as well as finances. Governance includes stakeholders (restaurants, charities, users) on the board.
- **Business model:** may keep fees low, add charity redistribution of unsold meals (FoodCloud's model), and reinvest surpluses.
- **Strengths:** mission protection; legitimacy with local authorities and NGOs; less pressure to exit; access to public support (Ireland's **National Social Enterprise Policy**).
- **Weaknesses:** less capital, slower scaling; loan repayments with thin margins; stakeholder boards can slow decisions; risk of losing a winner-takes-most market to a VC-backed rival.

## Main point 3 — Compare and contrast directly
| Dimension | VC model | Venture philanthropy |
| --- | --- | --- |
| Goal | Financial return; exit | Social impact; sustainability |
| Capital | Equity, large, fast | Grants and loans, smaller, patient |
| Control | Investor board seats | Stakeholder representation |
| Time horizon | 5–10 years to exit | Open-ended |
| Main risk | Mission drift | Under-scaling |
- **Theory:** hybrid organisations face tension between social and commercial logics (Battilana and Dorado, 2010); **mission drift** is the key governance risk.

## Main point 4 — My choice and why
- **Choice:** VC funding inside a **mission-locked structure**:
  - **B Corp certification** or a benefit-company form; a mission clause in the articles; a **golden share** or impact KPIs tied to founder control.
  - **Precedent:** Too Good To Go combines VC funding with B Corp status and an impact report.
- **Why not pure philanthropy?** Food-waste apps are a **network-effect market** where the biggest platform wins; under-funding risks the mission failing altogether.
- **Why not pure VC?** Without locks, the exit could end the mission.
- **Alternative view:** if Late-Plate's main beneficiaries were low-income diners and charities rather than paying customers, the social-enterprise model would fit better (FoodCloud's path).

## Conclusion
- **Answer:** both models can work; the choice depends on whether the venture is primarily a **market** or a **service**.
- **My verdict:** Late-Plate is a market, so I would take VC capital with legal mission protection.
- **Final line:** the best structure is the one that lets the business grow fast enough to matter without forgetting why it exists.`,
      evidence: `!stat 120m+ | Too Good To Go registered users (2025)
!stat 600m+ | Meals saved by Too Good To Go since launch
!stat ~450m | Meals redistributed through FoodCloud's network (2026)
!stat 2016 | Too Good To Go founded in Copenhagen; B Corp since 2019
!stat ~10 years | Typical VC fund life, which drives exit pressure

#### Theories and thinkers
- **Business Model Canvas (Osterwalder and Pigneur);** **two-sided markets and network effects.**
- **Hybrid organising and mission drift (Battilana and Dorado, 2010; Ebrahim et al., 2014).**
- **Lean Startup (Ries, 2011)** for testing demand before scaling.

#### Extra examples
- **Patagonia (2022):** steward ownership as an extreme mission lock.
- **Olio** (UK food-sharing app), **Karma** (Sweden) as rivals.

#### Pitfalls
- You must **choose** and justify; don't sit on the fence.
- Compare on the same dimensions (goal, capital, control, horizon, risk).`,
    },
  ],
};
