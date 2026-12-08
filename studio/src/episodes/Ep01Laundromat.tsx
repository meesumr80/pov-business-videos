import React from "react";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Background } from "../components/Background";
import { Character } from "../components/Character";
import {
  Banner,
  Card,
  CashLine,
  CostStack,
  HandList,
  HoursGauge,
  Kinetic,
  LockBox,
  MeterBar,
  SubscribeCTA,
  Tag,
  TextCard,
  TwoPaths,
} from "../components/Graphics";
import { CardboardSign, Letter, MapPin, Phone, Washer } from "../components/Props";
import { FlapBoard, SplitFlapRow } from "../components/SplitFlap";
import { Rel, Shot, YearTrack } from "../lib/Shot";
import { colors, fonts, sec } from "../lib/theme";

const EP = "01_Laundromat";
/** Length of audio/voiceover.wav in seconds. */
export const EP01_SECONDS = 666.25;

const S: React.FC<Omit<React.ComponentProps<typeof Shot>, "episode">> = (p) => <Shot {...p} episode={EP} />;

const GREEN = colors.green;
const RED = colors.red;
const PAPER = colors.paper;

export const Ep01Laundromat: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio src={staticFile(`${EP}/audio/voiceover.wav`)} />

      {/* ================= 1. HOOK ================= */}
      <S start={0} end={30.5} bg="BG01" move="in" name="1 Hook">
        {(r) => (
          <>
            <Character who="you" x={1560} expr="tired" exprAt={[{ at: r(14.3), expr: "worried" }, { at: r(28.8), expr: "neutral" }]} enter="fade" />
            <Phone
              at={r(0.5)}
              x={150}
              y={130}
              listing={[
                { at: r(5.6), text: "LAUNDROMAT — CLOSED" },
                { at: r(7.4), text: "Equipment included with lease" },
                { at: r(9.6), text: "8 washers · 6 dryers" },
              ]}
              bankAt={r(14.1)}
              balance="$10,200"
            />
            <FromTo from={r(14.3)} to={r(19.3)}>
              <div style={{ position: "absolute", left: 680, top: 140 }}>
                <FlapBoard label="SAVINGS">
                  <SplitFlapRow text="$10,200" at={r(14.3)} />
                </FlapBoard>
              </div>
            </FromTo>
            <Tag at={r(19.6)} x={1100} y={240} text="Age 31 · night shifts" bg={PAPER} size={46} exitAt={r(25)} />
            <Tag at={r(25.6)} x={1050} y={260} text="Message sent ✓" bg={PAPER} size={46} />
            <Tag at={r(27.6)} x={1080} y={360} text="Reply: 4 minutes" bg={colors.mustard} size={46} rotate={3} />
            <Kinetic y={820} size={96} lines={[{ at: r(29.0), text: "Tomorrow, you start." }]} />
          </>
        )}
      </S>

      {/* ================= 2. ORDINARY LIFE + SEARCHING ================= */}
      <S start={30.5} end={37.8} bg="BG02" move="right" name="2 Warehouse">
        {(r) => (
          <>
            <Character who="you" x={500} expr="tired" walkTo={1300} walkFrames={[r(31), r(37.5)]} enter="none" />
            <Tag at={r(33.3)} x={1400} y={250} text="10 PM → 6 AM" size={60} />
            <Tag at={r(35.7)} x={1400} y={380} text="Sleep until 2 PM" bg={PAPER} size={48} rotate={2} />
          </>
        )}
      </S>

      <S start={37.8} end={84.5} bg="BG03" move="in" name="2 The sheet">
        {(r) => (
          <>
            <Character who="you" x={1720} scale={0.85} expr="neutral" exprAt={[{ at: r(50.8), expr: "worried" }, { at: r(65), expr: "neutral" }, { at: r(82.5), expr: "happy" }]} />
            <ComparisonSheet r={r} />
            <Tag at={r(77.3)} x={1500} y={300} text="Costs $1.25 to run" bg={PAPER} size={46} />
            <Tag at={r(80.0)} x={1500} y={410} text="Sells for $5.50" bg={GREEN} color={PAPER} size={52} rotate={2} />
          </>
        )}
      </S>

      <S start={84.5} end={87.0} bg="BG04" move="in" name="2 Exterior">
        {() => <Character who="you" x={300} expr="neutral" walkTo={800} walkFrames={[0, sec(2.4)]} enter="none" />}
      </S>

      <S start={87.0} end={89.5} bg="BG05" move="in" name="2 Inside">
        {() => <Character who="you" x={1450} expr="worried" />}
      </S>

      <S start={89.5} end={98.5} bg="BG06" move="in" name="2 Washer #4">
        {(r) => (
          <>
            <CardboardSign at={r(90.5)} x={760} y={230} peelAt={r(95.3)} />
            <Tag at={r(90.0)} x={1580} y={200} text="#4" size={80} />
            <Character who="you" x={1700} y={1080} scale={0.9} expr="neutral" exprAt={[{ at: r(96.5), expr: "smug" }]} enterAt={r(94)} />
          </>
        )}
      </S>

      <S start={98.5} end={103.8} bg="BG05" move="out" name="2 Subscribe">
        {(r) => (
          <>
            <Character who="you" x={1400} expr="happy" />
            <SubscribeCTA at={r(98.8)} dur={sec(5)} />
          </>
        )}
      </S>

      {/* ================= 3. DOUBT + ANTAGONIST ================= */}
      <S start={103.8} end={115.0} bg="BG07" move="in" name="3 Dinner">
        {(r) => (
          <>
            <Character who="relative1" x={330} scale={0.82} y={1010} expr="neutral" exprAt={[{ at: r(111), expr: "laugh" }, { at: r(113), expr: "happy" }]} seed={1} />
            <Character who="relative2" x={590} scale={0.82} y={1010} expr="neutral" exprAt={[{ at: r(111), expr: "laugh" }, { at: r(113), expr: "happy" }]} seed={2} />
            <Character who="maya" x={860} scale={0.9} y={1030} expr="neutral" exprAt={[{ at: r(111.2), expr: "happy" }]} seed={3} />
            <Character who="derek" x={1200} expr="smug" exprAt={[{ at: r(108.6), expr: "laugh" }, { at: r(112.8), expr: "smug" }]} seed={4} />
            <Character who="you" x={1620} expr="neutral" exprAt={[{ at: r(111.6), expr: "laugh" }, { at: r(113.4), expr: "sad" }]} seed={5} />
            <Tag at={r(108.6)} x={1120} y={170} text="“So you're washing other people's socks now?”" bg={PAPER} size={44} exitAt={r(113)} />
          </>
        )}
      </S>

      <S start={115.0} end={122.0} bg="BG08" move="in" name="3 Porch">
        {(r) => (
          <>
            <Character who="maya" x={700} expr="neutral" />
            <Character who="you" x={1250} expr="sad" exprAt={[{ at: r(120), expr: "neutral" }]} flip />
            <Tag at={r(119.9)} x={700} y={330} text="“Show me the numbers.”" bg={PAPER} size={50} />
          </>
        )}
      </S>

      <S start={122.0} end={159.0} bg="BG08" move="still" dim={0.5} name="3 Budget">
        {(r) => (
          <>
            <BudgetList r={r} />
            <LockBox at={r(143.3)} x={1180} y={210} label="DO NOT" amount={2000} />
            <Character who="maya" x={1700} y={1080} scale={0.8} expr="neutral" exprAt={[{ at: r(152.5), expr: "happy" }]} enterAt={r(149)} nods={[r(152.8)]} />
            <Tag at={r(152.5)} x={1420} y={760} text="Books on Sundays: FREE (1 year)" bg={PAPER} size={40} exitAt={r(156)} />
            <Tag at={r(156.3)} x={1420} y={760} text="“After that, you pay me.”" bg={colors.mustard} size={44} />
          </>
        )}
      </S>

      <S start={159.0} end={164.2} bg="BG08" move="in" dim={0.7} name="3 Foreshadow">
        {(r) => <LockBox at={r(159.1)} x={750} y={260} label="DO NOT" amount={2000} scale={1.25} />}
      </S>

      {/* ================= 4. MENTOR + ECONOMICS ================= */}
      <S start={164.2} end={171.0} bg="BG10" move="in" name="4 Broken">
        {(r) => (
          <>
            <Character who="you" x={1300} expr="worried" exprAt={[{ at: r(170), expr: "angry" }]} />
            <Tag at={r(164.5)} x={600} y={260} text="6 of 8 washers work" bg={PAPER} size={52} />
            <Tag at={r(170.0)} x={600} y={400} text="WRONG PART ✗" bg={RED} color={PAPER} size={56} rotate={4} />
          </>
        )}
      </S>

      <S start={171.0} end={188.0} bg="BG10" move="in" name="4 Mr. Okafor">
        {(r) => (
          <>
            <Character who="okafor" x={520} expr="neutral" enter="left" enterAt={r(171.2)} exprAt={[{ at: r(186.5), expr: "smug" }]} />
            <Character who="you" x={1380} expr="worried" exprAt={[{ at: r(185), expr: "shocked" }]} flip />
            <Tag at={r(175.4)} x={520} y={180} text="Fixed machines here for 29 years" bg={PAPER} size={40} exitAt={r(181.5)} />
            <Tag at={r(182.0)} x={760} y={180} text="“How many times does each machine run a day?”" bg={PAPER} size={42} exitAt={r(186.3)} />
            <Tag at={r(186.5)} x={760} y={180} text="“Then you don't know if you have a business.”" bg={colors.mustard} size={42} />
          </>
        )}
      </S>

      <S start={188.0} end={216.0} bg="BG11" move="still" name="4 Turns">
        {(r) => (
          <>
            <Tag at={r(191.3)} x={960} y={110} text="1 · TURNS" size={70} />
            <FromTo from={r(193.8)} to={r(207.8)}>
              <Washer at={r(194)} x={430} y={220} spins={3} label="3 / day" earn="$10.50" />
              <Washer at={r(197)} x={1130} y={220} spins={6} label="6 / day" earn="$21.00" />
            </FromTo>
            <Tag at={r(200.4)} x={960} y={950} text="Same machine. Same rent. Double the money." bg={PAPER} size={46} exitAt={r(207.8)} />
            <Tag at={r(204.3)} x={960} y={300} text="“Turns are everything.”" bg={colors.mustard} size={60} exitAt={r(207.8)} />
            <Card at={r(208.3)} x={460} y={330} w={1000}>
              <div style={{ fontWeight: 700, fontSize: 60, color: GREEN }}>Good spot: 4–6 turns / day</div>
              <div style={{ fontWeight: 700, fontSize: 60, color: RED, marginTop: 20 }}>Dead spot: 1–2 turns / day</div>
              <div style={{ fontFamily: fonts.hand, fontSize: 54, marginTop: 24 }}>Count yours every day.</div>
            </Card>
          </>
        )}
      </S>

      <S start={216.0} end={234.0} bg="BG11" move="still" name="4 Cost per load">
        {(r) => (
          <>
            <Tag at={r(216.3)} x={960} y={110} text="2 · COST PER LOAD" size={70} />
            <CostStack
              at={r(216.3)}
              x={560}
              y={250}
              unit={90}
              parts={[
                { label: "Water", value: 0.6, color: "#7fb3d5", at: r(218.3) },
                { label: "Power", value: 0.25, color: "#f2d16b", at: r(220.4) },
                { label: "Gas", value: 0.4, color: "#e59866", at: r(222.0) },
              ]}
              price={5.5}
              priceAt={r(225.4)}
            />
            <Tag at={r(226.5)} x={1450} y={420} text="You keep ~$4.25 / load" bg={GREEN} color={PAPER} size={54} />
            <Tag at={r(229.4)} x={1450} y={580} text="“Watch the water bill.”" bg={PAPER} size={48} rotate={2} />
          </>
        )}
      </S>

      <S start={234.0} end={260.5} bg="BG11" move="still" name="4 Break-even">
        {(r) => (
          <>
            <Tag at={r(234.1)} x={960} y={110} text="3 · BREAK-EVEN" size={70} />
            <Tag at={r(236.0)} x={960} y={250} text="Fixed costs ≈ $2,000 / month" bg={PAPER} size={54} />
            <MeterBar at={r(241.0)} x={360} y={420} w={1200} value={16} max={30} target={16} targetLabel="16 loads/day" label="Loads per day you need" />
            <Tag at={r(245.4)} x={1250} y={700} text="Above = yours" bg={GREEN} color={PAPER} size={52} />
            <Tag at={r(247.4)} x={650} y={700} text="Below = your pocket" bg={RED} color={PAPER} size={52} />
            <Character who="you" x={1700} y={1080} scale={0.75} expr="worried" enterAt={r(249.8)} />
            <Banner at={r(254.2)} text="Illustrative numbers. Real costs vary by city and building." dur={sec(6)} />
          </>
        )}
      </S>

      <S start={260.5} end={292.0} bg="BG11" move="still" dim={0.35} name="4 Warning signs + rules">
        {(r) => (
          <>
            <HandList
              at={r(260.6)}
              x={120}
              y={150}
              w={820}
              title="Warning signs"
              lines={[
                { at: r(263.7), text: "1. Turns below 2 for a month" },
                { at: r(266.4), text: "2. Machines down > 2 days" },
                { at: r(269.4), text: "3. Utility bill jumps, no reason" },
                { at: r(273.1), text: "4. Using DO NOT for normal bills" },
              ]}
            />
            <HandList
              at={r(277.0)}
              x={1000}
              y={220}
              w={800}
              paper="notebook"
              rotate={2}
              fontSize={46}
              title="My rules"
              lines={[
                { at: r(279.8), text: "1. Every Sunday: count turns + costs" },
                { at: r(285.1), text: "2. DO NOT grows to 3 months of costs" },
                { at: r(290.1), text: "   It never pays a normal bill." },
              ]}
            />
          </>
        )}
      </S>

      {/* ================= 5. MOTTO ================= */}
      <S start={292.0} end={299.6} bg="BG10" move="in" dim={0.55} name="5 Motto">
        {(r) => (
          <>
            <Character who="okafor" x={260} y={1080} scale={0.8} expr="neutral" />
            <Kinetic
              y={250}
              lines={[
                { at: r(295.2), text: "Know your turns." },
                { at: r(296.9), text: "Guard your cash." },
                { at: r(298.0), text: "Build the routine.", color: colors.mustard },
              ]}
            />
          </>
        )}
      </S>

      <S start={299.6} end={304.2} bg="BG10" move="in" name="5 Invoice">
        {(r) => (
          <>
            <Character who="okafor" x={600} expr="smug" arm="point" />
            <Character who="you" x={1350} expr="shocked" flip />
            <Tag at={r(299.8)} x={960} y={240} text="INVOICE: $80" bg={PAPER} size={64} />
            <Tag at={r(302.0)} x={960} y={370} text="Not a cent less." bg={colors.mustard} size={50} rotate={3} />
          </>
        )}
      </S>

      {/* ================= 6. EFFORT ================= */}
      <S start={304.2} end={314.5} bg="BG12" move="in" name="6 Opening days">
        {(r) => (
          <>
            <Character who="you" x={1400} expr="tired" exprAt={[{ at: r(307.9), expr: "happy" }, { at: r(311.5), expr: "tired" }]} />
            <Tag at={r(307.9)} x={600} y={300} text="Day 1: 11 loads" bg={PAPER} size={56} />
            <Tag at={r(309.4)} x={600} y={430} text="Day 9: 14 loads" bg={PAPER} size={56} rotate={2} />
            <Tag at={r(311.6)} x={600} y={560} text="Sleeping in the back office" bg={colors.mustard} size={44} />
          </>
        )}
      </S>

      <S start={314.5} end={329.0} bg="BG12" move="still" name="6 Under break-even">
        {(r) => (
          <>
            <MeterBar at={r(315.8)} x={300} y={300} w={1100} value={12} max={30} target={16} targetLabel="break-even: 16" label="Average loads / day" />
            <Tag at={r(319.2)} x={850} y={560} text="Paid from your paycheck" bg={RED} color={PAPER} size={50} />
            <Tag at={r(324.3)} x={850} y={690} text="Nothing's broken. Turns are just low." bg={PAPER} size={44} />
            <Character who="you" x={1650} expr="worried" exprAt={[{ at: r(326.8), expr: "neutral" }]} />
          </>
        )}
      </S>

      <S start={329.0} end={339.3} bg="BG13" move="left" name="6 Flyers">
        {(r) => (
          <>
            <Character who="you" x={760} expr="happy" />
            <Tag at={r(329.4)} x={1300} y={200} text="FLYERS" size={56} />
            <Tag at={r(330.8)} x={1500} y={320} text="A BENCH" bg={PAPER} size={56} rotate={3} />
            <Tag at={r(332.2)} x={1300} y={440} text="FREE WI-FI" size={56} />
            <Tag at={r(333.6)} x={1520} y={560} text="PHONE CHARGING" bg={PAPER} size={50} rotate={2} />
            <Tag at={r(335.4)} x={1350} y={690} text="OPEN TILL MIDNIGHT" bg={GREEN} color={PAPER} size={56} />
          </>
        )}
      </S>

      <S start={339.3} end={351.0} bg="BG14" move="in" name="6 Mrs. Lin">
        {(r) => (
          <>
            <Character who="you" x={500} expr="neutral" exprAt={[{ at: r(345.5), expr: "happy" }]} />
            <Character who="lin" x={1250} expr="tired" enter="right" enterAt={r(340.0)} exprAt={[{ at: r(345.3), expr: "happy" }]} />
            <Tag at={r(341.0)} x={1250} y={180} text="11:40 PM" size={56} />
            <Tag at={r(343.6)} x={1250} y={300} text="3 loads" bg={PAPER} size={50} />
            <Tag at={r(345.3)} x={900} y={180} text="Every Tuesday" bg={PAPER} size={46} rotate={3} />
            <Character who="lin" x={1520} scale={0.85} expr="happy" enterAt={r(348.6)} seed={7} />
            <Character who="lin" x={1750} scale={0.82} expr="neutral" enterAt={r(349.2)} seed={9} />
          </>
        )}
      </S>

      <S start={351.0} end={363.0} bg="BG14" move="still" dim={0.25} name="6 Day 90">
        {(r) => (
          <>
            <Character who="you" x={420} expr="tired" />
            <Tag at={r(351.3)} x={900} y={250} text="19 loads / day" bg={PAPER} size={56} />
            <Tag at={r(355.5)} x={900} y={380} text="Profit: ~$400" bg={GREEN} color={PAPER} size={56} />
            <HoursGauge at={r(357.6)} x={1300} y={200} hours={78} />
            <Tag at={r(360.6)} x={1100} y={760} text="≈ $1.20 an hour" bg={RED} color={PAPER} size={80} rotate={-4} />
          </>
        )}
      </S>

      <S start={363.0} end={379.0} bg="BG12" move="in" name="6 Year 1 + dryer">
        {(r) => (
          <>
            <Character who="youOwner" x={420} expr="happy" exprAt={[{ at: r(369.5), expr: "shocked" }, { at: r(374.8), expr: "neutral" }]} />
            <Tag at={r(364.3)} x={900} y={220} text="30 loads / day" bg={PAPER} size={52} exitAt={r(369.3)} />
            <Tag at={r(366.0)} x={900} y={340} text="Profit ≈ $1,700 / month" bg={GREEN} color={PAPER} size={52} exitAt={r(369.3)} />
            <Tag at={r(368.0)} x={900} y={460} text="Quit the warehouse ✓" bg={colors.mustard} size={52} exitAt={r(369.3)} />
            <Tag at={r(369.6)} x={900} y={260} text="Dryer #2 dead: $480" bg={RED} color={PAPER} size={60} />
            <Tag at={r(374.8)} x={900} y={400} text="Paid from PROFIT" bg={PAPER} size={52} />
            <LockBox at={r(375.6)} x={1300} y={330} label="DO NOT" amount={4000} amountFrom={2000} countAt={r(376.5)} scale={0.85} />
          </>
        )}
      </S>

      <S start={379.0} end={391.0} name="6 Honesty">
        {(r) => (
          <TextCard
            lines={[
              { at: r(380.8), text: "This works for some people." },
              { at: r(382.9), text: "Not everyone." },
              { at: r(384.4), text: "Plenty of laundromats sit half-empty for years." },
              { at: r(387.4), text: "Location and hours matter more than hard work." },
            ]}
          />
        )}
      </S>

      <S start={391.0} end={400.0} bg="BG15" move="in" name="6 Idle hours">
        {(r) => (
          <>
            <IdleChart at={r(394.5)} />
            <Tag at={r(398.0)} x={960} y={880} text="Paid for. Doing nothing." bg={RED} color={PAPER} size={56} />
          </>
        )}
      </S>

      <S start={400.0} end={427.2} bg="BG15" move="still" dim={0.55} name="6 Two paths">
        {(r) => (
          <TwoPaths
            at={r(402.4)}
            bAt={r(409.9)}
            a={{ title: "2nd laundromat", lines: ["~$40,000", "mostly a loan", "more revenue, more risk"] }}
            b={{ title: "Wash-and-fold", lines: ["~$1,500", "uses idle machines", "a scale, shelves, 1 part-timer"] }}
            pick="B"
            pickAt={r(426.2)}
          />
        )}
      </S>

      <S start={427.2} end={434.0} bg="BG16" move="in" name="6 Wash and fold">
        {(r) => (
          <>
            <Character who="rosa" x={560} expr="happy" />
            <Character who="youOwner" x={1450} expr="happy" />
            <Tag at={r(427.6)} x={1000} y={220} text="Wash & fold: +$1,800 / month" bg={GREEN} color={PAPER} size={54} />
            <Tag at={r(430.5)} x={1000} y={350} text="Turns: 4 → almost 6" bg={PAPER} size={54} rotate={2} />
          </>
        )}
      </S>

      {/* ================= 7. CRISIS ================= */}
      <S start={434.0} end={441.5} bg="BG15" move="in" name="7 Letter">
        {(r) => (
          <>
            <Letter at={r(435.9)} x={300} y={150} title="Water & sewer rates go up next month" stamp="+35%" stampAt={r(437.8)} />
            <Character who="youOwner" x={1450} expr="neutral" exprAt={[{ at: r(438), expr: "shocked" }]} />
          </>
        )}
      </S>

      <S start={441.5} end={450.0} bg="BG17" move="shake" name="7 Heater + Rosa">
        {(r) => (
          <>
            <Tag at={r(443.4)} x={700} y={220} text="Water heater: $3,800" bg={RED} color={PAPER} size={60} />
            <Character who="youOwner" x={1500} expr="shocked" exprAt={[{ at: r(446), expr: "worried" }]} />
            <Character who="rosa" x={900} expr="sad" arm="up" enter="left" enterAt={r(445.4)} />
            <Tag at={r(446.4)} x={900} y={420} text="Rosa is moving away" bg={PAPER} size={46} />
          </>
        )}
      </S>

      <S start={450.0} end={459.0} bg="BG18" move="in" dim={0.35} name="7 Minus">
        {(r) => (
          <>
            <CashLine at={r(450.2)} x={260} y={300} w={1000} h={480} points={[1300, 1600, 1500, 1800, 1700, -2100]} min={-3000} max={3000} drawDur={sec(6)} />
            <Tag at={r(450.4)} x={1550} y={300} text="IN: $4,000" bg={PAPER} size={56} />
            <Tag at={r(453.2)} x={1550} y={430} text="OUT: $6,100" bg={PAPER} size={56} rotate={2} />
            <Tag at={r(456.3)} x={1500} y={640} text="–$2,100" bg={RED} color={PAPER} size={110} rotate={-5} />
          </>
        )}
      </S>

      <S start={459.0} end={471.0} bg="BG15" move="in" name="7 Notebook saves">
        {(r) => (
          <>
            <HandList
              at={r(459.2)}
              x={140}
              y={180}
              w={760}
              paper="notebook"
              title="Sunday check"
              lines={[
                { at: r(460.0), text: "Water letter: caught day 1 ✓" },
                { at: r(462.4), text: "Price: $3.50 → $3.75" },
                { at: r(466.0), text: "Sign on the wall explains why" },
              ]}
            />
            <Tag at={r(467.5)} x={1350} y={300} text="2 complaints" bg={PAPER} size={54} />
            <Tag at={r(469.4)} x={1350} y={430} text="Nobody leaves." bg={GREEN} color={PAPER} size={60} rotate={2} />
            <Character who="youOwner" x={1650} y={1080} scale={0.8} expr="neutral" exprAt={[{ at: r(469.5), expr: "happy" }]} />
          </>
        )}
      </S>

      <S start={471.0} end={483.0} bg="BG15" move="still" dim={0.6} name="7 DO NOT opens">
        {(r) => (
          <>
            <LockBox at={r(471.1)} x={710} y={180} label="DO NOT" amount={7200} amountFrom={4000} countAt={r(472.0)} openAt={r(477.4)} scale={1.15} note="3 months of fixed costs" />
            <Tag at={r(479.4)} x={960} y={850} text="Heater paid in CASH. No loan. No card." bg={GREEN} color={PAPER} size={50} />
          </>
        )}
      </S>

      <S start={483.0} end={494.0} name="7 Other timeline">
        {(r) => <OtherTimeline r={r} />}
      </S>

      <S start={494.0} end={501.0} bg="BG14" move="in" name="7 Refill">
        {(r) => (
          <>
            <Character who="youOwner" x={500} expr="happy" />
            <Tag at={r(494.3)} x={1100} y={260} text="Not in this one." bg={PAPER} size={60} />
            <Tag at={r(496.4)} x={1150} y={400} text="Refill: $200 / week × 7 months" bg={GREEN} color={PAPER} size={50} rotate={2} />
          </>
        )}
      </S>

      {/* ================= 8. RESULTS ================= */}
      <S start={501.0} end={519.0} bg="BG12" move="in" name="8 Systems">
        {(r) => (
          <>
            <HandList
              at={r(503.5)}
              x={120}
              y={170}
              w={820}
              paper="notebook"
              title="Systems"
              lines={[
                { at: r(504.4), text: "✓ 12-page procedures binder" },
                { at: r(510.8), text: "✓ 1 parts supplier" },
                { at: r(512.3), text: "✓ 1 weekly cost sheet" },
                { at: r(514.4), text: "✓ 1 manager: Daniel" },
              ]}
            />
            <Character who="daniel" x={1300} expr="happy" enter="right" enterAt={r(515.0)} />
            <Character who="youOwner" x={1650} expr="happy" nods={[r(516.5)]} />
          </>
        )}
      </S>

      <S start={519.0} end={526.3} bg="BG20" move="in" name="8 Map 1-2">
        {(r) => (
          <>
            <MapPin at={r(519.2)} x={620} y={520} label="#1" />
            <MapPin at={r(520.4)} x={1150} y={400} label="#2 · counted 2 weeks ✓" />
            <Tag at={r(525.0)} x={1150} y={720} text="It works." bg={GREEN} color={PAPER} size={56} />
          </>
        )}
      </S>

      <S start={526.3} end={538.0} bg="BG22" move="in" name="8 The failure">
        {(r) => (
          <>
            <Tag at={r(526.8)} x={960} y={200} text="#3 · cheap rent · no counting" bg={PAPER} size={54} />
            <Tag at={r(531.8)} x={960} y={330} text="Never above 2 turns / day" bg={RED} color={PAPER} size={52} />
            <Tag at={r(534.2)} x={960} y={460} text="Closed after 14 months" bg={PAPER} size={52} rotate={2} />
            <Tag at={r(536.0)} x={960} y={640} text="–$11,000" bg={RED} color={PAPER} size={110} rotate={-5} />
          </>
        )}
      </S>

      <S start={538.0} end={545.0} bg="BG11" move="still" dim={0.35} name="8 Fifth line">
        {(r) => (
          <HandList
            at={0}
            x={400}
            y={120}
            w={1100}
            title="Warning signs"
            fontSize={48}
            lines={[
              { at: 0, text: "1. Turns below 2 for a month" },
              { at: 0, text: "2. Machines down > 2 days" },
              { at: 0, text: "3. Utility bill jumps, no reason" },
              { at: 0, text: "4. Using DO NOT for normal bills" },
              { at: r(539.4), text: "5. Cheap rent is not a reason. Count first.", color: RED },
            ]}
          />
        )}
      </S>

      <S start={545.0} end={555.0} bg="BG20" move="out" name="8 Map 3-4">
        {(r) => (
          <>
            <MapPin at={0} x={620} y={520} label="#1" />
            <MapPin at={0} x={1150} y={400} label="#2" />
            <MapPin at={r(545.6)} x={1450} y={680} label="#3 · counted 3 weeks ✓" color={GREEN} />
            <MapPin at={r(550.4)} x={820} y={800} label="#4 + hotel pickup" color={GREEN} />
          </>
        )}
      </S>

      {/* ================= 9. REVEAL + CALLBACK ================= */}
      <S start={555.0} end={563.0} bg="BG14" move="in" name="9 Year 8">
        {(r) => (
          <>
            <Character who="youLate" x={1300} expr="happy" />
            <Tag at={r(556.2)} x={650} y={260} text="Tuesday · 11:40 PM" bg={PAPER} size={56} />
          </>
        )}
      </S>

      <S start={563.0} end={589.0} bg="BG23" move="still" name="9 What nobody saw">
        {(r) => <RevealTable r={r} />}
      </S>

      <S start={589.0} end={591.5} bg="BG15" move="in" dim={0.4} name="9 Montage 1">
        {() => <Tag at={0} x={960} y={540} text="The Sunday nights" bg={PAPER} size={70} />}
      </S>
      <S start={591.5} end={593.2} bg="BG22" move="in" dim={0.4} name="9 Montage 2">
        {() => <Tag at={0} x={960} y={540} text="–$11,000" bg={RED} color={PAPER} size={100} />}
      </S>
      <S start={593.2} end={595.6} bg="BG18" move="in" dim={0.4} name="9 Montage 3">
        {() => <Tag at={0} x={960} y={540} text="–$2,100" bg={RED} color={PAPER} size={100} rotate={3} />}
      </S>
      <S start={595.6} end={598.0} bg="BG14" move="in" dim={0.4} name="9 Montage 4">
        {() => <Tag at={0} x={960} y={540} text="≈ $1.20 an hour" bg={PAPER} size={90} />}
      </S>

      <S start={598.0} end={613.0} bg="BG14" move="still" name="9 Derek returns">
        {(r) => (
          <>
            <Character who="youLate" x={460} expr="neutral" nods={[r(611.4)]} />
            <Character
              who="derek"
              x={2200}
              expr="neutral"
              enter="none"
              walkTo={1200}
              walkFrames={[r(599.2), r(602.5)]}
              nods={[r(610.6)]}
              exprAt={[{ at: r(604), expr: "sad" }, { at: r(610.4), expr: "neutral" }]}
            />
            <Tag at={r(599.6)} x={1200} y={170} text="His washer at home broke." bg={PAPER} size={44} exitAt={r(605)} />
            <Tag at={r(606.0)} x={1500} y={260} text="Machine #4" size={52} exitAt={r(609.5)} />
            <Tag at={r(607.3)} x={1500} y={380} text="waits…" bg={PAPER} size={46} exitAt={r(609.5)} />
            <Tag at={r(608.3)} x={1500} y={480} text="folds." bg={PAPER} size={46} exitAt={r(609.5)} />
          </>
        )}
      </S>

      <S start={613.0} end={631.5} bg="BG24" move="in" name="9 The frames">
        {(r) => (
          <>
            <CardboardSign at={r(615.4)} x={330} y={200} scale={0.85} />
            <HandList
              at={r(621.0)}
              x={1050}
              y={130}
              w={560}
              fontSize={34}
              title="1. … 5."
              lines={[
                { at: r(621.2), text: "Turns below 2" },
                { at: r(621.5), text: "Machines down" },
                { at: r(621.8), text: "Utility bill jumps" },
                { at: r(622.1), text: "DO NOT for bills" },
                { at: r(622.4), text: "Count first.", color: RED },
              ]}
            />
            <Kinetic
              y={720}
              size={78}
              lines={[
                { at: r(627.0), text: "Know your turns. Guard your cash." },
                { at: r(630.2), text: "Build the routine.", color: colors.mustard },
              ]}
            />
          </>
        )}
      </S>

      <S start={631.5} end={635.3} bg="BG14" move="in" dim={0.72} name="9 Lights off">
        {() => <Character who="youLate" x={600} scale={0.9} expr="happy" exitAt={sec(1.5)} />}
      </S>

      {/* ================= 10. OUTRO ================= */}
      <S start={635.3} end={648.0} name="10 Disclaimer">
        {(r) => (
          <TextCard
            lines={[
              { at: r(635.4), text: "Everything in this story is illustrative." },
              { at: r(638.3), text: "Real costs depend on your city, lease, and machines." },
              { at: r(644.4), text: "Do your own research. Talk to an accountant." },
            ]}
          />
        )}
      </S>

      <S start={648.0} end={657.0} bg="BG14" move="in" dim={0.6} name="10 Question">
        {(r) => (
          <>
            <Kinetic y={300} size={80} lines={[{ at: r(649.0), text: "If you had $10,000," }, { at: r(650.2), text: "what business would you start?", color: colors.mustard }]} />
            <Tag at={r(653.0)} x={960} y={760} text="Tell me in the comments ↓" bg={PAPER} size={56} />
          </>
        )}
      </S>

      <S start={657.0} end={EP01_SECONDS} bg="BG14" move="still" dim={0.6} name="10 Next episode">
        {(r) => (
          <>
            <SubscribeCTA at={r(657.1)} dur={sec(9)} text="New story every episode." />
            <Card at={r(659.4)} x={460} y={220} w={1000} rotate={-1}>
              <div style={{ fontWeight: 700, fontSize: 40, color: RED }}>NEXT EPISODE</div>
              <div style={{ fontWeight: 700, fontSize: 62, marginTop: 12 }}>
                POV: You Quit Your Job for an $8,000 Food Truck.
              </div>
              <div style={{ fontFamily: fonts.hand, fontSize: 56, marginTop: 10 }}>Your dad gives it six months.</div>
            </Card>
          </>
        )}
      </S>

      {/* Corner year/day badge across the whole episode */}
      <YearTrack
        hideFrom={635.3}
        marks={[
          { at: 0, text: "YEAR 0" },
          { at: 304.2, text: "YEAR 0", sub: "DAY 1" },
          { at: 309.4, text: "YEAR 0", sub: "DAY 9" },
          { at: 314.5, text: "YEAR 0", sub: "DAY 30" },
          { at: 339.3, text: "YEAR 0", sub: "DAY 47" },
          { at: 351.0, text: "YEAR 0", sub: "DAY 90" },
          { at: 363.0, text: "YEAR 1" },
          { at: 391.0, text: "YEAR 2" },
          { at: 434.0, text: "YEAR 3", sub: "MARCH" },
          { at: 501.0, text: "YEAR 4" },
          { at: 526.3, text: "YEAR 5" },
          { at: 545.0, text: "YEAR 6" },
          { at: 550.4, text: "YEAR 7" },
          { at: 555.0, text: "YEAR 8" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- episode-specific pieces ---------- */

/** Show children only between two frames (relative to the shot). */
const FromTo: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [from, from + 6, to - 6, to], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (frame < from || frame > to) return null;
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

const ComparisonSheet: React.FC<{ r: Rel }> = ({ r }) => {
  const frame = useCurrentFrame();
  const cols = [
    { at: r(44.4), text: "Startup cost" },
    { at: r(46.2), text: "Profit / sale" },
    { at: r(47.9), text: "Risk" },
  ];
  const rows = [
    { at: r(49.4), name: "Used food truck", cells: ["$30,000", "—", "Too much"], bad: r(51.4) },
    { at: r(53.0), name: "3 vending machines", cells: ["$9,000", "$1.50", "Lots of snacks"] },
    { at: r(59.4), name: "Mobile car wash", cells: ["$4,000", "—", "All your hours"] },
    { at: r(65.4), name: "Laundromat", cells: ["$8,000*", "$4.25", "No inventory"], win: r(82.3) },
  ];
  const cell = (t: string, w: number, bold = false) => (
    <div style={{ width: w, fontWeight: bold ? 700 : 500, fontSize: 40, padding: "10px 6px" }}>{t}</div>
  );
  return (
    <Card at={r(41.3)} x={70} y={150} w={1380} rotate={-1}>
      <div style={{ fontWeight: 700, fontSize: 54, marginBottom: 10 }}>4 ideas</div>
      <div style={{ display: "flex", borderBottom: `4px solid ${colors.ink}` }}>
        {cell("", 420)}
        {cols.map((c) => (
          <div key={c.text} style={{ opacity: frame >= c.at ? 1 : 0 }}>
            {cell(c.text, 300, true)}
          </div>
        ))}
      </div>
      {rows.map((row) => {
        const won = row.win !== undefined && frame >= row.win;
        const lost = row.bad !== undefined && frame >= row.bad;
        return (
          <div
            key={row.name}
            style={{
              display: "flex",
              opacity: frame >= row.at ? 1 : 0,
              background: won ? "#ffe08a" : "transparent",
              borderRadius: 10,
              position: "relative",
              color: lost ? "#9a8f80" : colors.ink,
            }}
          >
            {cell(row.name, 420, true)}
            {row.cells.map((c, i) => (
              <React.Fragment key={i}>{cell(c, 300)}</React.Fragment>
            ))}
            {won ? (
              <div style={{ position: "absolute", right: -20, top: -10, fontSize: 70, color: GREEN, fontWeight: 700 }}>✓</div>
            ) : null}
          </div>
        );
      })}
      <div style={{ fontFamily: fonts.hand, fontSize: 34, marginTop: 10, opacity: frame >= rows[3].at ? 1 : 0 }}>
        * machines included with the lease
      </div>
    </Card>
  );
};

const BudgetList: React.FC<{ r: Rel }> = ({ r }) => {
  const frame = useCurrentFrame();
  const items = [
    { at: r(122.6), label: "Lease deposit + 1st month", value: 3600 },
    { at: r(127.9), label: "Parts & repairs", value: 2200 },
    { at: r(131.4), label: "License & insurance", value: 900 },
    { at: r(133.4), label: "Card system & signs", value: 700 },
    { at: r(138.3), label: "Paint, cleaning, bulbs", value: 600 },
  ];
  const shown = items.filter((i) => frame >= i.at);
  const total = shown.reduce((s, i) => s + i.value, 0);
  return (
    <Card at={r(122.2)} x={110} y={110} w={980} rotate={-1}>
      <div style={{ fontWeight: 700, fontSize: 56, marginBottom: 12 }}>Budget: $10,000</div>
      {items.map((i) => (
        <div
          key={i.label}
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 44,
            padding: "6px 0",
            opacity: frame >= i.at ? 1 : 0,
            translate: `${interpolate(frame, [i.at, i.at + 8], [-40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px 0`,
          }}
        >
          <span>{i.label}</span>
          <span style={{ fontWeight: 700 }}>${i.value.toLocaleString("en-US")}</span>
        </div>
      ))}
      <div style={{ borderTop: `4px solid ${colors.ink}`, marginTop: 10, paddingTop: 10, display: "flex", justifyContent: "space-between", fontSize: 52, fontWeight: 700 }}>
        <span>Spent</span>
        <span>${total.toLocaleString("en-US")}</span>
      </div>
      <div style={{ fontSize: 46, fontWeight: 700, color: GREEN, marginTop: 6, opacity: frame >= r(143.3) ? 1 : 0 }}>
        Locked away: $2,000 →
      </div>
    </Card>
  );
};

const IdleChart: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const hours = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];
  const use = [3, 5, 6, 4, 1.2, 0.8, 0.9, 0.7, 1.0, 1.5, 4, 6, 7, 7.5, 7, 6, 5, 3];
  return (
    <Card at={at} x={260} y={150} w={1400}>
      <div style={{ fontWeight: 700, fontSize: 48, marginBottom: 20 }}>Machines in use, by hour</div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 14, height: 380, position: "relative" }}>
        {use.map((u, i) => {
          const grow = interpolate(frame, [at + i * 2, at + i * 2 + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const idle = hours[i] >= 10 && hours[i] < 15;
          return (
            <div key={i} style={{ flex: 1, textAlign: "center" }}>
              <div style={{ height: (u / 8) * 330 * grow, background: idle ? RED : colors.blue, border: `4px solid ${colors.ink}`, borderRadius: 8 }} />
              <div style={{ fontSize: 26, marginTop: 6 }}>{hours[i] > 12 ? hours[i] - 12 : hours[i]}</div>
            </div>
          );
        })}
      </div>
      <div style={{ fontFamily: fonts.hand, fontSize: 46, color: RED, marginTop: 10 }}>10 AM – 3 PM: idle</div>
    </Card>
  );
};

const OtherTimeline: React.FC<{ r: Rel }> = ({ r }) => {
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: "inset(0 50% 0 0)" }}>
        <ShotBg bg="BG19" desaturate />
        <Tag at={r(483.3)} x={480} y={140} text="THE OTHER TIMELINE" bg="#666" color={PAPER} size={46} />
        <Tag at={r(486.0)} x={480} y={330} text="Heater on a credit card: 24%" bg={PAPER} size={40} />
        <Tag at={r(488.6)} x={480} y={450} text="Water bill eats the profit" bg={PAPER} size={40} rotate={2} />
        <CardboardSign at={r(491.0)} x={270} y={600} text="FOR LEASE" rotate={3} scale={0.85} />
      </AbsoluteFill>
      <AbsoluteFill style={{ clipPath: "inset(0 0 0 50%)" }}>
        <ShotBg bg="BG14" />
        <Tag at={r(483.6)} x={1440} y={140} text="THIS ONE" bg={GREEN} color={PAPER} size={46} />
        <Character who="youOwner" x={1440} expr="happy" />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 957, top: 0, bottom: 0, width: 6, background: colors.ink }} />
    </AbsoluteFill>
  );
};

const ShotBg: React.FC<{ bg: string; desaturate?: boolean }> = ({ bg, desaturate }) => (
  <Background src={`${EP}/backgrounds/${bg}.jpg`} move="in" desaturate={desaturate} />
);

const RevealTable: React.FC<{ r: Rel }> = ({ r }) => {
  const rows = [
    { at: r(563.3), label: "OWNER HOURS", value: "80 → 22/WK" },
    { at: r(566.4), label: "OWNER INCOME", value: "$92,000/YR" },
    { at: r(568.5), label: "HOURLY WAGE", value: "$1.20 → $80" },
    { at: r(574.2), label: "REVENUE", value: "$590,000/YR" },
    { at: r(578.2), label: "DEBT LEFT", value: "$130,000" },
    { at: r(582.2), label: "YOUR MONEY IN", value: "$10,000" },
  ];
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <FlapBoard label="What nobody saw">
        {rows.map((row) => (
          <div key={row.label} style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ width: 360, fontFamily: fonts.ui, fontWeight: 700, fontSize: 38, color: colors.flapText, textAlign: "right" }}>
              {row.label}
            </div>
            <SplitFlapRow text={row.value} cells={12} at={row.at} cellW={66} cellH={92} />
          </div>
        ))}
      </FlapBoard>
      <Banner at={r(563.6)} text="Illustrative, not typical." dur={sec(25)} y={985} />
    </AbsoluteFill>
  );
};
