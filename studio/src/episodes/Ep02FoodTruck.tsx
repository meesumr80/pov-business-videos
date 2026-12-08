import React from "react";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Banner, Card, CashLine, HandList, HoursGauge, Kinetic, LockBox, MeterBar, SubscribeCTA, Tag, TextCard, TwoPaths } from "../components/Graphics";
import { Letter } from "../components/Props";
import { FlapBoard, SplitFlapRow } from "../components/SplitFlap";
import { Rel, Shot, YearTrack } from "../lib/Shot";
import { colors, fonts, sec } from "../lib/theme";
import { Cam, Stage3D } from "../three/Stage";
import { Toon } from "../three/Toon";
import { BackOffice, CityMap, Pin3D, StreetFront } from "../three/sets";
import { Calendar3D, Diner, FoodTruck3D, Fryer3D, Garage, Generator, LineKitchen, Lot, ParentsKitchen, TruckInterior } from "../three/sets2";

const EP = "02_Food_Truck";
/** Length of audio/2.wav in seconds. */
export const EP02_SECONDS = 645.17;

const S = Shot;
const GREEN = colors.green;
const RED = colors.red;
const PAPER = colors.paper;
const PI = Math.PI;

/* ---------- camera framings ---------- */
/** Truck parked at z = -2, serving side toward camera. */
const TRUCK_WIDE: Cam = { p: [1.6, 2.5, 12], l: [0, 1.9, -2], fov: 32, to: { p: [0.8, 2.4, 10.4], l: [-0.2, 1.9, -2] } };
const TRUCK_CLOSE: Cam = { p: [-0.2, 2.3, 6.2], l: [-0.6, 2.0, -1.8], fov: 32, to: { p: [0.4, 2.3, 5.4], l: [-0.5, 2.0, -1.8] } };
const OFFICE: Cam = { p: [0.6, 2.5, 7.8], l: [0.4, 1.4, -2.2], fov: 32, to: { p: [0.8, 2.4, 6.8], l: [0.5, 1.4, -2.2] } };
const OFFICE_DIM: Cam = { p: [0, 2.6, 6.5], l: [0, 1.3, -2.5], fov: 34, to: { p: [0.4, 2.4, 5.6], l: [0.2, 1.3, -2.5] } };
const SAFE: Cam = { p: [2.0, 2.0, 2.6], l: [3.4, 0.9, -3.2], fov: 34, to: { p: [2.7, 1.6, 0.6], l: [3.4, 0.85, -3.2] } };
const MAP: Cam = { p: [0, 14, 13], l: [0, 0, 0.5], fov: 34, to: { p: [0, 12.5, 11], l: [0, 0, 0.5] } };
const FRIDGE: Cam = { p: [3.2, 2.6, 0.4], l: [4.0, 2.4, -3.1], fov: 34, to: { p: [3.6, 2.5, -1.0], l: [4.0, 2.4, -3.1] } };
const KITCHEN: Cam = { p: [0.2, 2.6, 8.4], l: [-0.6, 1.6, -1.5], fov: 32, to: { p: [1.0, 2.4, 7.0], l: [-0.2, 1.7, -1.5] } };

/** The cook inside the truck, at the serving window (truck at z = -2). */
const Cook: React.FC<{ who?: string; expr?: React.ComponentProps<typeof Toon>["expr"]; nods?: number[]; arm?: React.ComponentProps<typeof Toon>["arm"]; x?: number; seed?: number }> = ({
  who = "youTruck",
  expr = "happy",
  nods,
  arm,
  x = -0.6,
  seed,
}) => <Toon who={who} x={x} z={-1.75} y={0.2} expr={expr} nods={nods} arm={arm} seed={seed} />;

export const Ep02FoodTruck: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio src={staticFile(`${EP}/audio/2.wav`)} />

      {/* ================= 1. HOOK ================= */}
      <S
        start={0}
        end={28.7}
        name="1 Hook"
        set={<ParentsKitchen calendar={<Calendar3D p={[4.0, 2.4, -3.0]} />} />}
        env="night"
        blur={4.5}
        cam={{ p: [1.0, 2.7, 11.5], l: [0.2, 1.8, -1.5], fov: 30, to: { p: [2.2, 2.5, 7.4], l: [1.6, 2.0, -0.5] } }}
        cast={(r) => (
          <Toon who="youCook" x={2.0} z={0.9} face={-0.3} expr="tired" holds="letter" exprAt={[{ at: r(10.5), expr: "worried" }, { at: r(20.6), expr: "neutral" }, { at: r(26.3), expr: "happy" }]} nods={[r(24.5)]} />
        )}
      >
        {(r) => (
          <>
            <FromTo from={r(10.5)} to={r(16.2)}>
              <Card at={r(10.5)} x={170} y={200} w={760} rotate={-2}>
                <div style={{ fontFamily: fonts.hand, fontSize: 58, lineHeight: 1.2 }}>I'm resigning.</div>
                <div style={{ fontFamily: fonts.hand, fontSize: 58, lineHeight: 1.2 }}>My last day is Friday.</div>
              </Card>
            </FromTo>
            <Tag at={r(16.4)} x={560} y={230} text="Age 26 · 8 years cooking" bg={PAPER} size={46} exitAt={r(26)} />
            <FromTo from={r(20.6)} to={r(26.1)}>
              <div style={{ position: "absolute", left: 230, top: 380 }}>
                <FlapBoard label="SAVINGS">
                  <SplitFlapRow text="$8,000" at={r(20.6)} />
                </FlapBoard>
              </div>
            </FromTo>
            <Kinetic y={820} size={96} lines={[{ at: r(26.3), text: "Tomorrow, you start." }]} />
          </>
        )}
      </S>

      {/* ================= 2. THE LINE + THE CHOICE ================= */}
      <S
        start={28.7}
        end={37.6}
        name="2 Chain kitchen"
        set={<LineKitchen kind="chain" ticketsFrom={0} />}
        env="warm"
        cam={{ p: [-2.5, 2.7, 9.5], l: [-1.5, 1.8, -3], fov: 32, to: { p: [0.5, 2.6, 8.5], l: [0.5, 1.8, -3] } }}
        cast={() => (
          <>
            <Toon who="youCook" x={-1.6} z={-2.6} face={PI} expr="tired" holds="spatula" />
            <Toon who="jun" x={2.4} z={-2.5} face={PI + 0.3} expr="tired" seed={3} />
          </>
        )}
      >
        {(r) => (
          <>
            <Tag at={r(30.2)} x={1450} y={200} text="Clock in: 3 PM" size={60} />
            <Tag at={r(31.4)} x={1450} y={330} text="200 burgers / night" bg={PAPER} size={48} rotate={2} />
            <Tag at={r(32.8)} x={1450} y={460} text="Someone else's sauce" bg={PAPER} size={46} />
            <Tag at={r(35.7)} x={1450} y={590} text="$17/hr" bg={RED} color={PAPER} size={56} />
          </>
        )}
      </S>

      <S start={37.6} end={76.0} name="2 The sheet" set={<BackOffice />} env="night" cam={OFFICE_DIM} dim={0.4}>
        {(r) => (
          <>
            <ComparisonSheet r={r} />
            <Tag at={r(60.7)} x={1600} y={860} text="City auction: old bread van" bg={PAPER} size={42} rotate={2} exitAt={r(68)} />
            <Tag at={r(68.4)} x={1540} y={860} text="It drives to the hungry people" bg={GREEN} color={PAPER} size={42} rotate={2} />
          </>
        )}
      </S>

      <S
        start={76.0}
        end={77.6}
        name="2 Auction"
        set={<Lot kind="auction"><FoodTruck3D p={[0, 0, -2]} paint="rusty" shutter={0} /></Lot>}
        env="day"
        cam={TRUCK_WIDE}
      >
        {(r) => <Tag at={r(76.1)} x={960} y={180} text="SOLD · $3,900" bg={GREEN} color={PAPER} size={72} />}
      </S>

      <S
        start={77.6}
        end={89.8}
        name="2 Diner fryer"
        set={<Diner />}
        env="warm"
        cam={{ p: [1.6, 2.5, 9.0], l: [1.4, 1.5, -1.6], fov: 32, to: { p: [1.6, 2.3, 7.6], l: [1.4, 1.5, -1.6] } }}
        cast={(r) => (
          <>
            <Toon who="dinerOwner" x={3.6} z={-1.0} face={-0.5} expr="sad" seed={2} nods={[r(86.4)]} />
            <Toon who="youCook" x={-0.4} z={-0.2} face={0.5} expr="neutral" exprAt={[{ at: r(83.1), expr: "worried" }, { at: r(87.6), expr: "happy" }]} seed={1} />
          </>
        )}
      >
        {(r) => (
          <>
            <Tag at={r(78.2)} x={500} y={160} text="5th Street diner: closing" bg={PAPER} size={46} />
            <Tag at={r(80.4)} x={500} y={280} text="Fryer · $200" size={56} rotate={2} />
            <Tag at={r(83.1)} x={1340} y={700} text="Dent on the side" bg={PAPER} size={42} />
            <Tag at={r(86.1)} x={1300} y={200} text="“It still works.”" bg={PAPER} size={50} exitAt={r(87.4)} />
            <Tag at={r(87.6)} x={1300} y={200} text="“Just don't kick it again.”" bg={PAPER} size={46} rotate={2} />
          </>
        )}
      </S>

      <S
        start={89.8}
        end={94.8}
        name="2 Subscribe"
        set={<Lot kind="auction"><FoodTruck3D p={[0, 0, -2]} paint="rusty" shutter={0} /></Lot>}
        env="warm"
        dim={0.25}
        cam={{ p: [-2, 2.3, 9], l: [0, 1.8, -2], fov: 32, to: { p: [-1, 2.3, 8], l: [0, 1.8, -2] } }}
      >
        {(r) => <SubscribeCTA at={r(90)} dur={sec(4.6)} text="How long does this truck survive?" />}
      </S>

      {/* ================= 3. DOUBT + BUDGET ================= */}
      <S
        start={94.8}
        end={101.6}
        name="3 Dinner"
        set={<ParentsKitchen calendar={<Calendar3D p={[4.0, 2.4, -3.0]} />} />}
        env="warm"
        blur={4}
        cam={KITCHEN}
        cast={(r) => (
          <>
            <Toon who="mom" x={-2.2} z={-0.9} y={-0.2} sit face={0.2} expr="worried" seed={1} />
            <Toon who="dad" x={-1.0} z={-0.9} y={-0.2} sit face={0.05} expr="neutral" exprAt={[{ at: r(99.9), expr: "smug" }]} seed={2} />
            <Toon who="youCook" x={0.2} z={-0.9} y={-0.2} sit face={-0.2} expr="neutral" exprAt={[{ at: r(100.4), expr: "sad" }]} seed={3} />
          </>
        )}
      >
        {(r) => <Tag at={r(99.9)} x={1280} y={180} text="“I give it six months.”" bg={PAPER} size={54} />}
      </S>

      <S
        start={101.6}
        end={109.6}
        name="3 Fridge calendar"
        set={<ParentsKitchen calendar={<Calendar3D p={[4.0, 2.4, -3.02]} circleAt={sec(103.2 - 101.6)} />} />}
        env="night"
        blur={1.2}
        cam={FRIDGE}
      >
        {(r) => <Tag at={r(107.4)} x={1450} y={880} text="Like a weather report." bg={PAPER} size={50} />}
      </S>

      <S
        start={109.6}
        end={120.0}
        name="3 Nico"
        set={<Garage />}
        env="warm"
        cam={{ p: [0.4, 2.5, 9.5], l: [0.4, 1.7, -1], fov: 30, to: { p: [0.6, 2.4, 8], l: [0.6, 1.7, -1] } }}
        cast={(r) => (
          <>
            <Toon who="nico" x={-1.4} z={0.2} face={0.4} expr="neutral" holds="wrench" exprAt={[{ at: r(117.7), expr: "happy" }]} nods={[r(118)]} />
            <Toon who="youCook" x={1.8} z={0.2} face={-0.4} expr="worried" exprAt={[{ at: r(117.7), expr: "happy" }]} />
          </>
        )}
      >
        {(r) => (
          <>
            <Tag at={r(111.0)} x={1400} y={170} text="Nico · friend · mechanic" bg={PAPER} size={42} />
            <Tag at={r(115.0)} x={560} y={240} text="“Brakes are bad. Engine's fine.”" bg={PAPER} size={46} exitAt={r(117.5)} />
            <Tag at={r(117.7)} x={560} y={240} text="“I'll do the brakes. You buy the parts.”" bg={PAPER} size={46} rotate={2} />
          </>
        )}
      </S>

      <S start={120.0} end={147.8} name="3 Budget" set={<BackOffice safeLabel="SPARE TIRE" />} env="night" cam={OFFICE} dim={0.35}>
        {(r) => (
          <>
            <BudgetList r={r} />
            <LockBox at={r(142.8)} x={1200} y={230} label="SPARE TIRE" amount={800} />
          </>
        )}
      </S>

      <S start={147.8} end={152.5} name="3 Foreshadow" set={<BackOffice safeLabel="SPARE TIRE" />} env="night" cam={SAFE} dim={0.35}>
        {(r) => <LockBox at={r(147.9)} x={750} y={260} label="SPARE TIRE" amount={800} scale={1.25} />}
      </S>

      {/* ================= 4. AUNTIE GRACE + THE THREE NUMBERS ================= */}
      <S
        start={152.5}
        end={171.7}
        name="4 Commissary"
        set={<LineKitchen kind="commissary" />}
        env="cold"
        blur={3.5}
        cam={{ p: [-0.6, 2.6, 10], l: [-1.2, 1.7, -1.6], fov: 30, to: { p: [-0.8, 2.4, 7.6], l: [-1.4, 1.7, -1.6] } }}
        cast={(r) => (
          <>
            <Toon who="youTruck" x={-3.6} z={-0.4} face={0.4} expr="tired" exprAt={[{ at: r(157.2), expr: "neutral" }, { at: r(165), expr: "worried" }, { at: r(170.2), expr: "neutral" }]} nods={[r(170.4)]} />
            <Toon who="grace" x={2.2} z={-0.2} face={-0.5} enterAt={r(156.8)} walk={{ to: 0.2, from: r(156.9), until: r(159.5) }} expr="neutral" armAt={[{ at: r(164.8), arm: "point" }, { at: r(169), arm: "down" }]} />
          </>
        )}
      >
        {(r) => (
          <>
            <Tag at={r(152.7)} x={300} y={150} text="5:00 AM" size={60} />
            <Tag at={r(161.6)} x={1450} y={170} text="Auntie Grace · 22 yrs, jollof truck" bg={PAPER} size={46} />
            <Tag at={r(164.8)} x={1350} y={300} text="“How much does one burger cost you?”" bg={PAPER} size={44} exitAt={r(167.3)} />
            <Tag at={r(167.5)} x={500} y={300} text="“Beef's about $1.60?”" bg={PAPER} size={44} exitAt={r(169.8)} />
            <Tag at={r(170.0)} x={1350} y={300} text="“I didn't ask about the beef.”" bg={PAPER} size={50} rotate={2} />
          </>
        )}
      </S>

      <S start={171.7} end={192.5} name="4 Plate cost" set={<LineKitchen kind="commissary" />} env="cold" dim={0.45} cam={{ p: [0.6, 2.0, 2.6], l: [0.6, 1.1, -1.5], fov: 34, to: { p: [0.6, 1.8, 2.0], l: [0.6, 1.1, -1.5] } }}>
        {(r) => <PlateCost r={r} />}
      </S>

      <S start={192.5} end={215.2} name="4 Break-even" set={<Lot kind="office"><FoodTruck3D p={[0, 0, -2]} paint="mustard" shutter={1} /></Lot>} env="day" dim={0.5} cam={TRUCK_WIDE}>
        {(r) => <BreakEven r={r} />}
      </S>

      <S
        start={215.2}
        end={232.3}
        name="4 Spot risk"
        env="day"
        cam={MAP}
        set={<CityMap />}
        cast={(r) => (
          <>
            <Pin3D p={[0, 0, 0]} at={r(215.6)} label="THE GREAT CORNER" failAt={r(219.3)} />
            {[
              [-5.4, 1.8],
              [-1.8, -1.8],
              [1.8, -1.8],
              [5.4, 1.8],
              [-5.4, 5.4],
              [1.8, 5.4],
              [-1.8, 5.4],
              [5.4, -1.8],
              [-5.4, -1.8],
            ].map(([x, z], i) => (
              <Pin3D key={i} p={[x, 0, z]} at={r(221.0) + i * 4} color={GREEN} />
            ))}
          </>
        )}
      >
        {(r) => (
          <>
            <Tag at={r(216.6)} x={480} y={150} text="One great corner?" bg={PAPER} size={50} exitAt={r(220.6)} />
            <Tag at={r(219.6)} x={1450} y={150} text="Construction. Gone." bg={RED} color={PAPER} size={50} exitAt={r(222.8)} />
            <Tag at={r(223.6)} x={960} y={150} text="No spot > 25% of sales" size={64} />
            <Banner at={r(226.8)} text="Numbers are illustrative · costs vary by city" dur={sec(5.2)} y={985} />
          </>
        )}
      </S>

      <S
        start={232.3}
        end={261.5}
        name="4 Grace's ticket"
        set={<LineKitchen kind="commissary" />}
        env="cold"
        dim={0.4}
        cam={{ p: [-1.2, 2.5, 7.5], l: [-1.2, 1.6, -1.6], fov: 32, to: { p: [-1.0, 2.4, 6.5], l: [-1.0, 1.6, -1.6] } }}
      >
        {(r) => (
          <>
            <HandList
              at={r(234.8)}
              x={120}
              y={140}
              w={820}
              title="Warning signs"
              fontSize={44}
              lines={[
                { at: r(235.2), text: "1. Plate cost above 35%" },
                { at: r(237.8), text: "2. Fewer than 4 regular spots" },
                { at: r(240.3), text: "3. One spot > 1/4 of sales" },
                { at: r(243.5), text: "4. Food bought with the spare tire", color: RED },
              ]}
            />
            <HandList
              at={r(248.9)}
              x={1000}
              y={220}
              w={800}
              paper="notebook"
              rotate={2}
              fontSize={40}
              title="Two rules"
              lines={[
                { at: r(250.8), text: "1. Every Sunday: count plates," },
                { at: r(252.6), text: "   plate cost, sales by spot" },
                { at: r(255.6), text: "2. Spare tire grows to 3 months" },
                { at: r(257.4), text: "   of costs" },
                { at: r(259.6), text: "It never buys food.", color: RED },
              ]}
            />
          </>
        )}
      </S>

      <S
        start={261.5}
        end={269.7}
        name="4 Motto"
        set={<LineKitchen kind="commissary" />}
        env="cold"
        dim={0.55}
        cam={{ p: [0, 2.6, 9], l: [0, 2.2, -2], fov: 32, to: { p: [0, 2.6, 7.6], l: [0, 2.2, -2] } }}
      >
        {(r) => (
          <>
            <Kinetic
              y={260}
              size={92}
              lines={[
                { at: r(263.1), text: "Know your plate." },
                { at: r(263.9), text: "Guard your spots.", color: colors.mustard },
                { at: r(264.7), text: "Build the regulars." },
              ]}
            />
            <Tag at={r(265.8)} x={960} y={880} text="…then she salts your fries from her own pocket." bg={PAPER} size={40} rotate={2} />
          </>
        )}
      </S>

      {/* ================= 5. YEAR 0 — THE GRIND ================= */}
      <S
        start={269.7}
        end={273.5}
        name="5 Day 1"
        set={<Lot kind="office"><FoodTruck3D p={[0, 0, -2]} paint="mustard" /></Lot>}
        env="day"
        cam={TRUCK_WIDE}
        cast={(r) => (
          <>
            <Cook expr="happy" />
            <Toon who="stranger1" x={2.2} z={1.6} face={PI - 0.4} expr="neutral" seed={4} enterAt={r(270.5)} />
          </>
        )}
      >
        {(r) => <Tag at={r(270.4)} x={1450} y={180} text="Day 1 · office park · 9 combos" bg={PAPER} size={56} />}
      </S>

      <S
        start={273.5}
        end={277.0}
        name="5 Day 4 brewery"
        set={<Lot kind="brewery"><FoodTruck3D p={[0, 0, -2]} paint="mustard" lights /></Lot>}
        env="night"
        cam={TRUCK_WIDE}
        cast={() => (
          <>
            <Cook expr="happy" />
            <Toon who="stranger2" x={1.6} z={1.4} face={PI - 0.3} seed={2} />
            <Toon who="stranger3" x={3.2} z={2.2} face={PI - 0.5} seed={5} />
          </>
        )}
      >
        {(r) => <Tag at={r(274.0)} x={1450} y={180} text="Day 4 · 22 combos" bg={GREEN} color={PAPER} size={56} />}
      </S>

      <S
        start={277.0}
        end={288.9}
        name="5 Rain"
        set={<Lot kind="office"><FoodTruck3D p={[0, 0, -2]} paint="mustard" /></Lot>}
        env="dim"
        cam={TRUCK_CLOSE}
        cast={(r) => <Cook expr="sad" nods={[r(286)]} />}
      >
        {(r) => (
          <>
            <Rain />
            <Tag at={r(277.6)} x={1450} y={170} text="Rain: 6 days · generator down: 2" bg={PAPER} size={42} />
            <Tag at={r(281.5)} x={1450} y={290} text="Average: 14 / day" size={54} rotate={2} />
            <Tag at={r(283.4)} x={500} y={760} text="Month 1 profit: $268" bg={RED} color={PAPER} size={52} />
            <Tag at={r(286.2)} x={500} y={880} text="Old job: $2,800 / month" bg={PAPER} size={44} rotate={2} />
          </>
        )}
      </S>

      <S
        start={288.9}
        end={291.7}
        name="5 Calendar 1"
        set={<ParentsKitchen calendar={<Calendar3D p={[4.0, 2.4, -3.02]} circleAt={-999} crossAt={[sec(289.6 - 288.9)]} />} />}
        env="night"
        blur={1.2}
        cam={FRIDGE}
      />

      <S
        start={291.7}
        end={307.3}
        name="5 Notebook"
        set={<TruckInterior />}
        env="night"
        dim={0.45}
        cam={{ p: [0, 2.4, 4.5], l: [0, 2.2, -2], fov: 34, to: { p: [0, 2.4, 3.8], l: [0, 2.2, -2] } }}
      >
        {(r) => (
          <>
            <HandList
              at={r(292.6)}
              x={140}
              y={150}
              w={760}
              title="Warning signs"
              lines={[
                { at: r(293.2), text: "Plate cost ✓", color: GREEN },
                { at: r(294.7), text: "Spots: only 2 ✗", color: RED },
                { at: r(296.2), text: "→ build a week" },
              ]}
            />
            <WeekPlan r={r} />
          </>
        )}
      </S>

      <S
        start={307.3}
        end={316.3}
        name="5 Big Lou"
        set={<Lot kind="construction"><FoodTruck3D p={[0, 0, -2]} paint="mustard" /></Lot>}
        env="day"
        cam={TRUCK_WIDE}
        cast={(r) => (
          <>
            <Cook expr="happy" nods={[r(314.6)]} />
            <Toon who="bigLou" x={1.4} z={1.4} face={PI - 0.3} expr="happy" holds="burger" seed={2} enterAt={r(307.6)} />
            <Toon who="stranger4" x={3.2} z={2.2} face={PI - 0.5} seed={5} />
          </>
        )}
      >
        {(r) => (
          <>
            <Tag at={r(308.6)} x={1450} y={170} text="Big Lou: 14 combos" size={54} />
            <Tag at={r(310.4)} x={1450} y={290} text="for his whole crew" bg={PAPER} size={44} rotate={2} />
            <Tag at={r(312.5)} x={500} y={170} text="Back next Thursday" bg={PAPER} size={48} exitAt={r(314.1)} />
            <Tag at={r(314.3)} x={500} y={170} text="…and every Thursday after" bg={GREEN} color={PAPER} size={48} />
          </>
        )}
      </S>

      <S
        start={316.3}
        end={329.3}
        name="5 Brewery busy"
        set={<Lot kind="brewery"><FoodTruck3D p={[0, 0, -2]} paint="mustard" lights /></Lot>}
        env="night"
        cam={{ p: [3.5, 2.4, 11], l: [0, 1.9, -2], fov: 30, to: { p: [2.0, 2.4, 9.5], l: [-0.3, 1.9, -2] } }}
        cast={() => (
          <>
            <Cook expr="happy" />
            {[0, 1, 2, 3].map((i) => (
              <Toon key={i} who={["stranger1", "stranger2", "stranger3", "stranger4"][i]} x={0.4 + i * 1.1} z={1.2 + i * 0.6} face={PI - 0.4} seed={i + 7} />
            ))}
          </>
        )}
      >
        {(r) => (
          <>
            <Tag at={r(317.6)} x={420} y={170} text="31 / day" bg={GREEN} color={PAPER} size={60} />
            <Tag at={r(319.5)} x={420} y={300} text="≈ $3,500 profit / month" bg={PAPER} size={46} rotate={2} />
            <HoursGauge at={r(322.8)} x={1380} y={160} hours={72} />
            <Tag at={r(325.5)} x={1590} y={640} text="≈ $11/hr" bg={RED} color={PAPER} size={56} />
            <Tag at={r(327.4)} x={1500} y={760} text="Less than the old job" bg={PAPER} size={42} rotate={2} />
          </>
        )}
      </S>

      <S
        start={329.3}
        end={336.7}
        name="5 Calendar 6"
        set={
          <ParentsKitchen
            calendar={<Calendar3D p={[4.0, 2.4, -3.02]} circleAt={-999} crossAt={[-999, -999, -999, -999, -999, sec(330.4 - 329.3)]} turnAt={sec(333.2 - 329.3)} />}
          />
        }
        env="night"
        blur={1.2}
        cam={FRIDGE}
      >
        {(r) => <Tag at={r(334.0)} x={1400} y={880} text="Still open." bg={GREEN} color={PAPER} size={56} />}
      </S>

      {/* ================= 6. YEARS 1–2 ================= */}
      <S
        start={336.7}
        end={351.7}
        name="6 Year 1 Jun"
        set={<Lot kind="brewery"><FoodTruck3D p={[0, 0, -2]} paint="mustard" lights /></Lot>}
        env="night"
        cam={TRUCK_CLOSE}
        cast={(r) => (
          <>
            <Cook expr="happy" x={-1.3} />
            <Toon who="jun" x={0.2} z={-1.75} y={0.2} expr="happy" enterAt={r(339.6)} seed={3} />
          </>
        )}
      >
        {(r) => (
          <>
            <Tag at={r(337.8)} x={420} y={170} text="45 / day" bg={GREEN} color={PAPER} size={56} />
            <Tag at={r(339.8)} x={1450} y={160} text="Jun · part time" bg={PAPER} size={46} />
            <Tag at={r(342.0)} x={420} y={290} text="$4,400 / month" bg={PAPER} size={48} rotate={2} />
            <Tag at={r(344.7)} x={420} y={410} text="60 hrs/week" bg={PAPER} size={46} />
            <Tag at={r(346.3)} x={420} y={530} text="≈ $17/hr" size={56} rotate={-2} />
            <Tag at={r(348.7)} x={420} y={650} text="Same as the old job" bg={PAPER} size={42} rotate={2} />
            <Kinetic y={820} size={84} lines={[{ at: r(350.3), text: "But it's yours." }]} />
          </>
        )}
      </S>

      <S
        start={351.7}
        end={362.3}
        name="6 Festival"
        set={
          <Lot kind="festival">
            <FoodTruck3D p={[0, 0, -2]} paint="mustard" lights />
            <Generator p={[-4.2, 0, -1.6]} deadAt={sec(352.2 - 351.7)} />
          </Lot>
        }
        env="night"
        cam={{ p: [-2.5, 2.6, 11], l: [-1.2, 1.8, -2], fov: 32, to: { p: [-1.5, 2.5, 9.5], l: [-1, 1.8, -2] } }}
        cast={(r) => (
          <>
            <Cook expr="shocked" />
            <Toon who="jun" x={-4.0} z={0.2} face={0.3} expr="worried" exprAt={[{ at: r(354.2), expr: "happy" }]} holds="wrench" seed={3} />
          </>
        )}
      >
        {(r) => (
          <>
            <Tag at={r(352.8)} x={480} y={170} text="Generator dies" bg={RED} color={PAPER} size={52} exitAt={r(357)} />
            <Tag at={r(354.5)} x={1450} y={170} text="New one: $1,100" size={54} />
            <Tag at={r(357.1)} x={1450} y={290} text="Paid from profit" bg={GREEN} color={PAPER} size={52} rotate={3} />
            <LockBox at={r(358.8)} x={240} y={420} label="SPARE TIRE" amount={4000} amountFrom={800} countAt={r(360.3)} scale={0.8} note="stays closed" />
          </>
        )}
      </S>

      <S start={362.3} end={374.5} name="6 Honest">
        {(r) => (
          <TextCard
            lines={[
              { at: r(362.5), text: "This works for some people. Not everyone." },
              { at: r(365.4), text: "Many food trucks close in their first few years." },
              { at: r(369.0), text: "Spots, weather and costs decide most of it." },
            ]}
          />
        )}
      </S>

      <S
        start={374.5}
        end={385.0}
        name="6 Year 2 line"
        set={<Lot kind="brewery"><FoodTruck3D p={[0, 0, -2]} paint="mustard" lights /></Lot>}
        env="night"
        cam={{ p: [7.5, 2.8, 12], l: [1.2, 1.8, -1], fov: 32, to: { p: [6.5, 2.7, 10.8], l: [1.2, 1.8, -1] } }}
        cast={(r) => (
          <>
            <Cook expr="tired" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Toon
                key={i}
                who={["stranger1", "stranger2", "stranger3", "stranger4", "stranger1", "stranger3"][i]}
                x={0.4 + i * 0.85}
                z={0.9 + i * 0.35}
                face={PI - 0.6}
                seed={i + 11}
                exitAt={i >= 4 ? r(381.4) + i * 4 : undefined}
              />
            ))}
          </>
        )}
      >
        {(r) => (
          <>
            <Tag at={r(378.4)} x={480} y={170} text="Fridays: sold out" bg={PAPER} size={48} />
            <Tag at={r(381.2)} x={480} y={290} text="30 people leave hungry" bg={RED} color={PAPER} size={50} rotate={2} />
            <Tag at={r(383.5)} x={480} y={410} text="Every week." bg={PAPER} size={46} />
          </>
        )}
      </S>

      <S start={385.0} end={401.4} name="6 Two paths" set={<BackOffice safeLabel="SPARE TIRE" />} env="night" cam={OFFICE_DIM} dim={0.55}>
        {(r) => (
          <TwoPaths
            at={r(385.1)}
            bAt={r(390.9)}
            a={{ title: "Second truck", lines: ["$28,000 loan", "Jun runs it", "People already waiting"] }}
            b={{ title: "One truck, +$1", lines: ["Raise prices a dollar", "Safer", "Slower"] }}
            pick="A"
            pickAt={r(399.7)}
          />
        )}
      </S>

      {/* ================= 7. YEAR 3 — THE CRISIS ================= */}
      <S
        start={401.4}
        end={412.7}
        name="7 New rule"
        set={<StreetFront state="open" name="CITY HALL" washers={false} signColor="#9aa4ae" />}
        env="cold"
        dim={0.45}
        cam={{ p: [0, 2.6, 12.5], l: [0, 2.7, -2], fov: 32, to: { p: [0, 2.6, 11], l: [0, 2.7, -2] } }}
      >
        {(r) => (
          <>
            <Letter at={r(403.6)} x={250} y={140} from="CITY PERMITS OFFICE" title="No food trucks within 300 ft of a restaurant downtown" stamp="NEW RULE" stampAt={r(405.6)} />
            <Tag at={r(409.0)} x={1400} y={420} text="2 best weekday spots — gone" bg={RED} color={PAPER} size={54} />
          </>
        )}
      </S>

      <S
        start={412.7}
        end={422.3}
        name="7 Engine"
        set={<Lot kind="roadside"><FoodTruck3D p={[0, 0, -2]} paint="mustard" shutter={0} steam /></Lot>}
        env="day"
        cam={{ p: [6.5, 2.2, 9], l: [1.5, 1.6, -2], fov: 32, to: { p: [5.5, 2.0, 7.5], l: [1.8, 1.6, -2] } }}
        cast={(r) => <Toon who="youTruck" x={4.6} z={0.4} face={-0.9} expr="shocked" exprAt={[{ at: r(418), expr: "worried" }]} armAt={[{ at: r(414), arm: "think" }]} />}
      >
        {(r) => (
          <>
            <Tag at={r(412.9)} x={500} y={170} text="Truck 1: engine fails" bg={RED} color={PAPER} size={54} />
            <Tag at={r(416.2)} x={500} y={290} text="Repair: $4,600" size={54} rotate={2} />
            <Tag at={r(418.0)} x={500} y={410} text="Beef +20%" bg={PAPER} size={50} />
          </>
        )}
      </S>

      <S start={422.3} end={433.0} name="7 Cash line" set={<BackOffice safeLabel="SPARE TIRE" />} env="night" cam={OFFICE_DIM} dim={0.6}>
        {(r) => (
          <>
            <Card at={r(422.5)} x={140} y={120} w={1640} h={760} rotate={-0.5}>
              <div style={{ fontWeight: 700, fontSize: 52 }}>That month · both trucks</div>
            </Card>
            <CashLine at={r(423.2)} x={260} y={300} w={1400} h={460} points={[3, 4, 2, 1, -1, -2, -2.7]} min={-4} max={5} drawDur={sec(5.5)} />
            <Tag at={r(423.6)} x={600} y={240} text="IN $14,800" bg={GREEN} color={PAPER} size={50} />
            <Tag at={r(426.0)} x={1100} y={240} text="OUT $17,500" bg={RED} color={PAPER} size={50} rotate={2} />
            <Tag at={r(429.2)} x={1500} y={800} text="–$2,700" bg={RED} color={PAPER} size={72} />
          </>
        )}
      </S>

      <S start={433.0} end={445.3} name="7 Spot pie" set={<BackOffice safeLabel="SPARE TIRE" />} env="night" cam={OFFICE_DIM} dim={0.6}>
        {(r) => <SpotPie r={r} />}
      </S>

      <S
        start={445.3}
        end={457.2}
        name="7 Sunday check"
        set={<TruckInterior />}
        env="night"
        dim={0.45}
        cam={{ p: [0, 2.4, 4.5], l: [0, 2.2, -2], fov: 34, to: { p: [0, 2.4, 3.8], l: [0, 2.2, -2] } }}
      >
        {(r) => (
          <>
            <HandList
              at={r(445.3)}
              x={160}
              y={160}
              w={900}
              title="Sunday check"
              lines={[
                { at: r(445.6), text: "Beef price: caught early", color: RED },
                { at: r(448.5), text: "→ new supplier", color: GREEN },
                { at: r(450.2), text: "→ combo +75¢", color: GREEN },
              ]}
            />
            <Tag at={r(453.7)} x={1450} y={640} text="Big Lou complains." bg={PAPER} size={46} />
            <Tag at={r(455.1)} x={1450} y={760} text="Still orders 14." size={52} rotate={3} />
          </>
        )}
      </S>

      <S start={457.2} end={465.4} name="7 Spare tire opens" set={<BackOffice safeLabel="SPARE TIRE" safeOpen={sec(461.3 - 457.2)} />} env="night" cam={SAFE} dim={0.3}>
        {(r) => (
          <>
            <LockBox at={r(457.3)} x={710} y={180} label="SPARE TIRE" amount={9500} amountFrom={4000} countAt={r(458.2)} openAt={r(461.3)} scale={1.15} />
            <Tag at={r(463.4)} x={960} y={920} text="Engine fixed in cash" bg={GREEN} color={PAPER} size={56} />
          </>
        )}
      </S>

      <S start={465.4} end={481.6} name="7 Other timeline">
        {(r) => <OtherTimeline r={r} dur={sec(481.6 - 465.4)} />}
      </S>

      {/* ================= 8. YEARS 4–7 ================= */}
      <S
        start={481.6}
        end={495.2}
        name="8 Systems"
        set={<Lot kind="brewery"><FoodTruck3D p={[0, 0, -2]} paint="mustard" lights /></Lot>}
        env="night"
        dim={0.35}
        cam={{ p: [3, 2.4, 9], l: [0, 1.8, -1], fov: 32, to: { p: [2.4, 2.3, 8], l: [0, 1.8, -1] } }}
        cast={(r) => (
          <>
            <Toon who="youTruck" x={2.0} z={1.0} face={-0.5} expr="neutral" exprAt={[{ at: r(493.5), expr: "happy" }]} holds="keys" />
            <Toon who="jun" x={4.0} z={1.0} face={-0.9} expr="neutral" exprAt={[{ at: r(493.8), expr: "happy" }]} nods={[r(494)]} seed={3} />
          </>
        )}
      >
        {(r) => (
          <HandList
            at={r(482.4)}
            x={120}
            y={140}
            w={860}
            paper="notebook"
            title="Systems"
            lines={[
              { at: r(484.8), text: "• Recipe cards: weights + photos" },
              { at: r(489.1), text: "• A prep sheet per truck" },
              { at: r(490.9), text: "• 1 supplier, prices locked 6 mo" },
              { at: r(493.0), text: "• A manager: Jun", color: GREEN },
            ]}
          />
        )}
      </S>

      <S
        start={495.2}
        end={508.9}
        name="8 Burger shop"
        set={<StreetFront state="open" name="STREET BURGERS" washers={false} signColor="#c94a3d" />}
        env="day"
        cam={{ p: [0, 2.6, 12.5], l: [0, 2.4, -2], fov: 32, to: { p: [0.4, 2.5, 11], l: [0.3, 2.4, -2] } }}
        cast={(r) => <Toon who="youTruck" x={2.6} z={1.6} face={-0.3} expr="happy" exprAt={[{ at: r(505.2), expr: "worried" }]} />}
      >
        {(r) => (
          <>
            <Tag at={r(497.0)} x={500} y={170} text="A small burger shop" bg={PAPER} size={50} />
            <Tag at={r(500.3)} x={500} y={290} text="Real walls. Real tables." bg={PAPER} size={44} rotate={2} />
            <Tag at={r(503.1)} x={500} y={410} text="But walls don't move." bg={colors.mustard} size={46} />
            <Tag at={r(504.9)} x={1450} y={170} text="Rent: $4,200 / month" bg={RED} color={PAPER} size={50} />
          </>
        )}
      </S>

      <S
        start={508.9}
        end={519.5}
        name="8 Shop closed"
        set={<StreetFront state="closed" name="STREET BURGERS" washers={false} signColor="#c94a3d" flyers />}
        env="dim"
        desaturate
        cam={{ p: [0, 2.6, 12], l: [0, 2.4, -2], fov: 32, to: { p: [0, 2.5, 10.5], l: [0, 2.4, -2] } }}
      >
        {(r) => (
          <>
            <Rain />
            <Tag at={r(509.2)} x={960} y={170} text="Rainy days: the truck moves. The shop sits." bg={PAPER} size={44} />
            <Tag at={r(514.2)} x={960} y={300} text="Closed after 11 months" bg={PAPER} size={50} rotate={2} />
            <Tag at={r(516.8)} x={960} y={430} text="–$16,000" bg={RED} color={PAPER} size={70} />
          </>
        )}
      </S>

      <S
        start={519.5}
        end={528.5}
        name="8 Fifth rule"
        set={<Lot kind="office"><FoodTruck3D p={[0, 0, -2]} paint="mustard" /></Lot>}
        env="warm"
        dim={0.5}
        cam={TRUCK_WIDE}
      >
        {(r) => (
          <>
            <Tag at={r(521.0)} x={960} y={200} text="Warning sign #5:" bg={PAPER} size={50} />
            <Kinetic y={330} size={84} lines={[{ at: r(524.4), text: "The truck is the shop." }, { at: r(526.1), text: "Don't buy walls you can't move.", color: colors.mustard }]} />
          </>
        )}
      </S>

      <S
        start={528.5}
        end={535.8}
        name="8 Year 6 fleet"
        set={
          <Lot kind="festival">
            <FoodTruck3D p={[-7.4, 0, -3.2]} rotY={0.25} paint="teal" lights label="STREET BURGERS 2" />
            <FoodTruck3D p={[0, 0, -2]} paint="mustard" lights />
            <FoodTruck3D p={[7.4, 0, -3.2]} rotY={-0.25} paint="red" lights label="STREET BURGERS 3" />
          </Lot>
        }
        env="night"
        cam={{ p: [0, 4, 19], l: [0, 1.8, -2], fov: 34, to: { p: [0, 3.6, 16], l: [0, 1.8, -2] } }}
      >
        {(r) => (
          <>
            <Tag at={r(529.8)} x={960} y={150} text="3 trucks + catering" bg={GREEN} color={PAPER} size={60} />
            <Tag at={r(532.4)} x={960} y={280} text="Offices on weekdays · weddings on weekends" bg={PAPER} size={42} rotate={2} />
          </>
        )}
      </S>

      <S
        start={535.8}
        end={546.7}
        name="8 Year 7 brewery"
        set={<Lot kind="brewery"><FoodTruck3D p={[0, 0, -2]} paint="mustard" lights /></Lot>}
        env="night"
        cam={TRUCK_CLOSE}
        cast={(r) => (
          <>
            <Cook who="youLate" expr="happy" x={-1.2} nods={[r(540), r(544)]} />
            <Toon who="jun" x={0.3} z={-1.75} y={0.2} expr="happy" seed={3} />
          </>
        )}
      >
        {(r) => <>
            <Tag at={r(537.3)} x={1450} y={170} text="Friday night. Truck 1." bg={PAPER} size={48} />
            <Tag at={r(543.1)} x={1450} y={290} text="Still your favorite shift" bg={GREEN} color={PAPER} size={44} rotate={2} />
          </>}
      </S>

      {/* ================= 9. REVEAL ================= */}
      <S
        start={546.7}
        end={571.9}
        name="9 Reveal"
        set={<Lot kind="brewery"><FoodTruck3D p={[0, 0, -2]} paint="mustard" lights /></Lot>}
        env="night"
        dim={0.6}
        cam={{ p: [0, 2.6, 12], l: [0, 2, -2], fov: 32, to: { p: [0, 2.5, 10.5], l: [0, 2, -2] } }}
      >
        {(r) => <RevealTable r={r} />}
      </S>

      <S
        start={571.9}
        end={575.6}
        name="9 Nobody saw 1"
        set={<Lot kind="office"><FoodTruck3D p={[0, 0, -2]} paint="mustard" /></Lot>}
        env="dim"
        desaturate
        cam={TRUCK_CLOSE}
        cast={() => <Cook expr="sad" />}
      >
        {(r) => (
          <>
            <Rain />
            <Tag at={r(572.0)} x={960} y={170} text="The $268 month" bg={PAPER} size={60} />
          </>
        )}
      </S>

      <S
        start={575.6}
        end={577.2}
        name="9 Nobody saw 2"
        set={<StreetFront state="closed" name="STREET BURGERS" washers={false} signColor="#c94a3d" flyers />}
        env="dim"
        desaturate
        cam={{ p: [0, 2.6, 11], l: [0, 2.4, -2], fov: 32 }}
      >
        {(r) => <Tag at={r(575.7)} x={960} y={170} text="The shop you closed" bg={PAPER} size={60} />}
      </S>

      <S start={577.2} end={579.7} name="9 Nobody saw 3" set={<BackOffice safeLabel="SPARE TIRE" />} env="night" desaturate cam={OFFICE_DIM} dim={0.3}>
        {(r) => <Tag at={r(577.3)} x={960} y={170} text="The –$2,700 month" bg={RED} color={PAPER} size={60} />}
      </S>

      <S
        start={579.7}
        end={582.6}
        name="9 Nobody saw 4"
        set={<Lot kind="brewery"><FoodTruck3D p={[0, 0, -2]} paint="mustard" lights /></Lot>}
        env="night"
        desaturate
        cam={TRUCK_CLOSE}
        cast={() => <Cook expr="tired" />}
      >
        {(r) => <Tag at={r(579.8)} x={960} y={170} text="The year you earned less" bg={PAPER} size={56} />}
      </S>

      <S
        start={582.6}
        end={592.7}
        name="9 Dad comes"
        set={<Lot kind="brewery"><FoodTruck3D p={[0, 0, -2]} paint="mustard" lights /></Lot>}
        env="night"
        cam={{ p: [4.8, 2.3, 9.5], l: [0, 1.8, -1], fov: 32, to: { p: [3.4, 2.2, 7.6], l: [-0.2, 1.9, -1] } }}
        cast={(r) => (
          <>
            <Cook who="youLate" expr="neutral" nods={[r(590.8)]} />
            <Toon
              who="dad"
              x={5.2}
              z={1.4}
              face={PI - 0.6}
              expr="neutral"
              walk={{ to: 0.4, toZ: 0.9, from: r(583.0), until: r(587.4) }}
              armAt={[{ at: r(588.3), arm: "point" }, { at: r(590.6), arm: "down" }]}
            />
          </>
        )}
      >
        {(r) => (
          <>
            <Tag at={r(584.1)} x={500} y={170} text="Work jacket. Auto shop logo." bg={PAPER} size={46} />
            <Tag at={r(586.9)} x={500} y={290} text="Your dad." bg={colors.mustard} size={54} rotate={2} />
          </>
        )}
      </S>

      <S
        start={592.7}
        end={603.6}
        name="9 Dad eats"
        set={<Lot kind="brewery" />}
        env="night"
        blur={4.5}
        cam={{ p: [-5.0, 2.4, 10.5], l: [-6.4, 1.3, 2.9], fov: 30, to: { p: [-5.4, 2.2, 9.2], l: [-6.4, 1.3, 2.9] } }}
        cast={(r) => (
          <>
            <Toon who="dad" x={-6.5} z={2.8} y={-0.35} sit face={0.15} expr="neutral" holds="burger" exprAt={[{ at: r(600.8), expr: "happy" }]} nods={[r(600.8)]} />
          </>
        )}
      >
        {(r) => <Tag at={r(600.8)} x={1300} y={170} text="He nods. Just once." bg={PAPER} size={50} />}
      </S>

      <S
        start={603.6}
        end={609.2}
        name="9 Fryer"
        set={<TruckInterior />}
        env="night"
        cam={{ p: [-1.2, 2.4, 2.2], l: [-2.6, 1.3, -1.3], fov: 32, to: { p: [-1.6, 2.2, 1.4], l: [-2.6, 1.3, -1.3] } }}
      >
        {(r) => <Tag at={r(606.5)} x={1450} y={180} text="Still dented. Still working." bg={PAPER} size={46} />}
      </S>

      <S
        start={609.2}
        end={620.9}
        name="9 Ticket"
        set={<TruckInterior />}
        env="night"
        dim={0.3}
        cam={{ p: [0, 3.3, 1.0], l: [0, 3.5, -2.1], fov: 30, to: { p: [0, 3.4, 0.2], l: [0, 3.55, -2.1] } }}
      >
        {(r) => (
          <>
          <Tag at={r(612.5)} x={960} y={150} text="5 lines · Grace's handwriting on top" bg={PAPER} size={44} />
          <Kinetic
            y={560}
            size={84}
            lines={[
              { at: r(616.3), text: "Know your plate." },
              { at: r(617.5), text: "Guard your spots.", color: colors.mustard },
              { at: r(619.2), text: "Build the regulars." },
            ]}
          />
          </>
        )}
      </S>

      <S
        start={620.9}
        end={626.0}
        name="9 Shutter"
        set={<TruckInterior shutterDownAt={sec(621.6 - 620.9)} />}
        env="night"
        cam={{ p: [-0.4, 2.6, 5.2], l: [0, 2.3, -2], fov: 34, to: { p: [-0.3, 2.6, 4.4], l: [0, 2.3, -2] } }}
        cast={() => <Toon who="youLate" x={1.1} z={-0.7} face={PI + 0.3} expr="happy" />}
      >
        {(r) => <Tag at={r(622.6)} x={960} y={880} text="“Are you still open?”" bg={PAPER} size={50} />}
      </S>

      <S start={626.0} end={636.6} name="10 Disclaimer">
        {(r) => (
          <TextCard
            lines={[
              { at: r(626.2), text: "Everything in this story is illustrative." },
              { at: r(629.1), text: "Food truck costs, permits and rules vary by city." },
              { at: r(633.3), text: "Do your own research. Talk to an accountant." },
            ]}
          />
        )}
      </S>

      <S
        start={636.6}
        end={643.0}
        name="10 Question"
        set={<Lot kind="brewery"><FoodTruck3D p={[0, 0, -2]} paint="mustard" lights shutter={0} /></Lot>}
        env="night"
        dim={0.5}
        cam={{ p: [0, 2.8, 16], l: [0, 2.6, -2], fov: 32, to: { p: [0, 2.6, 12.5], l: [0, 2.5, -2] } }}
      >
        {(r) => (
          <>
            <Kinetic y={300} size={76} lines={[{ at: r(637.9), text: "If you had $8,000 and a truck," }, { at: r(639.4), text: "what would you sell?", color: colors.mustard }]} />
            <Tag at={r(641.4)} x={960} y={760} text="Tell me in the comments ↓" bg={PAPER} size={56} />
          </>
        )}
      </S>

      <S
        start={643.0}
        end={EP02_SECONDS}
        name="10 Next episode"
        set={<Lot kind="roadside" />}
        env="night"
        dim={0.55}
        cam={{ p: [0, 2.6, 12.5], l: [0, 2.2, -2], fov: 32, to: { p: [-1, 2.8, 14], l: [0, 2.2, -2] } }}
      >
        {(r) => (
          <>
            <SubscribeCTA at={r(643.0)} dur={sec(2.1)} text="New story every episode." />
            <Card at={r(643.1)} x={460} y={220} w={1000} rotate={-1}>
              <div style={{ fontWeight: 700, fontSize: 40, color: RED }}>NEXT EPISODE</div>
              <div style={{ fontWeight: 700, fontSize: 58, marginTop: 12 }}>POV: You Take Over a Failing Roadside Motel With $6,000 in the Bank</div>
            </Card>
          </>
        )}
      </S>

      <YearTrack
        hideFrom={626.0}
        marks={[
          { at: 0, text: "YEAR 0" },
          { at: 269.7, text: "YEAR 0", sub: "DAY 1" },
          { at: 273.5, text: "YEAR 0", sub: "DAY 4" },
          { at: 277.0, text: "YEAR 0", sub: "DAY 30" },
          { at: 307.3, text: "YEAR 0", sub: "DAY 51" },
          { at: 316.3, text: "YEAR 0", sub: "DAY 90" },
          { at: 329.3, text: "YEAR 0", sub: "MONTH 6" },
          { at: 336.7, text: "YEAR 1" },
          { at: 374.5, text: "YEAR 2" },
          { at: 401.4, text: "YEAR 3", sub: "APRIL" },
          { at: 481.6, text: "YEAR 4" },
          { at: 495.2, text: "YEAR 5" },
          { at: 528.5, text: "YEAR 6" },
          { at: 535.8, text: "YEAR 7" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- episode-specific pieces ---------- */

const FromTo: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [from, from + 6, to - 6, to], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (frame < from || frame > to) return null;
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

const slideIn = (frame: number, at: number) => interpolate(frame, [at, at + 8], [-40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/** Simple diagonal rain streaks. */
const Rain: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", background: "rgba(30,40,60,0.18)" }}>
      {[...Array(90)].map((_, i) => {
        const k = i * 7.13;
        const x = ((Math.sin(k) * 0.5 + 0.5) * 2100 + frame * 6) % 2100 - 100;
        const y = (((Math.cos(k * 1.7) * 0.5 + 0.5) * 1300 + frame * 38 + i * 13) % 1300) - 120;
        return (
          <div
            key={i}
            style={{ position: "absolute", left: x, top: y, width: 3, height: 70, background: "rgba(220,230,245,0.55)", rotate: "12deg", borderRadius: 2 }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const ComparisonSheet: React.FC<{ r: Rel }> = ({ r }) => {
  const frame = useCurrentFrame();
  const rows = [
    { at: r(42.6), name: "Rent a restaurant", cost: "$40,000+", note: "minimum", strike: r(45.2) },
    { at: r(45.9), name: "Market stall", cost: "cheap", note: "2 days/wk · market takes 20%", strike: r(52.4) },
    { at: r(53.3), name: "Catering from home", cost: "—", note: "not legal without a licensed kitchen", strike: r(56.8) },
    { at: r(57.5), name: "Food truck", cost: "$100,000+", note: "new… or an old van at auction", win: r(73.7), costAt: r(63.8) },
  ];
  return (
    <Card at={r(38.0)} x={110} y={130} w={1460} rotate={-1}>
      <div style={{ fontWeight: 700, fontSize: 54, marginBottom: 14 }}>$8,000. Four ways to cook for yourself.</div>
      {rows.map((row) => {
        const won = row.win !== undefined && frame >= row.win;
        const struck = row.strike !== undefined && frame >= row.strike;
        const cost = row.costAt !== undefined && frame >= row.costAt ? "$3,900" : row.cost;
        return (
          <div
            key={row.name}
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 44,
              padding: "10px 12px",
              opacity: frame >= row.at ? 1 : 0,
              translate: `${slideIn(frame, row.at)}px 0`,
              background: won ? "#ffe08a" : "transparent",
              borderRadius: 10,
              color: struck ? "#9a8f80" : colors.ink,
              textDecoration: struck ? "line-through" : undefined,
              position: "relative",
            }}
          >
            <span style={{ width: 500, fontWeight: 700 }}>{row.name}</span>
            <span style={{ width: 260, fontWeight: 700, color: row.costAt !== undefined && frame >= row.costAt ? GREEN : undefined }}>{cost}</span>
            <span style={{ fontFamily: fonts.hand, fontSize: 40 }}>{row.note}</span>
            {won ? <span style={{ position: "absolute", right: 10, fontSize: 70, color: GREEN, fontWeight: 700 }}>✓</span> : null}
          </div>
        );
      })}
    </Card>
  );
};

const BudgetList: React.FC<{ r: Rel }> = ({ r }) => {
  const frame = useCurrentFrame();
  const items = [
    { at: r(124.1), label: "The van", value: 3900 },
    { at: r(126.0), label: "Grill, fridge, sinks, fryer", value: 1600 },
    { at: r(130.8), label: "Permits, inspection, kitchen", value: 900 },
    { at: r(136.0), label: "Paint + menu board", value: 300 },
    { at: r(138.2), label: "First food + packaging", value: 500 },
  ];
  const shown = items.filter((i) => frame >= i.at);
  const total = shown.reduce((s, i) => s + i.value, 0);
  return (
    <Card at={r(120.4)} x={110} y={110} w={980} rotate={-1}>
      <div style={{ fontWeight: 700, fontSize: 56, marginBottom: 12 }}>Budget: $8,000</div>
      {items.map((i) => (
        <div
          key={i.label}
          style={{ display: "flex", justifyContent: "space-between", fontSize: 44, padding: "6px 0", opacity: frame >= i.at ? 1 : 0, translate: `${slideIn(frame, i.at)}px 0` }}
        >
          <span>{i.label}</span>
          <span style={{ fontWeight: 700 }}>${i.value.toLocaleString("en-US")}</span>
        </div>
      ))}
      <div style={{ borderTop: `4px solid ${colors.ink}`, marginTop: 10, paddingTop: 10, display: "flex", justifyContent: "space-between", fontSize: 52, fontWeight: 700 }}>
        <span>Spent</span>
        <span>${total.toLocaleString("en-US")}</span>
      </div>
      <div style={{ fontSize: 46, fontWeight: 700, color: GREEN, marginTop: 6, opacity: frame >= r(142.8) ? 1 : 0 }}>Last $800: don't touch →</div>
    </Card>
  );
};

const PlateCost: React.FC<{ r: Rel }> = ({ r }) => {
  const frame = useCurrentFrame();
  const items = [
    { at: r(174.4), label: "Beef patty", value: 1.6 },
    { at: r(177.1), label: "Bun", value: 0.45 },
    { at: r(177.6), label: "Cheese", value: 0.3 },
    { at: r(178.1), label: "Fries", value: 0.5 },
    { at: r(178.6), label: "Sauce + veg", value: 0.35 },
    { at: r(179.3), label: "Box, napkins", value: 0.5 },
    { at: r(180.9), label: "Thrown away at night", value: 0.2 },
  ];
  const pct = interpolate(frame, [r(187.0), r(187.0) + 20], [0, 32.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Card at={r(171.9)} x={160} y={70} w={760} rotate={-1.5} bg="#fbf8f1">
        <div style={{ fontWeight: 700, fontSize: 50, marginBottom: 6 }}>1 · PLATE COST</div>
        <div style={{ fontFamily: fonts.hand, fontSize: 38, marginBottom: 8 }}>one $12 combo</div>
        {items.map((i) => (
          <div key={i.label} style={{ display: "flex", justifyContent: "space-between", fontSize: 40, padding: "3px 0", opacity: frame >= i.at ? 1 : 0, translate: `${slideIn(frame, i.at)}px 0`, borderBottom: "2px dashed #d8d0c0" }}>
            <span>{i.label}</span>
            <span style={{ fontWeight: 700 }}>${i.value.toFixed(2)}</span>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 50, fontWeight: 700, marginTop: 10, opacity: frame >= r(183.2) ? 1 : 0 }}>
          <span>Total</span>
          <span>$3.90</span>
        </div>
      </Card>
      <Tag at={r(185.7)} x={1300} y={230} text="Price: $12" bg={PAPER} size={64} />
      {frame >= r(187.0) ? (
        <div style={{ position: "absolute", left: 1080, top: 340, width: 440, textAlign: "center", fontFamily: fonts.ui, fontWeight: 700, fontSize: 190, color: GREEN, WebkitTextStroke: `6px ${colors.ink}`, paintOrder: "stroke fill" }}>
          {Math.round(pct)}%
        </div>
      ) : null}
      <Tag at={r(188.9)} x={1300} y={700} text="Above 35% = cooking for free" bg={RED} color={PAPER} size={46} rotate={2} />
    </AbsoluteFill>
  );
};

const BreakEven: React.FC<{ r: Rel }> = ({ r }) => (
  <AbsoluteFill>
    <Card at={r(192.7)} x={160} y={90} w={1600} h={900} rotate={-0.5}>
      <div style={{ fontWeight: 700, fontSize: 54 }}>2 · BREAK-EVEN</div>
      <div style={{ display: "flex", gap: 40, marginTop: 10 }}>
        <Tag at={r(194.2)} x={420} y={50} text="Kitchen · insurance · permits · propane · fees" bg={PAPER} size={36} rotate={0} exitAt={r(197.9)} />
        <Tag at={r(198.1)} x={300} y={50} text="Fixed: ≈ $2,000 / month" bg={PAPER} size={44} rotate={0} />
        <Tag at={r(200.0)} x={920} y={50} text="Each combo keeps $8.10" bg={GREEN} color={PAPER} size={44} rotate={0} />
      </div>
      <div style={{ height: 100 }} />
    </Card>
    <MeterBar at={r(202.1)} x={240} y={440} w={1440} value={11} max={40} target={11} targetLabel="11/day = $0" label="Just to stay open" fillColor={colors.mustard} />
    <MeterBar at={r(210.3)} x={240} y={680} w={1440} value={27} max={40} target={27} targetLabel="27/day" label="To match the old job ($2,800/mo)" />
    <Tag at={r(212.1)} x={1250} y={950} text="Below that: paying to be your own boss" bg={RED} color={PAPER} size={44} />
  </AbsoluteFill>
);

const SpotPie: React.FC<{ r: Rel }> = ({ r }) => {
  const frame = useCurrentFrame();
  const lostAt = r(439.9);
  const spots = [
    { label: "Brewery", v: 14, c: colors.mustard },
    { label: "Downtown A", v: 11, c: "#7d8c99", lost: true },
    { label: "Hospital", v: 10, c: "#3b6ea5" },
    { label: "Office park", v: 10, c: "#5aa0c8" },
    { label: "Downtown B", v: 9, c: "#9aa4ae", lost: true },
    { label: "College", v: 9, c: "#9a6bb0" },
    { label: "Big Lou's site", v: 9, c: "#c96a2a" },
    { label: "Market", v: 8, c: GREEN },
    { label: "Festivals", v: 8, c: RED },
    { label: "Catering", v: 12, c: "#e8b04a" },
  ];
  const grow = interpolate(frame, [r(433.4), r(433.4) + 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  let acc = 0;
  const R = 230;
  const arcs = spots.map((sp) => {
    const a0 = (acc / 100) * Math.PI * 2 * grow - Math.PI / 2;
    acc += sp.v;
    const a1 = (acc / 100) * Math.PI * 2 * grow - Math.PI / 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const d = `M0 0 L${R * Math.cos(a0)} ${R * Math.sin(a0)} A${R} ${R} 0 ${large} 1 ${R * Math.cos(a1)} ${R * Math.sin(a1)} Z`;
    return { ...sp, d };
  });
  const lost = frame >= lostAt;
  return (
    <AbsoluteFill>
      <Card at={r(433.2)} x={140} y={110} w={1640} h={840} rotate={-0.5}>
        <div style={{ fontWeight: 700, fontSize: 52 }}>Sales by spot</div>
        <div style={{ display: "flex", alignItems: "center", gap: 80, marginTop: 10 }}>
          <svg width={540} height={540} viewBox="-260 -260 520 520">
            {arcs.map((a) => (
              <path key={a.label} d={a.d} fill={lost && a.lost ? "#3a3a3a" : a.c} stroke={colors.ink} strokeWidth={6} />
            ))}
          </svg>
          <div>
            {spots.map((sp, i) => (
              <div
                key={sp.label}
                style={{
                  fontSize: 36,
                  display: "flex",
                  gap: 18,
                  alignItems: "center",
                  padding: "2px 0",
                  opacity: frame >= r(437.3) + i * 2 ? 1 : 0,
                  color: lost && sp.lost ? RED : colors.ink,
                  textDecoration: lost && sp.lost ? "line-through" : undefined,
                }}
              >
                <div style={{ width: 30, height: 30, background: sp.c, border: `4px solid ${colors.ink}`, borderRadius: 6 }} />
                <span style={{ width: 340 }}>{sp.label}</span>
                <b>{sp.v}%</b>
              </div>
            ))}
          </div>
        </div>
      </Card>
      <Tag at={r(435.3)} x={1450} y={160} text="No spot > 25%" bg={GREEN} color={PAPER} size={50} />
      <Tag at={r(439.9)} x={700} y={900} text="Lost: 20% of sales" bg={RED} color={PAPER} size={46} rotate={2} />
      <Tag at={r(443.2)} x={1380} y={900} text="Painful. Not fatal." size={50} />
    </AbsoluteFill>
  );
};

const WeekPlan: React.FC<{ r: Rel }> = ({ r }) => {
  const frame = useCurrentFrame();
  const days = [
    { at: r(298.0), d: "MON", s: "Office park" },
    { at: r(299.6), d: "TUE", s: "Hospital" },
    { at: r(301.9), d: "WED", s: "College" },
    { at: r(303.0), d: "THU", s: "Construction site" },
    { at: r(305.1), d: "WEEKENDS", s: "Brewery" },
  ];
  return (
    <Card at={r(297.6)} x={1000} y={200} w={800} rotate={2}>
      <div style={{ fontWeight: 700, fontSize: 48, marginBottom: 8 }}>Same week. Every week.</div>
      {days.map((d) => (
        <div key={d.d} style={{ display: "flex", fontSize: 42, padding: "5px 0", opacity: frame >= d.at ? 1 : 0, translate: `${slideIn(frame, d.at)}px 0` }}>
          <b style={{ width: 260 }}>{d.d}</b>
          <span style={{ fontFamily: fonts.hand, fontSize: 44 }}>{d.s}</span>
        </div>
      ))}
    </Card>
  );
};

const OtherTimeline: React.FC<{ r: Rel; dur: number }> = ({ r, dur }) => (
  <AbsoluteFill>
    <AbsoluteFill style={{ clipPath: "inset(0 50% 0 0)" }}>
      <AbsoluteFill style={{ filter: "grayscale(0.85) brightness(0.85)" }}>
        <Stage3D cam={{ p: [-2.5, 2.4, 11], l: [-1, 1.8, -2], fov: 32, to: { p: [-2.5, 2.3, 10], l: [-1, 1.8, -2] } }} env="dim" dur={dur}>
          <Lot kind="roadside">
            <FoodTruck3D p={[0, 0, -2]} paint="mustard" shutter={0} />
          </Lot>
        </Stage3D>
      </AbsoluteFill>
      <Tag at={r(466.0)} x={480} y={140} text="THE OTHER TIMELINE" bg="#666" color={PAPER} size={46} />
      <Tag at={r(467.5)} x={480} y={320} text="1 great spot · no spare tire" bg={PAPER} size={40} />
      <Tag at={r(471.6)} x={480} y={440} text="Loan payments don't stop" bg={PAPER} size={40} rotate={2} />
      <Tag at={r(474.2)} x={480} y={760} text="REPOSSESSED" bg={RED} color={PAPER} size={64} rotate={-6} />
    </AbsoluteFill>
    <AbsoluteFill style={{ clipPath: "inset(0 0 0 50%)" }}>
      <Stage3D cam={{ p: [2, 2.4, 10], l: [0, 1.9, -2], fov: 32, to: { p: [2, 2.3, 9], l: [0, 1.9, -2] } }} env="night" dur={dur}>
        <Lot kind="brewery">
          <FoodTruck3D p={[0, 0, -2]} paint="mustard" lights />
        </Lot>
        <Toon who="youTruck" x={-0.6} z={-1.75} y={0.2} expr="happy" />
      </Stage3D>
      <Tag at={r(466.4)} x={1440} y={140} text="THIS ONE" bg={GREEN} color={PAPER} size={46} />
      <Tag at={r(476.8)} x={1440} y={760} text="Not in this one." bg={PAPER} size={52} />
      <Tag at={r(478.2)} x={1440} y={880} text="Spare tire refilled in 6 months" bg={GREEN} color={PAPER} size={42} rotate={2} />
    </AbsoluteFill>
    <div style={{ position: "absolute", left: 957, top: 0, bottom: 0, width: 6, background: colors.ink }} />
  </AbsoluteFill>
);

const RevealTable: React.FC<{ r: Rel }> = ({ r }) => {
  const rows = [
    { at: r(546.7), label: "OWNER HOURS", value: "72 → 28/WK" },
    { at: r(551.8), label: "OWNER INCOME", value: "$86,000/YR" },
    { at: r(554.4), label: "HOURLY WAGE", value: "$11 → $59" },
    { at: r(558.9), label: "REVENUE", value: "$680,000/YR" },
    { at: r(564.5), label: "DEBT LEFT", value: "$41,000" },
    { at: r(569.0), label: "YOUR MONEY IN", value: "$8,000" },
  ];
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <FlapBoard label="What nobody saw">
        {rows.map((row) => (
          <div key={row.label} style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ width: 360, fontFamily: fonts.ui, fontWeight: 700, fontSize: 38, color: colors.flapText, textAlign: "right" }}>{row.label}</div>
            <SplitFlapRow text={row.value} cells={12} at={row.at} cellW={66} cellH={92} />
          </div>
        ))}
      </FlapBoard>
      <Banner at={r(547.0)} text="Illustrative, not typical." dur={sec(24.5)} y={985} />
    </AbsoluteFill>
  );
};

/** Keep the fryer helper referenced for the fryer close-up set. */
export const _ep02 = { Fryer3D };
