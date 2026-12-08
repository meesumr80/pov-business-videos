import React from "react";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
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
import { CardboardSign, Letter, Phone, Washer } from "../components/Props";
import { FlapBoard, SplitFlapRow } from "../components/SplitFlap";
import { Rel, Shot, YearTrack } from "../lib/Shot";
import { colors, fonts, sec } from "../lib/theme";
import { Cam, Stage3D } from "../three/Stage";
import { Toon } from "../three/Toon";
import { BackOffice, Basement, Bedroom, BreakRoom, CityMap, DiningRoom, Laundromat, Pin3D, Porch, StreetFront, Warehouse } from "../three/sets";

const EP = "01_Laundromat";
/** Length of audio/voiceover.wav in seconds. */
export const EP01_SECONDS = 666.25;

const S = Shot;

const GREEN = colors.green;
const RED = colors.red;
const PAPER = colors.paper;

/* ---------- camera framings ---------- */
const WIDE: Cam = { p: [0, 2.4, 12.5], l: [0, 1.6, -1.5], fov: 30, to: { p: [0.3, 2.3, 10.5], l: [0.2, 1.6, -1.5] } };
const OFFICE: Cam = { p: [0.6, 2.5, 7.8], l: [0.4, 1.4, -2.2], fov: 32, to: { p: [0.8, 2.4, 6.8], l: [0.5, 1.4, -2.2] } };
const OFFICE_DIM: Cam = { p: [0, 2.6, 6.5], l: [0, 1.3, -2.5], fov: 34, to: { p: [0.4, 2.4, 5.6], l: [0.2, 1.3, -2.5] } };
const WASHERS: Cam = { p: [-1.5, 1.9, 3.6], l: [-1.5, 1.0, -3.8], fov: 34, to: { p: [1.2, 1.9, 3.4], l: [1.2, 1.0, -3.8] } };
const MAP: Cam = { p: [0, 14, 13], l: [0, 0, 0.5], fov: 34, to: { p: [0, 12.5, 11], l: [0, 0, 0.5] } };
const SAFE: Cam = { p: [2.0, 2.0, 2.6], l: [3.4, 0.9, -3.2], fov: 34, to: { p: [2.7, 1.6, 0.6], l: [3.4, 0.85, -3.2] } };

export const Ep01Laundromat: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio src={staticFile(`${EP}/audio/voiceover.wav`)} />

      {/* ================= 1. HOOK ================= */}
      <S
        start={0}
        end={30.5}
        name="1 Hook"
        set={<Bedroom />}
        env="night"
        cam={{ p: [0.4, 2.7, 12.5], l: [0.6, 1.8, -1.5], fov: 30, to: { p: [1.2, 2.4, 9.5], l: [1.2, 1.7, -1.5] } }}
        cast={(r) => (
          <Toon who="you" x={3.4} z={0.6} face={-0.25} expr="tired" exprAt={[{ at: r(14.3), expr: "worried" }, { at: r(28.8), expr: "happy" }]} nods={[r(26)]} />
        )}
      >
        {(r) => (
          <>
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
      <S
        start={30.5}
        end={37.8}
        name="2 Warehouse"
        set={<Warehouse />}
        env="cold"
        cam={{ p: [-3, 3.0, 13], l: [-1, 2.0, -2], fov: 30, to: { p: [1.5, 2.8, 12], l: [1.5, 1.9, -2] } }}
        cast={(r) => <Toon who="you" x={-4} z={1.0} expr="tired" walk={{ to: 1.6, from: r(31), until: r(37.5) }} />}
      >
        {(r) => (
          <>
            <Tag at={r(33.3)} x={1400} y={250} text="10 PM → 6 AM" size={60} />
            <Tag at={r(35.7)} x={1400} y={380} text="Sleep until 2 PM" bg={PAPER} size={48} rotate={2} />
          </>
        )}
      </S>

      <S
        start={37.8}
        end={84.5}
        name="2 The sheet"
        set={<BreakRoom />}
        env="cold"
        cam={{ p: [1.2, 2.6, 12.5], l: [1.2, 1.6, -1.5], fov: 30, to: { p: [1.6, 2.4, 10.8], l: [1.6, 1.6, -1.5] } }}
        cast={(r) => (
          <Toon
            who="you"
            x={5.6}
            z={1.0}
            face={-0.3}
            expr="neutral"
            exprAt={[{ at: r(50.8), expr: "worried" }, { at: r(65), expr: "neutral" }, { at: r(82.5), expr: "happy" }]}
            armAt={[{ at: r(70), arm: "think" }, { at: r(79), arm: "down" }]}
          />
        )}
      >
        {(r) => (
          <>
            <ComparisonSheet r={r} />
            <Tag at={r(77.3)} x={1500} y={300} text="Costs $1.25 to run" bg={PAPER} size={46} />
            <Tag at={r(80.0)} x={1500} y={410} text="Sells for $5.50" bg={GREEN} color={PAPER} size={52} rotate={2} />
          </>
        )}
      </S>

      <S
        start={84.5}
        end={87.0}
        name="2 Exterior"
        set={<StreetFront state="closed" />}
        env="day"
        cam={{ p: [0, 2.6, 16.5], l: [0, 2.6, -2], fov: 32, to: { p: [0, 2.4, 13.5], l: [0, 2.5, -2] } }}
        cast={() => <Toon who="you" x={-7} y={0.12} z={1.4} walk={{ to: -2.4, from: 0, until: sec(2.4) }} />}
      />

      <S
        start={87.0}
        end={89.5}
        name="2 Inside"
        set={<Laundromat state="closed" sign4 />}
        env="dim"
        cam={{ p: [2, 2.6, 12], l: [0, 1.6, -2], fov: 30, to: { p: [1, 2.4, 10], l: [0, 1.6, -2] } }}
        cast={() => <Toon who="you" x={3.0} z={1.2} face={-0.4} expr="worried" />}
      />

      <S
        start={89.5}
        end={98.5}
        name="2 Washer #4"
        set={<Laundromat state="closed" sign4 sign4PeelAt={sec(95.3 - 89.5)} />}
        env="dim"
        cam={{ p: [-0.8, 1.7, 1.4], l: [-1.4, 1.0, -3.6], fov: 32, to: { p: [-1.0, 1.55, 0.6], l: [-1.5, 0.95, -3.6] } }}
        cast={(r) => <Toon who="you" x={0.5} z={-2.75} scale={0.82} face={-0.5} expr="neutral" exprAt={[{ at: r(96.5), expr: "smug" }]} enterAt={r(94)} />}
      >
        {(r) => <Tag at={r(90.0)} x={1180} y={140} text="#4" size={80} />}
      </S>

      <S
        start={98.5}
        end={103.8}
        name="2 Subscribe"
        set={<Laundromat state="closed" />}
        env="dim"
        cam={{ p: [0.5, 2.4, 11], l: [0.5, 1.6, -2], fov: 30, to: { p: [0.5, 3.0, 13.5], l: [0.5, 1.7, -2] } }}
        cast={(r) => <Toon who="you" x={3.2} z={1.2} expr="happy" arm="wave" jump={[r(99)]} />}
      >
        {(r) => <SubscribeCTA at={r(98.8)} dur={sec(5)} />}
      </S>

      {/* ================= 3. DOUBT + ANTAGONIST ================= */}
      <S
        start={103.8}
        end={115.0}
        name="3 Dinner"
        set={<DiningRoom />}
        env="warm"
        cam={{ p: [0, 2.7, 10.5], l: [0, 1.45, -0.5], fov: 32, to: { p: [0.3, 2.5, 9.2], l: [0.3, 1.45, -0.5] } }}
        cast={(r) => (
          <>
            <Toon who="relative1" x={-3.3} z={-0.5} y={-0.2} sit face={0.25} expr="neutral" exprAt={[{ at: r(111), expr: "laugh" }, { at: r(113), expr: "happy" }]} seed={1} />
            <Toon who="relative2" x={-1.7} z={-0.5} y={-0.2} sit face={0.2} expr="neutral" exprAt={[{ at: r(111), expr: "laugh" }, { at: r(113), expr: "happy" }]} seed={2} />
            <Toon who="maya" x={-0.1} z={-0.5} y={-0.2} sit face={0.1} expr="neutral" exprAt={[{ at: r(111.2), expr: "happy" }]} seed={3} />
            <Toon who="derek" x={1.6} z={-0.5} y={-0.2} sit face={0.3} expr="smug" exprAt={[{ at: r(108.6), expr: "laugh" }, { at: r(112.8), expr: "smug" }]} arm="point" armAt={[{ at: r(112), arm: "down" }]} seed={4} />
            <Toon who="you" x={3.3} z={-0.5} y={-0.2} sit face={-0.3} expr="neutral" exprAt={[{ at: r(111.6), expr: "laugh" }, { at: r(113.4), expr: "sad" }]} seed={5} />
          </>
        )}
      >
        {(r) => <Tag at={r(108.6)} x={1120} y={150} text="“So you're washing other people's socks now?”" bg={PAPER} size={44} exitAt={r(113)} />}
      </S>

      <S
        start={115.0}
        end={122.0}
        name="3 Porch"
        set={<Porch />}
        env="night"
        cam={{ p: [0.2, 2.8, 12.5], l: [0.2, 2.0, -1], fov: 30, to: { p: [0.2, 2.6, 10.5], l: [0.2, 1.9, -1] } }}
        cast={(r) => (
          <>
            <Toon who="maya" x={-2.2} z={0.6} y={0.42} face={0.45} expr="neutral" nods={[r(119.5)]} />
            <Toon who="you" x={2.1} z={0.6} y={0.42} face={-0.45} expr="sad" exprAt={[{ at: r(120), expr: "neutral" }]} />
          </>
        )}
      >
        {(r) => <Tag at={r(119.9)} x={560} y={250} text="“Show me the numbers.”" bg={PAPER} size={50} />}
      </S>

      <S
        start={122.0}
        end={159.0}
        name="3 Budget"
        set={<Porch />}
        env="night"
        dim={0.45}
        cam={{ p: [0, 2.6, 10], l: [0, 1.9, -1], fov: 30, to: { p: [0.4, 2.5, 9], l: [0.4, 1.9, -1] } }}
        cast={(r) => (
          <Toon who="maya" x={3.7} z={1.3} y={0.42} face={-0.3} expr="neutral" exprAt={[{ at: r(152.5), expr: "happy" }]} enterAt={r(149)} nods={[r(152.8)]} />
        )}
      >
        {(r) => (
          <>
            <BudgetList r={r} />
            <LockBox at={r(143.3)} x={1180} y={210} label="DO NOT" amount={2000} />
            <Tag at={r(152.5)} x={1420} y={760} text="Books on Sundays: FREE (1 year)" bg={PAPER} size={40} exitAt={r(156)} />
            <Tag at={r(156.3)} x={1420} y={760} text="“After that, you pay me.”" bg={colors.mustard} size={44} />
          </>
        )}
      </S>

      <S start={159.0} end={164.2} name="3 Foreshadow" set={<BackOffice />} env="night" cam={SAFE} dim={0.35}>
        {(r) => <LockBox at={r(159.1)} x={750} y={260} label="DO NOT" amount={2000} scale={1.25} />}
      </S>

      {/* ================= 4. MENTOR + ECONOMICS ================= */}
      <S
        start={164.2}
        end={171.0}
        name="4 Broken"
        set={<Laundromat state="closed" tools broken={[4, 6]} />}
        env="dim"
        cam={{ p: [1, 2.5, 11.5], l: [0, 1.6, -2], fov: 30, to: { p: [1.5, 2.4, 9.5], l: [0.5, 1.5, -2] } }}
        cast={(r) => <Toon who="you" x={3.2} z={1.0} face={-0.3} expr="worried" exprAt={[{ at: r(170), expr: "angry" }]} arm="hips" />}
      >
        {(r) => (
          <>
            <Tag at={r(164.5)} x={600} y={200} text="6 of 8 washers work" bg={PAPER} size={52} />
            <Tag at={r(170.0)} x={600} y={340} text="WRONG PART ✗" bg={RED} color={PAPER} size={56} rotate={4} />
          </>
        )}
      </S>

      <S
        start={171.0}
        end={188.0}
        name="4 Mr. Okafor"
        set={<Laundromat state="closed" tools broken={[4, 6]} />}
        env="dim"
        cam={{ p: [0, 2.4, 11], l: [0, 1.6, -1.5], fov: 30, to: { p: [0, 2.3, 9.6], l: [0, 1.6, -1.5] } }}
        cast={(r) => (
          <>
            <Toon who="okafor" x={-8} z={0.8} face={0.4} walk={{ to: -2.5, from: r(171.2), until: r(173.8) }} expr="neutral" exprAt={[{ at: r(186.5), expr: "smug" }]} armAt={[{ at: r(182), arm: "point" }, { at: r(185), arm: "down" }]} />
            <Toon who="you" x={2.6} z={0.8} face={-0.4} expr="worried" exprAt={[{ at: r(185), expr: "shocked" }]} />
          </>
        )}
      >
        {(r) => (
          <>
            <Tag at={r(175.4)} x={560} y={170} text="Fixed machines here for 29 years" bg={PAPER} size={40} exitAt={r(181.5)} />
            <Tag at={r(182.0)} x={760} y={170} text="“How many times does each machine run a day?”" bg={PAPER} size={42} exitAt={r(186.3)} />
            <Tag at={r(186.5)} x={760} y={170} text="“Then you don't know if you have a business.”" bg={colors.mustard} size={42} />
          </>
        )}
      </S>

      <S start={188.0} end={216.0} name="4 Turns" set={<Laundromat state="open" spin={[1, 2, 3, 5, 6, 7]} />} env="day" cam={WASHERS} dim={0.3}>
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

      <S
        start={216.0}
        end={234.0}
        name="4 Cost per load"
        set={<Laundromat state="open" spin={[6, 7, 8]} />}
        env="day"
        dim={0.4}
        cam={{ p: [4.0, 2.2, 4.5], l: [5.5, 1.4, -4], fov: 34, to: { p: [2.5, 2.2, 4.5], l: [3.5, 1.2, -4] } }}
      >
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

      <S
        start={234.0}
        end={260.5}
        name="4 Break-even"
        set={<Laundromat state="open" spin={[2, 5]} />}
        env="day"
        dim={0.4}
        cam={{ p: [0, 6, 13], l: [0, 1.0, -2], fov: 32, to: { p: [0, 5, 11], l: [0, 1.0, -2] } }}
        cast={(r) => <Toon who="you" x={4.6} z={2.2} face={-0.3} expr="worried" enterAt={r(249.8)} />}
      >
        {(r) => (
          <>
            <Tag at={r(234.1)} x={960} y={110} text="3 · BREAK-EVEN" size={70} />
            <Tag at={r(236.0)} x={960} y={250} text="Fixed costs ≈ $2,000 / month" bg={PAPER} size={54} />
            <MeterBar at={r(241.0)} x={360} y={420} w={1200} value={16} max={30} target={16} targetLabel="16 loads/day" label="Loads per day you need" />
            <Tag at={r(245.4)} x={1250} y={700} text="Above = yours" bg={GREEN} color={PAPER} size={52} />
            <Tag at={r(247.4)} x={650} y={700} text="Below = your pocket" bg={RED} color={PAPER} size={52} />
            <Banner at={r(254.2)} text="Illustrative numbers. Real costs vary by city and building." dur={sec(6)} />
          </>
        )}
      </S>

      <S start={260.5} end={292.0} name="4 Warning signs + rules" set={<BackOffice />} env="night" cam={OFFICE_DIM} dim={0.35}>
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
      <S
        start={292.0}
        end={299.6}
        name="5 Motto"
        set={<Laundromat state="closed" tools />}
        env="dim"
        dim={0.5}
        cam={{ p: [-2, 2.3, 9], l: [-2, 1.7, -1], fov: 30, to: { p: [-2, 2.2, 7.5], l: [-2, 1.7, -1] } }}
        cast={() => <Toon who="okafor" x={-5.0} z={0.5} face={0.35} expr="neutral" arm="think" />}
      >
        {(r) => (
          <Kinetic
            y={250}
            lines={[
              { at: r(295.2), text: "Know your turns." },
              { at: r(296.9), text: "Guard your cash." },
              { at: r(298.0), text: "Build the routine.", color: colors.mustard },
            ]}
          />
        )}
      </S>

      <S
        start={299.6}
        end={304.2}
        name="5 Invoice"
        set={<Laundromat state="closed" tools />}
        env="dim"
        cam={{ p: [0, 2.4, 10], l: [0, 1.6, -0.5], fov: 30, to: { p: [0, 2.3, 9], l: [0, 1.6, -0.5] } }}
        cast={() => (
          <>
            <Toon who="okafor" x={-2.3} z={0.6} face={0.4} expr="smug" arm="point" />
            <Toon who="you" x={2.3} z={0.6} face={-0.4} expr="shocked" />
          </>
        )}
      >
        {(r) => (
          <>
            <Tag at={r(299.8)} x={960} y={200} text="INVOICE: $80" bg={PAPER} size={64} />
            <Tag at={r(302.0)} x={960} y={330} text="Not a cent less." bg={colors.mustard} size={50} rotate={3} />
          </>
        )}
      </S>

      {/* ================= 6. EFFORT ================= */}
      <S
        start={304.2}
        end={314.5}
        name="6 Opening days"
        set={<Laundromat state="open" spin={[2, 5, 7]} />}
        env="day"
        cam={{ p: [-1, 2.6, 12], l: [-1, 1.6, -2], fov: 30, to: { p: [0, 2.4, 10], l: [0, 1.6, -2] } }}
        cast={(r) => <Toon who="you" x={3.4} z={1.2} face={-0.25} expr="tired" exprAt={[{ at: r(307.9), expr: "happy" }, { at: r(311.5), expr: "tired" }]} />}
      >
        {(r) => (
          <>
            <Tag at={r(307.9)} x={600} y={260} text="Day 1: 11 loads" bg={PAPER} size={56} />
            <Tag at={r(309.4)} x={600} y={390} text="Day 9: 14 loads" bg={PAPER} size={56} rotate={2} />
            <Tag at={r(311.6)} x={600} y={520} text="Sleeping in the back office" bg={colors.mustard} size={44} />
          </>
        )}
      </S>

      <S
        start={314.5}
        end={329.0}
        name="6 Under break-even"
        set={<Laundromat state="open" spin={[3]} />}
        env="day"
        dim={0.2}
        cam={{ p: [0, 2.5, 11.5], l: [0, 1.6, -2], fov: 30 }}
        cast={(r) => <Toon who="you" x={4.7} z={1.3} face={-0.3} expr="worried" exprAt={[{ at: r(326.8), expr: "neutral" }]} />}
      >
        {(r) => (
          <>
            <MeterBar at={r(315.8)} x={300} y={300} w={1100} value={12} max={30} target={16} targetLabel="break-even: 16" label="Average loads / day" />
            <Tag at={r(319.2)} x={850} y={560} text="Paid from your paycheck" bg={RED} color={PAPER} size={50} />
            <Tag at={r(324.3)} x={850} y={690} text="Nothing's broken. Turns are just low." bg={PAPER} size={44} />
          </>
        )}
      </S>

      <S
        start={329.0}
        end={339.3}
        name="6 Flyers"
        set={<StreetFront state="open" flyers />}
        env="day"
        cam={{ p: [-3.5, 2.4, 13], l: [-3, 2.2, -1], fov: 30, to: { p: [-0.5, 2.4, 12.5], l: [-0.5, 2.2, -1] } }}
        cast={(r) => <Toon who="you" x={-4.2} y={0.12} z={1.8} face={0.2} expr="happy" arm="wave" armAt={[{ at: r(332), arm: "point" }]} />}
      >
        {(r) => (
          <>
            <Tag at={r(329.4)} x={1300} y={200} text="FLYERS" size={56} />
            <Tag at={r(330.8)} x={1500} y={320} text="A BENCH" bg={PAPER} size={56} rotate={3} />
            <Tag at={r(332.2)} x={1300} y={440} text="FREE WI-FI" size={56} />
            <Tag at={r(333.6)} x={1520} y={560} text="PHONE CHARGING" bg={PAPER} size={50} rotate={2} />
            <Tag at={r(335.4)} x={1350} y={690} text="OPEN TILL MIDNIGHT" bg={GREEN} color={PAPER} size={56} />
          </>
        )}
      </S>

      <S
        start={339.3}
        end={351.0}
        name="6 Mrs. Lin"
        set={<Laundromat state="night" spin={[1, 3]} />}
        env="night"
        cam={{ p: [0, 2.4, 11.5], l: [0, 1.6, -2], fov: 30, to: { p: [0.5, 2.3, 10], l: [0.5, 1.6, -2] } }}
        cast={(r) => (
          <>
            <Toon who="you" x={-3.0} z={0.9} face={0.35} expr="neutral" exprAt={[{ at: r(345.5), expr: "happy" }]} />
            <Toon who="lin" x={9} z={0.9} walk={{ to: 1.6, from: r(340.0), until: r(342.6) }} face={-0.35} expr="tired" exprAt={[{ at: r(345.3), expr: "happy" }]} />
            <Toon who="stranger1" x={3.9} z={-0.6} face={-0.2} expr="happy" enterAt={r(348.6)} seed={7} />
            <Toon who="stranger2" x={5.4} z={-0.2} face={-0.3} expr="neutral" enterAt={r(349.2)} seed={9} />
          </>
        )}
      >
        {(r) => (
          <>
            <Tag at={r(341.0)} x={1250} y={150} text="11:40 PM" size={56} />
            <Tag at={r(343.6)} x={1250} y={270} text="3 loads" bg={PAPER} size={50} />
            <Tag at={r(345.3)} x={880} y={150} text="Every Tuesday" bg={PAPER} size={46} rotate={3} />
          </>
        )}
      </S>

      <S
        start={351.0}
        end={363.0}
        name="6 Day 90"
        set={<Laundromat state="night" spin={[1, 2, 4, 6, 8]} />}
        env="night"
        dim={0.25}
        cam={{ p: [-2, 2.4, 9.5], l: [-2.4, 1.6, -1], fov: 30, to: { p: [-2.2, 2.3, 8.5], l: [-2.4, 1.6, -1] } }}
        cast={() => <Toon who="you" x={-4.6} z={0.8} face={0.25} expr="tired" />}
      >
        {(r) => (
          <>
            <Tag at={r(351.3)} x={900} y={250} text="19 loads / day" bg={PAPER} size={56} />
            <Tag at={r(355.5)} x={900} y={380} text="Profit: ~$400" bg={GREEN} color={PAPER} size={56} />
            <HoursGauge at={r(357.6)} x={1300} y={200} hours={78} />
            <Tag at={r(360.6)} x={1100} y={760} text="≈ $1.20 an hour" bg={RED} color={PAPER} size={80} rotate={-4} />
          </>
        )}
      </S>

      <S
        start={363.0}
        end={379.0}
        name="6 Year 1 + dryer"
        set={<Laundromat state="open" spin={[1, 2, 3, 5, 7, 8]} />}
        env="day"
        cam={{ p: [-2, 2.4, 10], l: [-2.4, 1.6, -1], fov: 30, to: { p: [-2, 2.3, 9], l: [-2.4, 1.6, -1] } }}
        cast={(r) => (
          <Toon who="youOwner" x={-4.6} z={0.8} face={0.25} expr="happy" exprAt={[{ at: r(369.5), expr: "shocked" }, { at: r(374.8), expr: "neutral" }]} jump={[r(368.2)]} />
        )}
      >
        {(r) => (
          <>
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

      <S
        start={391.0}
        end={400.0}
        name="6 Idle hours"
        set={<Laundromat state="open" />}
        env="day"
        dim={0.3}
        cam={{ p: [0, 6.5, 10], l: [0, 0.8, -3], fov: 34, to: { p: [0, 6, 9], l: [0, 0.8, -3] } }}
      >
        {(r) => (
          <>
            <IdleChart at={r(394.5)} />
            <Tag at={r(398.0)} x={960} y={880} text="Paid for. Doing nothing." bg={RED} color={PAPER} size={56} />
          </>
        )}
      </S>

      <S start={400.0} end={427.2} name="6 Two paths" set={<BackOffice />} env="night" cam={OFFICE_DIM} dim={0.5}>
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

      <S
        start={427.2}
        end={434.0}
        name="6 Wash and fold"
        set={<Laundromat state="open" fold spin={[1, 2, 3, 4, 5, 6]} />}
        env="day"
        cam={{ p: [-1, 2.5, 10.5], l: [-1, 1.5, -1], fov: 30, to: { p: [-0.6, 2.4, 9.5], l: [-0.6, 1.5, -1] } }}
        cast={() => (
          <>
            <Toon who="rosa" x={-3.6} z={-0.8} face={0.2} expr="happy" />
            <Toon who="youOwner" x={2.6} z={1.1} face={-0.3} expr="happy" arm="hips" />
          </>
        )}
      >
        {(r) => (
          <>
            <Tag at={r(427.6)} x={1050} y={170} text="Wash & fold: +$1,800 / month" bg={GREEN} color={PAPER} size={54} />
            <Tag at={r(430.5)} x={1050} y={300} text="Turns: 4 → almost 6" bg={PAPER} size={54} rotate={2} />
          </>
        )}
      </S>

      {/* ================= 7. CRISIS ================= */}
      <S
        start={434.0}
        end={441.5}
        name="7 Letter"
        set={<BackOffice />}
        env="night"
        cam={OFFICE}
        cast={(r) => <Toon who="youOwner" x={2.7} z={-2.6} face={-0.2} expr="neutral" exprAt={[{ at: r(438), expr: "shocked" }]} />}
      >
        {(r) => <Letter at={r(435.9)} x={260} y={150} title="Water & sewer rates go up next month" stamp="+35%" stampAt={r(437.8)} />}
      </S>

      <S
        start={441.5}
        end={450.0}
        name="7 Heater + Rosa"
        set={<Basement alarmFrom={sec(443.4 - 441.5)} />}
        env="dim"
        cam={{ p: [0.5, 2.4, 9.5], l: [-0.3, 1.6, -2], fov: 32, shake: 1, to: { p: [0.5, 2.3, 8.3], l: [-0.3, 1.6, -2] } }}
        cast={(r) => (
          <>
            <Toon who="youOwner" x={3.0} z={0.6} face={-0.35} expr="shocked" exprAt={[{ at: r(446), expr: "worried" }]} />
            <Toon who="rosa" x={-4.4} z={0.8} face={0.4} expr="sad" arm="wave" enterAt={r(445.4)} />
          </>
        )}
      >
        {(r) => (
          <>
            <Tag at={r(443.4)} x={760} y={150} text="Water heater: $3,800" bg={RED} color={PAPER} size={60} />
            <Tag at={r(446.4)} x={420} y={300} text="Rosa is moving away" bg={PAPER} size={46} />
          </>
        )}
      </S>

      <S start={450.0} end={459.0} name="7 Minus" set={<BackOffice />} env="night" cam={OFFICE_DIM} dim={0.45}>
        {(r) => (
          <>
            <CashLine at={r(450.2)} x={260} y={300} w={1000} h={480} points={[1300, 1600, 1500, 1800, 1700, -2100]} min={-3000} max={3000} drawDur={sec(6)} />
            <Tag at={r(450.4)} x={1550} y={300} text="IN: $4,000" bg={PAPER} size={56} />
            <Tag at={r(453.2)} x={1550} y={430} text="OUT: $6,100" bg={PAPER} size={56} rotate={2} />
            <Tag at={r(456.3)} x={1500} y={640} text="–$2,100" bg={RED} color={PAPER} size={110} rotate={-5} />
          </>
        )}
      </S>

      <S
        start={459.0}
        end={471.0}
        name="7 Notebook saves"
        set={<BackOffice />}
        env="night"
        dim={0.15}
        cam={OFFICE}
        cast={(r) => <Toon who="youOwner" x={2.7} z={-2.6} face={-0.2} expr="neutral" exprAt={[{ at: r(469.5), expr: "happy" }]} nods={[r(469.6)]} />}
      >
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
            <Tag at={r(467.5)} x={1250} y={180} text="2 complaints" bg={PAPER} size={54} />
            <Tag at={r(469.4)} x={1250} y={300} text="Nobody leaves." bg={GREEN} color={PAPER} size={60} rotate={2} />
          </>
        )}
      </S>

      <S start={471.0} end={483.0} name="7 DO NOT opens" set={<BackOffice safeOpen={sec(477.4 - 471)} />} env="night" cam={SAFE} dim={0.3}>
        {(r) => (
          <>
            <LockBox at={r(471.1)} x={710} y={180} label="DO NOT" amount={7200} amountFrom={4000} countAt={r(472.0)} openAt={r(477.4)} scale={1.15} note="3 months of fixed costs" />
            <Tag at={r(479.4)} x={960} y={850} text="Heater paid in CASH. No loan. No card." bg={GREEN} color={PAPER} size={50} />
          </>
        )}
      </S>

      <S start={483.0} end={494.0} name="7 Other timeline">
        {(r) => <OtherTimeline r={r} dur={sec(494 - 483)} />}
      </S>

      <S
        start={494.0}
        end={501.0}
        name="7 Refill"
        set={<Laundromat state="night" spin={[1, 2, 3, 4, 5, 6, 7, 8]} />}
        env="night"
        cam={WIDE}
        cast={() => <Toon who="youOwner" x={-3.4} z={1.0} face={0.3} expr="happy" arm="hips" />}
      >
        {(r) => (
          <>
            <Tag at={r(494.3)} x={1150} y={220} text="Not in this one." bg={PAPER} size={60} />
            <Tag at={r(496.4)} x={1200} y={360} text="Refill: $200 / week × 7 months" bg={GREEN} color={PAPER} size={50} rotate={2} />
          </>
        )}
      </S>

      {/* ================= 8. RESULTS ================= */}
      <S
        start={501.0}
        end={519.0}
        name="8 Systems"
        set={<Laundromat state="open" fold spin={[1, 3, 4, 6, 7]} />}
        env="day"
        cam={{ p: [1, 2.4, 11], l: [1, 1.6, -1], fov: 30, to: { p: [1.4, 2.3, 9.8], l: [1.4, 1.6, -1] } }}
        cast={(r) => (
          <>
            <Toon who="daniel" x={10} z={1.2} walk={{ to: 2.3, from: r(515.0), until: r(517.4) }} face={-0.25} expr="happy" />
            <Toon who="youOwner" x={4.6} z={1.0} face={-0.3} expr="happy" nods={[r(516.5)]} />
          </>
        )}
      >
        {(r) => (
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
        )}
      </S>

      <S
        start={519.0}
        end={526.3}
        name="8 Map 1-2"
        env="day"
        cam={MAP}
        set={<CityMap />}
        cast={(r) => (
          <>
            <Pin3D p={[-5.4, 0, 1.8]} at={r(519.2)} label="#1" />
            <Pin3D p={[1.8, 0, -1.8]} at={r(520.4)} label="#2 ✓" color={GREEN} />
          </>
        )}
      >
        {(r) => <Tag at={r(525.0)} x={1150} y={820} text="It works." bg={GREEN} color={PAPER} size={56} />}
      </S>

      <S
        start={526.3}
        end={538.0}
        name="8 The failure"
        set={<Laundromat state="abandoned" broken={[1, 4, 7]} />}
        env="dim"
        desaturate
        cam={{ p: [0, 2.6, 12], l: [0, 1.6, -2], fov: 30, to: { p: [0, 2.4, 10], l: [0, 1.6, -2] } }}
      >
        {(r) => (
          <>
            <Tag at={r(526.8)} x={960} y={200} text="#3 · cheap rent · no counting" bg={PAPER} size={54} />
            <Tag at={r(531.8)} x={960} y={330} text="Never above 2 turns / day" bg={RED} color={PAPER} size={52} />
            <Tag at={r(534.2)} x={960} y={460} text="Closed after 14 months" bg={PAPER} size={52} rotate={2} />
            <Tag at={r(536.0)} x={960} y={640} text="–$11,000" bg={RED} color={PAPER} size={110} rotate={-5} />
          </>
        )}
      </S>

      <S start={538.0} end={545.0} name="8 Fifth line" set={<BackOffice />} env="night" cam={OFFICE_DIM} dim={0.4}>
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

      <S
        start={545.0}
        end={555.0}
        name="8 Map 3-4"
        env="day"
        cam={{ p: [0, 12, 11], l: [0, 0, 1], fov: 34, to: { p: [0, 15, 15], l: [0, 0, 1] } }}
        set={<CityMap />}
        cast={(r) => (
          <>
            <Pin3D p={[-5.4, 0, 1.8]} at={-30} label="#1" />
            <Pin3D p={[1.8, 0, -1.8]} at={-30} label="#2" color={GREEN} />
            <Pin3D p={[5.4, 0, 3.6]} at={r(545.6)} label="#3 ✓" color={GREEN} />
            <Pin3D p={[-1.8, 0, 5.4]} at={r(550.4)} label="#4 + hotels" color={GREEN} />
          </>
        )}
      />

      {/* ================= 9. REVEAL + CALLBACK ================= */}
      <S
        start={555.0}
        end={563.0}
        name="9 Year 8"
        set={<Laundromat state="night" spin={[1, 2, 3, 4, 5, 6, 7, 8]} />}
        env="night"
        cam={WIDE}
        cast={() => <Toon who="youLate" x={3.0} z={1.0} face={-0.3} expr="happy" />}
      >
        {(r) => <Tag at={r(556.2)} x={650} y={220} text="Tuesday · 11:40 PM" bg={PAPER} size={56} />}
      </S>

      <S
        start={563.0}
        end={589.0}
        name="9 What nobody saw"
        set={<Laundromat state="night" spin={[2, 4, 6]} />}
        env="night"
        dim={0.55}
        cam={{ p: [-4, 3.2, 12.5], l: [0, 1.5, -2], fov: 30, to: { p: [4, 3.2, 12.5], l: [0, 1.5, -2] } }}
      >
        {(r) => <RevealTable r={r} />}
      </S>

      <S start={589.0} end={591.5} name="9 Montage 1" set={<BackOffice />} env="night" dim={0.4} cam={{ p: [-0.3, 2.8, 2.4], l: [-0.3, 1.0, -1.6], fov: 34, to: { p: [-0.3, 2.5, 1.6], l: [-0.3, 1.0, -1.6] } }}>
        {() => <Tag at={0} x={960} y={540} text="The Sunday nights" bg={PAPER} size={70} />}
      </S>
      <S start={591.5} end={593.2} name="9 Montage 2" set={<Laundromat state="abandoned" />} env="dim" desaturate dim={0.4} cam={WIDE}>
        {() => <Tag at={0} x={960} y={540} text="–$11,000" bg={RED} color={PAPER} size={100} />}
      </S>
      <S start={593.2} end={595.6} name="9 Montage 3" set={<Basement />} env="dim" dim={0.4} cam={{ p: [0.5, 2.4, 9], l: [-0.5, 1.6, -2], fov: 32, shake: 1 }}>
        {() => <Tag at={0} x={960} y={540} text="–$2,100" bg={RED} color={PAPER} size={100} rotate={3} />}
      </S>
      <S start={595.6} end={598.0} name="9 Montage 4" set={<Laundromat state="night" spin={[1, 2]} />} env="night" dim={0.4} cam={WIDE}>
        {() => <Tag at={0} x={960} y={540} text="≈ $1.20 an hour" bg={PAPER} size={90} />}
      </S>

      <S
        start={598.0}
        end={613.0}
        name="9 Derek returns"
        set={<Laundromat state="night" spin={[1, 3, 4, 6]} />}
        env="night"
        cam={{ p: [0, 2.4, 11.5], l: [0, 1.6, -1.5], fov: 30, to: { p: [0, 2.3, 10], l: [0, 1.6, -1.5] } }}
        cast={(r) => (
          <>
            <Toon who="youLate" x={-3.2} z={0.9} face={0.35} expr="neutral" nods={[r(611.4)]} />
            <Toon
              who="derek"
              x={10}
              z={0.9}
              walk={{ to: 1.4, from: r(599.2), until: r(602.5) }}
              face={-0.35}
              nods={[r(610.6)]}
              expr="neutral"
              exprAt={[{ at: r(604), expr: "sad" }, { at: r(610.4), expr: "neutral" }]}
            />
          </>
        )}
      >
        {(r) => (
          <>
            <Tag at={r(599.6)} x={1200} y={150} text="His washer at home broke." bg={PAPER} size={44} exitAt={r(605)} />
            <Tag at={r(606.0)} x={1500} y={170} text="Machine #4" size={52} exitAt={r(609.5)} />
            <Tag at={r(607.3)} x={1500} y={290} text="waits…" bg={PAPER} size={46} exitAt={r(609.5)} />
            <Tag at={r(608.3)} x={1500} y={390} text="folds." bg={PAPER} size={46} exitAt={r(609.5)} />
          </>
        )}
      </S>

      <S
        start={613.0}
        end={631.5}
        name="9 The frames"
        set={<BackOffice />}
        env="night"
        dim={0.3}
        cam={{ p: [-3.0, 3.0, 4], l: [-3.4, 2.9, -4.4], fov: 34, to: { p: [-3.2, 3.0, 2.6], l: [-3.4, 2.9, -4.4] } }}
      >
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

      <S
        start={631.5}
        end={635.3}
        name="9 Lights off"
        set={<Laundromat state="night" />}
        env="night"
        exposure={0.6}
        dim={0.35}
        cam={WIDE}
        cast={() => <Toon who="youLate" x={-1.5} z={1.0} face={-1.2} expr="happy" walk={{ to: -9, from: sec(0.4), until: sec(3.6) }} />}
      />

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

      <S
        start={648.0}
        end={657.0}
        name="10 Question"
        set={<StreetFront state="night" />}
        env="night"
        dim={0.5}
        cam={{ p: [0, 2.8, 16], l: [0, 2.8, -2], fov: 32, to: { p: [0, 2.6, 12.5], l: [0, 2.7, -2] } }}
      >
        {(r) => (
          <>
            <Kinetic y={300} size={80} lines={[{ at: r(649.0), text: "If you had $10,000," }, { at: r(650.2), text: "what business would you start?", color: colors.mustard }]} />
            <Tag at={r(653.0)} x={960} y={760} text="Tell me in the comments ↓" bg={PAPER} size={56} />
          </>
        )}
      </S>

      <S
        start={657.0}
        end={EP01_SECONDS}
        name="10 Next episode"
        set={<StreetFront state="night" />}
        env="night"
        dim={0.6}
        cam={{ p: [0, 2.6, 12.5], l: [0, 2.7, -2], fov: 32, to: { p: [-1, 2.8, 14], l: [0, 2.8, -2] } }}
      >
        {(r) => (
          <>
            <SubscribeCTA at={r(657.1)} dur={sec(9)} text="New story every episode." />
            <Card at={r(659.4)} x={460} y={220} w={1000} rotate={-1}>
              <div style={{ fontWeight: 700, fontSize: 40, color: RED }}>NEXT EPISODE</div>
              <div style={{ fontWeight: 700, fontSize: 62, marginTop: 12 }}>POV: You Quit Your Job for an $8,000 Food Truck.</div>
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

const OtherTimeline: React.FC<{ r: Rel; dur: number }> = ({ r, dur }) => {
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: "inset(0 50% 0 0)" }}>
        <AbsoluteFill style={{ filter: "grayscale(0.85) brightness(0.85)" }}>
          <Stage3D cam={{ p: [-1, 2.4, 10], l: [-1, 1.6, -2], fov: 32, to: { p: [-1, 2.3, 9], l: [-1, 1.6, -2] } }} env="dim" dur={dur}>
            <Laundromat state="abandoned" broken={[1, 4]} />
          </Stage3D>
        </AbsoluteFill>
        <Tag at={r(483.3)} x={480} y={140} text="THE OTHER TIMELINE" bg="#666" color={PAPER} size={46} />
        <Tag at={r(486.0)} x={480} y={330} text="Heater on a credit card: 24%" bg={PAPER} size={40} />
        <Tag at={r(488.6)} x={480} y={450} text="Water bill eats the profit" bg={PAPER} size={40} rotate={2} />
        <CardboardSign at={r(491.0)} x={270} y={600} text="FOR LEASE" rotate={3} scale={0.85} />
      </AbsoluteFill>
      <AbsoluteFill style={{ clipPath: "inset(0 0 0 50%)" }}>
        <Stage3D cam={{ p: [1, 2.4, 10], l: [1, 1.6, -2], fov: 32, to: { p: [1, 2.3, 9], l: [1, 1.6, -2] } }} env="night" dur={dur}>
          <Laundromat state="night" spin={[5, 6, 7, 8]} />
          <Toon who="youOwner" x={3.6} z={1.0} face={-0.3} expr="happy" />
        </Stage3D>
        <Tag at={r(483.6)} x={1440} y={140} text="THIS ONE" bg={GREEN} color={PAPER} size={46} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 957, top: 0, bottom: 0, width: 6, background: colors.ink }} />
    </AbsoluteFill>
  );
};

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
