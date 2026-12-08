import React from "react";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { fonts, sec } from "../lib/theme";
import { Doll, DollProps, INK } from "../cine/Doll";
import { Calendar, DeskTop, FoodTruck, Glow, K, MapPaper, NotebookPage, Paint, PhoneScreen, PicnicTable, Steam, Ticket } from "../cine/props";
import { Layer, Line, Rel, Scene, Title } from "../cine/Scene";
import {
  ChainKitchenBack,
  CityHall,
  CommissaryBack,
  DinerBack,
  DinerCounter,
  GarageBack,
  KitchenBack,
  KitchenTable,
  LotBack,
  LotFront,
  LotKind,
  PrepTableFront,
  ShopFront,
  Tires,
  TruckInsideBack,
  TruckInsideFront,
} from "../cine/sets";

const EP = "02_Food_Truck";
/** Length of audio/2.wav in seconds. */
export const EP02_STORY_SECONDS = 645.17;

const RED = "#c8372d";
const GREEN = "#2f7d4a";

/* ---------- reusable shot builders ---------- */

type TruckOpts = { paint?: Paint; lights?: boolean; shutter?: number; shutterCloseAt?: number; steam?: boolean; label?: string; cook?: React.ReactNode; x?: number; s?: number };

/** A cook standing in the truck's window (truck-local coordinates). */
const cookIn = (p: Omit<DollProps, "x" | "y" | "scale" | "waistUp"> & { dx?: number }) => <Doll {...p} x={-180 + (p.dx ?? 0)} y={-150} scale={0.62} waistUp />;

const lotLayers = (kind: LotKind, time: "day" | "night" | "dusk" | "rain", truck: TruckOpts | null, people?: React.ReactNode, id: string = kind): Layer[] => [
  { d: 0.35, node: <LotBack kind={kind} time={time} id={id} /> },
  {
    d: 1,
    glow: true,
    node: (
      <g>
        {truck ? (
          <FoodTruck
            id={`${id}-t`}
            x={truck.x ?? 900}
            y={1010}
            s={truck.s ?? 0.95}
            paint={truck.paint ?? "mustard"}
            lights={truck.lights ?? time === "night"}
            shutter={truck.shutter ?? 1}
            shutterCloseAt={truck.shutterCloseAt}
            steam={truck.steam}
            label={truck.label}
            inside={truck.cook}
          />
        ) : null}
        {people}
      </g>
    ),
  },
  { d: 1.4, blur: 12, node: <LotFront kind={kind} /> },
];

const desk = (page: React.ReactNode, night = true): Layer[] => [
  { d: 0.6, node: <DeskTop id="desk" night={night} /> },
  { d: 1, node: <g transform="translate(960 540) scale(0.8) translate(-960 -540)">{page}</g> },
];

const kitchen = (cast: React.ReactNode, calendar: React.ReactNode, table = false): Layer[] => [
  { d: 0.4, node: <KitchenBack calendar={calendar} /> },
  { d: 1, glow: true, node: cast },
  ...(table ? [{ d: 1.15, blur: 2, node: <KitchenTable /> }] : []),
];

const CAL = (props: React.ComponentProps<typeof Calendar>) => <Calendar {...props} />;

/** The "SPARE TIRE" cash tin on the desk. */
const SpareTin: React.FC<{ amount?: string; amountAt?: number; openAt?: number }> = ({ amount, amountAt = 0, openAt }) => {
  const f = useCurrentFrame();
  const lid = openAt !== undefined ? interpolate(f, [openAt, openAt + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const show = f >= amountAt;
  return (
    <g transform="translate(960 640)">
      <ellipse cx={0} cy={230} rx={420} ry={50} fill="rgba(0,0,0,0.35)" />
      <rect x={-380} y={-120} width={760} height={350} rx={30} fill="#5f7f74" {...K} />
      {lid > 0 ? (
        <g>
          <rect x={-330} y={-110} width={660} height={120} fill="#3b2a20" />
          {[...Array(6)].map((_, i) => (
            <rect key={i} x={-300 + i * 100} y={-150 - (i % 2) * 20} width={90} height={60} rx={6} fill="#8fbf7a" {...K} />
          ))}
          <Glow x={0} y={-120} r={400} color="#ffe9a8" op={0.5 * lid} id="tin-glow" />
        </g>
      ) : null}
      <g transform={`translate(0 -120) rotate(${-lid * 70} -380 0)`}>
        <rect x={-400} y={-80} width={800} height={90} rx={28} fill="#6f9384" {...K} />
      </g>
      <rect x={-250} y={20} width={500} height={130} rx={10} fill="#fbf4e2" {...K} transform="rotate(-2)" />
      <text x={0} y={105} textAnchor="middle" fontFamily={fonts.hand} fontSize={84} fill={INK} transform="rotate(-2)">
        SPARE TIRE
      </text>
      {amount && show ? (
        <g transform="translate(250 -10) rotate(8)">
          <rect x={-120} y={-60} width={240} height={110} rx={6} fill="#f6d36b" {...K} />
          <text x={0} y={18} textAnchor="middle" fontFamily={fonts.hand} fontSize={64} fill={INK}>
            {amount}
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** A dead generator with sparks + smoke. */
const Generator: React.FC<{ x: number; y: number; deadAt: number }> = ({ x, y, deadAt }) => {
  const f = useCurrentFrame();
  const dead = f >= deadAt;
  const spark = dead && f < deadAt + 40 && Math.floor(f / 3) % 2 === 0;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-130} y={-180} width={260} height={180} rx={14} fill="#c8372d" {...K} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={-90 + i * 50} y={-140} width={24} height={90} rx={6} fill="#2d2620" />
      ))}
      {spark ? (
        <g>
          <Glow x={60} y={-190} r={160} color="#ffb040" op={0.9} id="gen-spark" />
          <path d="M60 -190 l30 -40 l-10 30 l40 -10 l-50 40 z" fill="#fff2a0" stroke={INK} strokeWidth={3} />
        </g>
      ) : null}
      {dead ? <Steam x={40} y={-200} n={5} color="#55555e" size={50} spread={80} /> : null}
    </g>
  );
};

const Subscribe: React.FC<{ at: number; dur: number; text: string }> = ({ at, dur, text }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 12, at + dur - 10, at + dur], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const done = f > at + 40;
  return (
    <div style={{ position: "absolute", left: 90, bottom: 140, display: "flex", alignItems: "center", gap: 24, opacity: p, translate: `${(1 - p) * -200}px 0` }}>
      <div
        style={{
          background: done ? "#4a4a4a" : RED,
          color: "#fff",
          fontFamily: fonts.ui,
          fontWeight: 700,
          fontSize: 44,
          padding: "12px 32px",
          borderRadius: 12,
          border: `5px solid ${INK}`,
          boxShadow: "0 6px 18px rgba(0,0,0,0.5)",
        }}
      >
        {done ? "SUBSCRIBED ✓" : "SUBSCRIBE"}
      </div>
      <div style={{ fontFamily: fonts.hand, fontSize: 50, color: "#fff7e6", textShadow: "0 3px 10px #000" }}>{text}</div>
    </div>
  );
};

const Small: React.FC<{ at: number; until: number; text: string }> = ({ at, until, text }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 8, until - 8, until], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 112, textAlign: "center", opacity: o, fontFamily: fonts.ui, fontSize: 34, color: "rgba(255,247,230,0.9)", textShadow: "0 2px 6px #000" }}>
      {text}
    </div>
  );
};

/** Split screen: the other timeline (left, gray) vs this one (right). */
const OtherTimeline = (r: Rel): Layer[] => [
  {
    d: 0.35,
    node: (
      <g>
        <defs>
          <clipPath id="ot-left">
            <rect x={-300} y={-200} width={1260} height={1500} />
          </clipPath>
          <clipPath id="ot-right">
            <rect x={960} y={-200} width={1300} height={1500} />
          </clipPath>
          <filter id="ot-gray">
            <feColorMatrix type="saturate" values="0.1" />
          </filter>
        </defs>
        <g clipPath="url(#ot-left)" filter="url(#ot-gray)">
          <LotBack kind="roadside" time="rain" id="otl" />
        </g>
        <g clipPath="url(#ot-right)">
          <LotBack kind="brewery" time="night" id="otr" />
        </g>
      </g>
    ),
  },
  {
    d: 1,
    glow: true,
    node: (
      <g>
        <g clipPath="url(#ot-left)" filter="url(#ot-gray)">
          <FoodTruck id="otl-t" x={420} y={1000} s={0.62} paint="mustard" shutter={0} />
          {/* tow sign */}
          <TowSign at={r(474.2)} />
        </g>
        <g clipPath="url(#ot-right)">
          <FoodTruck id="otr-t" x={1480} y={1000} s={0.62} paint="mustard" lights inside={cookIn({ who: "youTruck", expr: "happy" })} />
          <Doll who="s3" x={1300} y={1060} scale={0.5} view="back" seed={2} />
          <Doll who="s4" x={1700} y={1070} scale={0.52} view="back" seed={5} />
        </g>
        <rect x={954} y={-200} width={12} height={1500} fill="#050407" />
      </g>
    ),
  },
];

const TowSign: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const y = interpolate(f, [at, at + 12], [-400, 560], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g transform={`translate(420 ${y}) rotate(-6)`}>
      <rect x={-230} y={-60} width={460} height={110} rx={8} fill="#fbf4e2" {...K} />
      <text x={0} y={18} textAnchor="middle" fontFamily={fonts.ui} fontWeight={700} fontSize={58} fill={RED}>
        REPOSSESSED
      </text>
    </g>
  );
};

/* ====================================================================== */

export const Ep02Story: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio src={staticFile(`${EP}/audio/2.wav`)} />

      {/* ============ 1. Sunday evening ============ */}
      <Scene
        start={0}
        end={10.5}
        name="Kitchen"
        grade="night"
        fadeFromBlack={24}
        cam={{ from: { x: -120, y: 0, z: 1.06 }, to: { x: 420, y: -60, z: 1.28 } }}
        layers={(r) =>
          kitchen(
            <g>
              <Doll who="mom" x={190} y={1060} scale={0.78} view="back" seed={1} />
              <Doll who="youCook" x={840} y={1080} scale={0.86} view="right" holds="letter" arm="hold" expr="tired" lookAt={[{ at: r(4.4), look: 1 }]} seed={2} />
            </g>,
            <CAL x={1440} y={330} s={0.62} />,
          )
        }
      />

      <Scene start={10.5} end={16.4} name="The letter" grade="warm" cam={{ from: { z: 1.0 }, to: { z: 1.1, y: 20 } }} layers={(r) =>
        desk(
          <NotebookPage
            x={900}
            y={560}
            w={1000}
            h={640}
            rot={-3}
            size={64}
            gap={96}
            title="Dear Manager,"
            titleAt={r(10.6)}
            lines={[
              { at: r(13.4), text: "I'm resigning." },
              { at: r(14.3), text: "My last day is Friday." },
            ]}
          />,
        )
      } />

      <Scene
        start={16.4}
        end={23.1}
        name="Bank app"
        grade="night"
        focus={1.15}
        cam={{ from: { x: 0, z: 1.02 }, to: { x: 60, z: 1.08 } }}
        layers={(r) => [
          { d: 0.4, node: <KitchenBack calendar={<CAL x={1440} y={330} s={0.62} />} /> },
          { d: 1, glow: true, node: <Doll who="youCook" x={620} y={1500} scale={1.45} view="right" expr="neutral" exprAt={[{ at: r(20.8), expr: "worried" }]} look={0.6} /> },
          { d: 1.15, node: <PhoneScreen x={1320} y={560} s={0.95} at={r(20.0)} lines={[{ at: r(20.3), text: "Savings" }, { at: r(20.6), text: "$8,000", big: true, color: GREEN }]} /> },
        ]}
      />

      <Scene
        start={23.1}
        end={28.7}
        name="Tomorrow"
        grade="night"
        fadeToBlack={10}
        cam={{ from: { x: 380, y: -40, z: 1.2 }, to: { x: 300, y: -60, z: 1.32 } }}
        layers={(r) =>
          kitchen(<Doll who="youCook" x={1180} y={1080} scale={0.9} view="front" expr="neutral" exprAt={[{ at: r(26.0), expr: "happy" }]} nods={[r(25.2)]} holds="letter" arm="hold" />, <CAL x={1440} y={330} s={0.62} />)
        }
      >
        {(r) => <Title lines={[{ at: r(26.3), text: "Tomorrow, you start." }]} y={170} size={84} />}
      </Scene>

      {/* ============ 2. The old job + the choice ============ */}
      <Scene
        start={28.7}
        end={37.6}
        name="Chain kitchen"
        grade="warm"
        cam={{ from: { x: -160, z: 1.05 }, to: { x: 160, z: 1.12 } }}
        layers={() => [
          { d: 0.5, node: <ChainKitchenBack /> },
          {
            d: 1,
            glow: true,
            node: (
              <g>
                <Doll who="youCook" x={520} y={1120} scale={0.9} view="back" holds="spatula" arm="hold" />
                <Doll who="jun" x={1500} y={1110} scale={0.85} view="back" seed={4} />
              </g>
            ),
          },
        ]}
      />

      <Scene start={37.6} end={60.7} name="Notebook: options" grade="warm" cam={{ from: { z: 1.0, y: -20 }, to: { z: 1.08, y: 30 } }} layers={(r) =>
        desk(
          <NotebookPage
            x={880}
            y={560}
            w={1340}
            h={760}
            size={50}
            gap={110}
            title="My own food. How?"
            titleAt={r(37.8)}
            lines={[
              { at: r(42.6), text: "Rent a restaurant", right: "$40,000+", strike: r(45.3) },
              { at: r(45.9), text: "Market stall · 2 days a week, they take 20%", strike: r(52.2) },
              { at: r(53.3), text: "Cater from home · not legal here", strike: r(56.8) },
              { at: r(57.5), text: "Food truck · new one", right: "$100,000+" },
            ]}
          />,
        )
      } />

      <Scene
        start={60.7}
        end={68.4}
        name="Auction"
        grade="day"
        cam={{ from: { x: -100, z: 1.02 }, to: { x: 80, z: 1.1 } }}
        layers={(r) =>
          lotLayers(
            "auction",
            "day",
            { paint: "rusty", shutter: 0, x: 1000 },
            <g>
              <Doll who="clerk" x={170} y={1070} scale={0.78} view="right" arm="point" holds="notebook" seed={3} />
              <Doll who="youCook" x={1720} y={1090} scale={0.82} view="left" expr="neutral" exprAt={[{ at: r(63.8), expr: "shocked" }, { at: r(65.4), expr: "happy" }]} />
            </g>,
          )
        }
      >
        {(r) => <Line at={r(63.8)} until={r(68.2)} who="Auctioneer" text="Starting bid: three thousand nine hundred." />}
      </Scene>

      <Scene start={68.4} end={76.0} name="Notebook: truck" grade="warm" cam={{ from: { z: 1.04 }, to: { z: 1.12, x: 60 } }} layers={(r) =>
        desk(
          <NotebookPage
            x={880}
            y={560}
            w={1340}
            h={760}
            size={50}
            gap={110}
            title="My own food. How?"
            lines={[
              { at: -99, text: "Rent a restaurant", right: "$40,000+", strike: -99 },
              { at: -99, text: "Market stall · 2 days a week, they take 20%", strike: -99 },
              { at: -99, text: "Cater from home · not legal here", strike: -99 },
              { at: -99, text: "Old bread van at auction", right: "$3,900" },
              { at: r(68.6), text: "→ goes where the hungry people are", color: GREEN },
              { at: r(73.7), text: "THIS ONE.", color: RED, bold: true },
            ]}
          />,
        )
      } />

      <Scene
        start={76.0}
        end={77.6}
        name="Sold"
        grade="day"
        cam={{ from: { x: 100, z: 1.12 }, to: { x: 120, z: 1.16 } }}
        layers={() => lotLayers("auction", "day", { paint: "rusty", shutter: 0, x: 1000 }, <Doll who="youCook" x={1720} y={1090} scale={0.82} view="left" expr="laugh" jumps={[4]} />)}
      >
        {(r) => <Title lines={[{ at: r(76.1), text: "SOLD." }]} y={180} size={110} />}
      </Scene>

      <Scene
        start={77.6}
        end={89.8}
        name="Diner"
        grade="warm"
        cam={{ from: { x: -60, z: 1.04 }, to: { x: 140, y: 30, z: 1.16 } }}
        layers={(r) => [
          { d: 0.45, node: <DinerBack /> },
          {
            d: 0.9,
            glow: true,
            node: <Doll who="dinerOwner" x={1500} y={900} scale={0.8} view="left" expr="sad" nods={[r(86.3)]} exprAt={[{ at: r(87.6), expr: "smug" }]} armAt={[{ at: r(80.4), arm: "point" }, { at: r(83), arm: "down" }]} />,
          },
          { d: 0.95, node: <DinerCounter /> },
          { d: 1.15, glow: true, node: <Doll who="youCook" x={420} y={1360} scale={1.15} view="right" expr="neutral" exprAt={[{ at: r(83.1), expr: "worried" }, { at: r(87.8), expr: "laugh" }]} /> },
        ]}
      >
        {(r) => (
          <>
            <Line at={r(80.4)} until={r(83.0)} who="Owner" text="Two hundred and it's yours." />
            <Line at={r(86.1)} until={r(87.5)} who="Owner" text="It still works." />
            <Line at={r(87.6)} until={r(89.7)} who="Owner" text="Just don't kick it again." />
          </>
        )}
      </Scene>

      <Scene
        start={89.8}
        end={94.8}
        name="Garage van (subscribe)"
        grade="night"
        cam={{ from: { x: -60, z: 1.05 }, to: { x: 40, z: 1.1 } }}
        layers={() => [
          { d: 0.4, node: <GarageBack /> },
          { d: 1, node: <FoodTruck id="sub-t" x={860} y={1000} s={0.9} paint="rusty" shutter={0} /> },
        ]}
      >
        {(r) => <Subscribe at={r(90.0)} dur={sec(4.6)} text="How long does this truck survive?" />}
      </Scene>

      {/* ============ 3. Doubt ============ */}
      <Scene
        start={94.8}
        end={101.6}
        name="Dinner"
        grade="warm"
        cam={{ from: { x: 0, z: 1.04 }, to: { x: 40, y: 20, z: 1.14 } }}
        layers={(r) =>
          kitchen(
            <g>
              <Doll who="mom" x={560} y={900} scale={0.82} sit view="front" expr="worried" look={0.4} seed={1} />
              <Doll who="dad" x={960} y={900} scale={0.86} sit view="front" expr="neutral" exprAt={[{ at: r(99.4), expr: "smug" }]} seed={2} />
              <Doll who="youCook" x={1360} y={900} scale={0.84} sit view="front" expr="happy" exprAt={[{ at: r(96.4), expr: "neutral" }, { at: r(100.3), expr: "sad" }]} look={-0.5} seed={3} />
            </g>,
            <CAL x={1440} y={330} s={0.62} />,
            true,
          )
        }
      >
        {(r) => <Line at={r(99.9)} until={r(101.5)} who="Dad" text="I give it six months." />}
      </Scene>

      <Scene
        start={101.6}
        end={109.6}
        name="Red circle"
        grade="night"
        focus={1}
        cam={{ from: { x: 520, y: -160, z: 1.55 }, to: { x: 540, y: -180, z: 1.7 } }}
        layers={(r) => [
          {
            d: 0.4,
            node: (
              <KitchenBack
                calendar={<CAL x={1440} y={330} s={0.62} circleAt={r(103.0)} />}
              />
            ),
            blur: 0,
          },
          { d: 0.55, glow: true, node: <Doll who="dad" x={1120} y={980} scale={0.8} view="right" holds="marker" arm="up" armAt={[{ at: r(105.6), arm: "down" }]} seed={2} /> },
        ]}
      />

      <Scene
        start={109.6}
        end={120.0}
        name="Nico"
        grade="warm"
        cam={{ from: { x: -120, z: 1.04 }, to: { x: 60, z: 1.12 } }}
        layers={(r) => [
          { d: 0.4, node: <GarageBack /> },
          {
            d: 1,
            glow: true,
            node: (
              <g>
                <FoodTruck id="nico-t" x={1150} y={1000} s={0.85} paint="rusty" shutter={0} />
                <Doll who="nico" x={360} y={1080} scale={0.86} view="right" holds="wrench" arm="hold" expr="neutral" exprAt={[{ at: r(117.7), expr: "happy" }]} nods={[r(118)]} />
              </g>
            ),
          },
          { d: 1.4, blur: 12, node: <Tires x={1950} y={1300} /> },
        ]}
      >
        {(r) => (
          <>
            <Line at={r(115.0)} until={r(117.6)} who="Nico" text="The brakes are bad. The engine is fine." />
            <Line at={r(117.7)} until={r(119.9)} who="Nico" text="I'll do the brakes. You buy the parts." />
          </>
        )}
      </Scene>

      <Scene start={120.0} end={147.8} name="Notebook: budget" grade="warm" cam={{ from: { z: 1.0, y: -30 }, to: { z: 1.1, y: 40 } }} layers={(r) =>
        desk(
          <NotebookPage
            x={880}
            y={560}
            w={1200}
            h={900}
            size={48}
            gap={84}
            title="Budget · $8,000"
            titleAt={r(120.2)}
            lines={[
              { at: r(124.1), text: "The van", right: "3,900" },
              { at: r(125.6), text: "Grill, fridge, sinks, fryer", right: "1,600" },
              { at: r(130.8), text: "Permits, inspection, kitchen", right: "900" },
              { at: r(136.0), text: "Paint + menu board", right: "300" },
              { at: r(137.6), text: "First food + packaging", right: "500" },
              { at: r(140.9), text: "Total", right: "$7,200", bold: true },
              { at: r(142.8), text: "The last $800: don't touch.", color: RED },
              { at: r(144.9), text: "= the SPARE TIRE", color: GREEN },
            ]}
          />,
        )
      } />

      <Scene start={147.8} end={152.5} name="Spare tire" grade="night" fadeToBlack={10} cam={{ from: { z: 1.0 }, to: { z: 1.12 } }} layers={() => desk(<SpareTin />)} />

      {/* ============ 4. Auntie Grace ============ */}
      <Scene
        start={152.5}
        end={171.7}
        name="Commissary"
        grade="dawn"
        cam={{ from: { x: -80, z: 1.04 }, to: { x: 120, z: 1.14 } }}
        layers={(r) => [
          { d: 0.45, node: <CommissaryBack /> },
          {
            d: 1,
            glow: true,
            node: (
              <g>
                <Doll who="youTruck" x={720} y={1120} scale={0.92} view="right" expr="tired" exprAt={[{ at: r(157), expr: "neutral" }, { at: r(165), expr: "worried" }, { at: r(170.2), expr: "shocked" }]} lookAt={[{ at: r(157), look: 0.8 }]} />
                <Doll
                  who="grace"
                  x={2100}
                  y={1110}
                  scale={0.88}
                  view="left"
                  enterAt={r(156.8)}
                  walk={{ toX: 1380, from: r(156.9), until: r(159.6) }}
                  expr="neutral"
                  armAt={[{ at: r(164.8), arm: "point" }, { at: r(166.5), arm: "hips" }]}
                  exprAt={[{ at: r(170.0), expr: "smug" }]}
                />
              </g>
            ),
          },
          { d: 1.25, blur: 5, node: <PrepTableFront scaleText="1.60" /> },
        ]}
      >
        {(r) => (
          <>
            <Line at={r(164.8)} until={r(167.3)} who="Grace" text="How much does one burger cost you?" />
            <Line at={r(167.5)} until={r(169.9)} who="You" text="Beef is about a dollar sixty?" />
            <Line at={r(170.0)} until={r(171.6)} who="Grace" text="I didn't ask about the beef." />
          </>
        )}
      </Scene>

      <Scene start={171.7} end={192.5} name="Plate cost" grade="cold" cam={{ from: { z: 1.0, y: -40 }, to: { z: 1.08, y: 40 } }} layers={(r) =>
        desk(
          <NotebookPage
            x={900}
            y={560}
            w={1150}
            h={940}
            size={44}
            gap={66}
            title="1 · Plate cost (one combo)"
            titleAt={r(171.8)}
            lines={[
              { at: r(174.4), text: "Beef", right: "1.60" },
              { at: r(177.1), text: "Bun", right: ".45" },
              { at: r(177.6), text: "Cheese", right: ".30" },
              { at: r(178.1), text: "Fries", right: ".50" },
              { at: r(178.6), text: "Sauce", right: ".35" },
              { at: r(179.3), text: "Box + napkin", right: ".50" },
              { at: r(180.9), text: "Thrown away at night", right: ".20" },
              { at: r(183.2), text: "Plate cost", right: "≈ $3.90", bold: true },
              { at: r(185.7), text: "Sells for $12  →  about 32%", color: GREEN },
              { at: r(188.9), text: "Above 35% = cooking for free", color: RED },
            ]}
          />,
          false,
        )
      } />

      <Scene start={192.5} end={215.2} name="Break-even" grade="cold" cam={{ from: { z: 1.0, x: -30 }, to: { z: 1.08, x: 40 } }} layers={(r) =>
        desk(
          <NotebookPage
            x={900}
            y={560}
            w={1250}
            h={860}
            size={46}
            gap={84}
            title="2 · Break-even"
            titleAt={r(192.6)}
            lines={[
              { at: r(194.2), text: "Kitchen, insurance, permits, propane, fees" },
              { at: r(198.1), text: "Fixed costs", right: "≈ $2,000 / mo" },
              { at: r(200.0), text: "Each combo leaves", right: "$8.10" },
              { at: r(202.1), text: "→ 11 a day just to stay open" },
              { at: r(208.7), text: "Old job paid", right: "$2,800 / mo" },
              { at: r(210.3), text: "→ 27 a day", bold: true, color: GREEN },
              { at: r(212.1), text: "Less = paying to be your own boss", color: RED },
            ]}
          />,
          false,
        )
      } />

      <Scene
        start={215.2}
        end={232.3}
        name="Spots map"
        grade="warm"
        cam={{ from: { z: 1.0 }, to: { z: 1.1, y: 20 } }}
        layers={(r) => [
          { d: 0.6, node: <DeskTop id="mapdesk" night /> },
          {
            d: 1,
            node: (
              <MapPaper
                id="map"
                pins={[
                  { x: 960, y: 560, at: r(215.6), big: true, color: RED, failAt: r(219.3) },
                  ...[
                    [360, 300],
                    [640, 820],
                    [1320, 260],
                    [1560, 520],
                    [420, 620],
                    [1180, 820],
                    [780, 300],
                    [1650, 840],
                    [260, 860],
                  ].map(([x, y], i) => ({ x, y, at: r(223.6) + i * 4 })),
                ]}
              />
            ),
          },
        ]}
      >
        {(r) => (
          <>
            <Title lines={[{ at: r(224.0), text: "No spot more than a quarter." }]} y={130} size={64} until={r(226.6)} />
            <Small at={r(226.8)} until={r(232.0)} text="These numbers are illustrative · permits and costs vary by city" />
          </>
        )}
      </Scene>

      <Scene start={232.3} end={247.2} name="Warning signs ticket" grade="cold" cam={{ from: { z: 1.0, y: -30 }, to: { z: 1.1, y: 30 } }} layers={(r) => [
        { d: 0.6, node: <PrepTableFront /> },
        { d: 0.6, node: <rect x={-300} y={-200} width={2520} height={1500} fill="#aeb8c0" /> },
        {
          d: 1,
          node: (
            <Ticket
              x={960}
              y={560}
              s={1.12}
              title="WARNING SIGNS"
              lines={[
                { at: r(235.2), text: "1. Plate cost > 35%" },
                { at: r(237.8), text: "2. Fewer than 4 spots" },
                { at: r(240.3), text: "3. One spot > 1/4" },
                { at: r(243.5), text: "4. Food bought with" },
                { at: r(243.9), text: "    the spare tire", color: RED },
              ]}
            />
          ),
        },
      ]} />

      <Scene start={247.2} end={261.5} name="Two rules" grade="warm" cam={{ from: { z: 1.0 }, to: { z: 1.08, y: 30 } }} layers={(r) =>
        desk(
          <NotebookPage
            x={900}
            y={560}
            w={1250}
            h={720}
            size={48}
            gap={90}
            title="Two rules"
            titleAt={r(248.9)}
            lines={[
              { at: r(250.8), text: "1. Every Sunday: count plates," },
              { at: r(252.8), text: "    plate cost, sales by spot." },
              { at: r(255.6), text: "2. The spare tire grows to" },
              { at: r(257.4), text: "    3 months of costs." },
              { at: r(259.6), text: "It never buys food.", color: RED, bold: true },
            ]}
          />,
        )
      } />

      <Scene
        start={261.5}
        end={269.7}
        name="Motto"
        grade="dawn"
        cam={{ from: { x: 0, z: 1.1 }, to: { x: 40, z: 1.18 } }}
        layers={(r) => [
          { d: 0.45, node: <CommissaryBack /> },
          {
            d: 1,
            glow: true,
            node: (
              <g>
                <Doll who="youTruck" x={720} y={1120} scale={0.92} view="right" expr="neutral" exprAt={[{ at: r(266.4), expr: "laugh" }]} />
                <Doll who="grace" x={1260} y={1110} scale={0.88} view="left" expr="smug" armAt={[{ at: r(261.6), arm: "point" }, { at: r(265.6), arm: "hold" }]} />
              </g>
            ),
          },
          { d: 1.25, blur: 5, node: <PrepTableFront /> },
        ]}
      >
        {(r) => (
          <Title
            y={190}
            size={70}
            until={r(266.2)}
            lines={[
              { at: r(263.1), text: "Know your plate." },
              { at: r(263.9), text: "Guard your spots.", color: "#f3c25a" },
              { at: r(264.7), text: "Build the regulars." },
            ]}
          />
        )}
      </Scene>

      {/* ============ 5. Year 0 ============ */}
      <Scene
        start={269.7}
        end={273.5}
        name="Day 1"
        grade="day"
        cam={{ from: { x: -60, z: 1.03 }, to: { x: 40, z: 1.08 } }}
        layers={(r) =>
          lotLayers("office", "day", { cook: cookIn({ who: "youTruck", expr: "happy" }) }, <Doll who="s5" x={1560} y={1080} scale={0.72} view="back" enterAt={r(270.4)} seed={2} />)
        }
      />

      <Scene
        start={273.5}
        end={277.0}
        name="Day 4 brewery"
        grade="night"
        cam={{ from: { x: 40, z: 1.04 }, to: { x: -40, z: 1.1 } }}
        layers={() =>
          lotLayers(
            "brewery",
            "night",
            { cook: cookIn({ who: "youTruck", expr: "happy" }) },
            <g>
              <Doll who="s2" x={1450} y={1080} scale={0.72} view="back" seed={2} />
              <Doll who="s3" x={1700} y={1090} scale={0.74} view="back" seed={5} />
            </g>,
          )
        }
      />

      <Scene
        start={277.0}
        end={288.9}
        name="Rain"
        grade="rain"
        rain
        dust={false}
        cam={{ from: { x: -140, y: -80, z: 1.25 }, to: { x: -100, y: -100, z: 1.4 } }}
        layers={(r) => lotLayers("office", "rain", { cook: cookIn({ who: "youTruck", expr: "sad", nods: [r(286)] }) }, null, "rainlot")}
      />

      <Scene
        start={288.9}
        end={291.7}
        name="Month one"
        grade="night"
        cam={{ from: { x: 520, y: -160, z: 1.6 }, to: { x: 530, y: -170, z: 1.66 } }}
        layers={(r) => [
          { d: 0.4, blur: 0, node: <KitchenBack calendar={<CAL x={1440} y={330} s={0.62} circle={1} crossed={1} crossAt={r(289.6)} />} /> },
          { d: 0.55, glow: true, node: <Doll who="dad" x={1120} y={980} scale={0.8} view="right" holds="marker" arm="up" seed={2} /> },
        ]}
      />

      <Scene start={291.7} end={307.3} name="Build a week" grade="warm" cam={{ from: { z: 1.0, y: -30 }, to: { z: 1.08, y: 30 } }} layers={(r) =>
        desk(
          <NotebookPage
            x={900}
            y={560}
            w={1200}
            h={900}
            size={48}
            gap={84}
            title="Warning signs"
            titleAt={r(291.8)}
            lines={[
              { at: r(293.2), text: "Plate cost ✓", color: GREEN },
              { at: r(294.7), text: "Spots: only two ✗", color: RED },
              { at: r(298.0), text: "MON  office park" },
              { at: r(299.6), text: "TUE   hospital" },
              { at: r(301.9), text: "WED  college" },
              { at: r(303.0), text: "THU   construction site" },
              { at: r(305.1), text: "WEEKENDS  brewery" },
            ]}
          />,
        )
      } />

      <Scene
        start={307.3}
        end={316.3}
        name="Big Lou"
        grade="day"
        cam={{ from: { x: 120, z: 1.06 }, to: { x: 200, y: 20, z: 1.16 } }}
        layers={(r) =>
          lotLayers(
            "construction",
            "day",
            { cook: cookIn({ who: "youTruck", expr: "happy", nods: [r(314.4)] }) },
            <g>
              <Doll who="bigLou" x={1520} y={1100} scale={0.8} view="left" expr="happy" exprAt={[{ at: r(314.3), expr: "laugh" }]} holds="burger" arm="hold" />
              <Doll who="s1" x={1850} y={1100} scale={0.7} view="left" seed={7} />
            </g>,
          )
        }
      />

      <Scene
        start={316.3}
        end={329.3}
        name="Day 90"
        grade="night"
        cam={{ from: { x: -60, z: 1.05 }, to: { x: -180, y: -40, z: 1.22 } }}
        layers={(r) =>
          lotLayers(
            "brewery",
            "night",
            { cook: cookIn({ who: "youTruck", expr: "happy", exprAt: [{ at: r(322.8), expr: "tired" }] }) },
            <g>
              {["s1", "s2", "s3", "s4", "s5"].map((w, i) => (
                <Doll key={w} who={w} x={1380 + i * 150} y={1060 + i * 14} scale={0.7 + i * 0.02} view="back" seed={i + 3} />
              ))}
            </g>,
          )
        }
      />

      <Scene
        start={329.3}
        end={336.7}
        name="Month six"
        grade="night"
        cam={{ from: { x: 520, y: -160, z: 1.55 }, to: { x: 540, y: -180, z: 1.7 } }}
        layers={(r) => [
          {
            d: 0.4,
            blur: 0,
            node: (
              <KitchenBack
                calendar={
                  <CAL
                    x={1440}
                    y={330}
                    s={0.62}
                    circle={1}
                    crossed={6}
                    crossAt={r(330.0)}
                    turnAt={r(333.2)}
                  />
                }
              />
            ),
          },
          { d: 0.55, glow: true, node: <Doll who="dad" x={1120} y={980} scale={0.8} view="right" holds="marker" arm="down" armAt={[{ at: r(333.0), arm: "up" }, { at: r(334.4), arm: "down" }]} seed={2} /> },
        ]}
      />

      {/* ============ 6. Years 1–2 ============ */}
      <Scene
        start={336.7}
        end={351.7}
        name="Year one"
        grade="night"
        cam={{ from: { x: -120, y: -60, z: 1.2 }, to: { x: -60, y: -80, z: 1.32 } }}
        layers={(r) =>
          lotLayers(
            "brewery",
            "night",
            {
              cook: (
                <g>
                  {cookIn({ who: "youTruck", expr: "happy", dx: -60 })}
                  <Doll who="jun" x={60} y={-150} scale={0.62} waistUp expr="happy" enterAt={r(339.6)} seed={3} />
                </g>
              ),
            },
            null,
          )
        }
      >
        {(r) => <Title lines={[{ at: r(350.3), text: "But it's yours." }]} y={760} size={80} />}
      </Scene>

      <Scene
        start={351.7}
        end={358.8}
        name="Festival generator"
        grade="night"
        shake={2}
        cam={{ from: { x: 120, z: 1.06 }, to: { x: 60, z: 1.12 } }}
        layers={(r) =>
          lotLayers(
            "festival",
            "night",
            { lights: true, cook: cookIn({ who: "youTruck", expr: "shocked", exprAt: [{ at: r(357.1), expr: "neutral" }] }) },
            <g>
              <Generator x={1720} y={1020} deadAt={r(352.0)} />
              <Doll who="jun" x={1950} y={1090} scale={0.76} view="left" holds="wrench" arm="hold" expr="worried" seed={3} />
            </g>,
          )
        }
      />

      <Scene start={358.8} end={362.3} name="Tin $4,000" grade="night" cam={{ from: { z: 1.0 }, to: { z: 1.1 } }} layers={(r) => desk(<SpareTin amount="$4,000" amountAt={r(360.3)} />)} />

      <Scene start={362.3} end={374.5} name="Honest note" grade="night" dust={false} layers={() => []}>
        {(r) => (
          <Title
            y={330}
            size={56}
            lines={[
              { at: r(362.4), text: "This works for some people. Not everyone." },
              { at: r(365.4), text: "Many food trucks close in their first few years." },
              { at: r(369.0), text: "Spots, weather and costs decide most of it.", color: "#f3c25a" },
            ]}
          />
        )}
      </Scene>

      <Scene
        start={374.5}
        end={385.0}
        name="Sold out"
        grade="night"
        cam={{ from: { x: 160, z: 1.04 }, to: { x: 260, z: 1.1 } }}
        layers={(r) =>
          lotLayers(
            "brewery",
            "night",
            { cook: cookIn({ who: "youTruck", expr: "tired" }) },
            <g>
              {["s1", "s2", "s3", "s4", "s5", "s2", "s3"].map((w, i) => (
                <Doll key={i} who={w} x={1300 + i * 140} y={1060 + i * 10} scale={0.68} view={i >= 4 ? "right" : "back"} seed={i + 9} walk={i >= 4 ? { toX: 2500, from: r(381.4) + i * 6, until: r(384.8) } : undefined} />
              ))}
            </g>,
          )
        }
      >
        {(r) => <Title lines={[{ at: r(378.6), text: "SOLD OUT", color: "#f3c25a" }]} y={150} size={70} until={r(381)} />}
      </Scene>

      <Scene start={385.0} end={401.4} name="Two paths" grade="warm" cam={{ from: { z: 1.0, y: -20 }, to: { z: 1.08, y: 30 } }} layers={(r) =>
        desk(
          <NotebookPage
            x={900}
            y={560}
            w={1250}
            h={780}
            size={48}
            gap={90}
            title="Next?"
            titleAt={r(385.1)}
            lines={[
              { at: r(385.0), text: "A: second truck, $28,000 loan" },
              { at: r(389.4), text: "    Jun runs it" },
              { at: r(390.9), text: "B: one truck, prices +$1" },
              { at: r(394.8), text: "    safer, slower", strike: r(399.7) },
              { at: r(397.1), text: "People are already waiting." },
              { at: r(399.7), text: "→ A", color: GREEN, bold: true },
            ]}
          />,
        )
      } />

      {/* ============ 7. Year 3 ============ */}
      <Scene start={401.4} end={405.6} name="City hall" grade="cold" cam={{ from: { y: -40, z: 1.02 }, to: { y: -80, z: 1.1 } }} layers={() => [{ d: 0.6, node: <CityHall /> }]} />

      <Scene start={405.6} end={412.7} name="New rule" grade="cold" cam={{ from: { z: 1.0 }, to: { z: 1.1, y: 30 } }} layers={(r) =>
        desk(
          <NotebookPage
            x={900}
            y={560}
            w={1250}
            h={640}
            size={50}
            gap={96}
            rot={1.5}
            title="CITY NOTICE"
            titleAt={r(405.7)}
            lines={[
              { at: r(405.8), text: "No food trucks within 300 feet" },
              { at: r(406.8), text: "of a restaurant downtown." },
              { at: r(409.0), text: "= my two best weekday spots", color: RED },
            ]}
          />,
          false,
        )
      } />

      <Scene
        start={412.7}
        end={422.3}
        name="Engine"
        grade="day"
        cam={{ from: { x: 260, z: 1.06 }, to: { x: 320, y: 20, z: 1.14 } }}
        layers={(r) =>
          lotLayers(
            "roadside",
            "day",
            { shutter: 0, steam: true },
            <Doll who="youTruck" x={1820} y={1100} scale={0.84} view="left" expr="shocked" exprAt={[{ at: r(416.2), expr: "worried" }]} armAt={[{ at: r(414), arm: "think" }]} />,
          )
        }
      />

      <Scene start={422.3} end={433.0} name="That month" grade="night" cam={{ from: { z: 1.0 }, to: { z: 1.1, y: 30 } }} layers={(r) =>
        desk(
          <NotebookPage
            x={900}
            y={560}
            w={1150}
            h={640}
            size={56}
            gap={100}
            title="That month"
            titleAt={r(422.4)}
            lines={[
              { at: r(422.8), text: "In (both trucks)", right: "14,800" },
              { at: r(426.0), text: "Out", right: "17,500" },
              { at: r(429.2), text: "Profit", right: "–$2,700", color: RED, bold: true },
            ]}
          />,
        )
      } />

      <Scene start={433.0} end={445.3} name="Spots" grade="warm" cam={{ from: { z: 1.0, y: -30 }, to: { z: 1.06, y: 30 } }} layers={(r) =>
        desk(
          <NotebookPage
            x={900}
            y={560}
            w={1150}
            h={940}
            size={42}
            gap={64}
            title="Sales by spot (none > 25%)"
            titleAt={r(435.3)}
            lines={[
              { at: r(437.3), text: "Brewery", right: "14%" },
              { at: r(437.5), text: "Downtown A", right: "11%", strike: r(439.9) },
              { at: r(437.7), text: "Hospital", right: "10%" },
              { at: r(437.9), text: "Office park", right: "10%" },
              { at: r(438.1), text: "Downtown B", right: "9%", strike: r(440.3) },
              { at: r(438.3), text: "College · construction · market · fests", right: "34%" },
              { at: r(438.5), text: "Catering list", right: "12%" },
              { at: r(443.2), text: "Painful. Not fatal.", color: GREEN, bold: true },
            ]}
          />,
        )
      } />

      <Scene
        start={445.3}
        end={457.2}
        name="Sunday check"
        grade="night"
        focus={1}
        cam={{ from: { z: 1.04 }, to: { z: 1.1, y: 20 } }}
        layers={(r) => [
          { d: 0.5, node: <TruckInsideBack id="ins1" /> },
          { d: 1, glow: true, node: <Doll who="youTruck" x={760} y={1080} scale={1.05} view="back" holds="notebook" arm="hold" lookAt={[{ at: r(453.7), look: 0.5 }]} /> },
          { d: 1.3, blur: 6, node: <TruckInsideFront /> },
        ]}
      >
        {(r) => (
          <>
            <Title y={150} size={52} until={r(453.5)} lines={[{ at: r(445.6), text: "Beef price: caught early." }, { at: r(448.5), text: "New supplier." }, { at: r(450.2), text: "Combo +75¢.", color: "#f3c25a" }]} />
            <Line at={r(453.7)} until={r(456.9)} who="Big Lou" text="Seventy-five cents? …Fine. Fourteen." />
          </>
        )}
      </Scene>

      <Scene start={457.2} end={465.4} name="Tin opens" grade="night" cam={{ from: { z: 1.0 }, to: { z: 1.14 } }} layers={(r) => desk(<SpareTin amount="$9,500" amountAt={r(457.3)} openAt={r(461.3)} />)} />

      <Scene start={465.4} end={481.6} name="Other timeline" grade="night" cam={{ from: { z: 1.02 }, to: { z: 1.06 } }} layers={(r) => OtherTimeline(r)}>
        {(r) => (
          <>
            <Title lines={[{ at: r(476.8), text: "Not in this one." }]} y={760} size={70} />
          </>
        )}
      </Scene>

      {/* ============ 8. Years 4–7 ============ */}
      <Scene start={481.6} end={490.9} name="Systems" grade="warm" cam={{ from: { z: 1.0, y: -20 }, to: { z: 1.08, y: 30 } }} layers={(r) =>
        desk(
          <NotebookPage
            x={900}
            y={560}
            w={1200}
            h={700}
            size={48}
            gap={90}
            title="Stop doing everything yourself"
            titleAt={r(481.8)}
            lines={[
              { at: r(484.8), text: "Recipe cards: weights + photos" },
              { at: r(489.1), text: "A prep sheet for each truck" },
              { at: r(490.6), text: "One supplier, prices locked" },
            ]}
          />,
        )
      } />

      <Scene
        start={490.9}
        end={495.2}
        name="Keys to Jun"
        grade="night"
        cam={{ from: { x: 60, z: 1.1 }, to: { x: 100, z: 1.18 } }}
        layers={(r) =>
          lotLayers(
            "brewery",
            "night",
            { paint: "teal", label: "STREET BURGERS 2" },
            <g>
              <Doll who="youTruck" x={1300} y={1100} scale={0.86} view="right" holds="keys" arm="hold" expr="happy" />
              <Doll who="jun" x={1700} y={1100} scale={0.84} view="left" expr="happy" exprAt={[{ at: r(493.5), expr: "laugh" }]} nods={[r(493.8)]} seed={3} />
            </g>,
          )
        }
      />

      <Scene
        start={495.2}
        end={508.9}
        name="The shop"
        grade="day"
        cam={{ from: { x: 0, z: 1.02 }, to: { x: 100, z: 1.1 } }}
        layers={(r) => [
          { d: 0.5, node: <ShopFront state="open" id="shop1" /> },
          { d: 1, glow: true, node: <Doll who="youTruck" x={1450} y={1120} scale={0.9} view="front" expr="happy" exprAt={[{ at: r(503.1), expr: "neutral" }, { at: r(504.9), expr: "worried" }]} /> },
        ]}
      >
        {(r) => <Line at={r(504.9)} until={r(508.6)} text="Rent: $4,200 a month. Busy or not." />}
      </Scene>

      <Scene
        start={508.9}
        end={511.9}
        name="Rain hospital"
        grade="rain"
        rain
        dust={false}
        cam={{ from: { x: -40, z: 1.04 }, to: { x: 40, z: 1.08 } }}
        layers={() => lotLayers("office", "rain", { cook: cookIn({ who: "youTruck", expr: "neutral" }) }, <Doll who="s5" x={1600} y={1080} scale={0.72} view="back" />, "hosp")}
      />

      <Scene start={511.9} end={519.5} name="Shop closed" grade="rain" rain dust={false} cam={{ from: { z: 1.04 }, to: { z: 1.14, y: 20 } }} layers={() => [{ d: 0.6, node: <ShopFront state="closed" id="shop2" /> }]}>
        {(r) => <Title lines={[{ at: r(516.8), text: "–$16,000", color: "#ff8a7a" }]} y={720} size={86} />}
      </Scene>

      <Scene start={519.5} end={528.5} name="Fifth line" grade="warm" cam={{ from: { z: 1.0 }, to: { z: 1.08, y: 20 } }} layers={(r) => [
        { d: 0.6, node: <rect x={-300} y={-200} width={2520} height={1500} fill="#aeb8c0" /> },
        {
          d: 1,
          node: (
            <Ticket
              x={960}
              y={560}
              s={1.12}
              title="WARNING SIGNS"
              lines={[
                { at: -99, text: "1. Plate cost > 35%" },
                { at: -99, text: "2. Fewer than 4 spots" },
                { at: -99, text: "3. One spot > 1/4" },
                { at: -99, text: "4. Food from spare tire" },
                { at: r(524.4), text: "5. The truck IS the shop.", color: RED },
                { at: r(526.1), text: "    No walls that can't move.", color: RED },
              ]}
            />
          ),
        },
      ]} />

      <Scene
        start={528.5}
        end={535.8}
        name="Three trucks"
        grade="night"
        cam={{ from: { x: 0, z: 1.0 }, to: { x: 0, y: -20, z: 1.08 } }}
        layers={() => [
          { d: 0.35, node: <LotBack kind="festival" time="night" id="fleet" /> },
          {
            d: 1,
            glow: true,
            node: (
              <g>
                <FoodTruck id="f1" x={330} y={1000} s={0.5} paint="teal" lights label="STREET BURGERS 2" />
                <FoodTruck id="f2" x={960} y={1010} s={0.55} paint="mustard" lights />
                <FoodTruck id="f3" x={1600} y={1000} s={0.5} paint="red" lights label="STREET BURGERS 3" />
              </g>
            ),
          },
        ]}
      />

      <Scene
        start={535.8}
        end={546.7}
        name="Favourite shift"
        grade="night"
        cam={{ from: { x: -100, y: -60, z: 1.22 }, to: { x: -60, y: -80, z: 1.34 } }}
        layers={(r) =>
          lotLayers(
            "brewery",
            "night",
            { cook: cookIn({ who: "youLate", expr: "happy", nods: [r(541.4), r(544)] }) },
            <Doll who="s4" x={1500} y={1080} scale={0.72} view="back" seed={5} />,
          )
        }
      />

      {/* ============ 9. The reveal ============ */}
      <Scene start={546.7} end={571.9} name="Reveal" grade="warm" cam={{ from: { z: 1.0, y: -40 }, to: { z: 1.1, y: 40 } }} layers={(r) =>
        desk(
          <NotebookPage
            x={900}
            y={560}
            w={1250}
            h={900}
            size={50}
            gap={96}
            title="Year 7"
            titleAt={r(546.8)}
            lines={[
              { at: r(546.7), text: "Your hours", right: "72 → 28 / wk" },
              { at: r(551.8), text: "Your income", right: "$86,000 / yr" },
              { at: r(554.4), text: "Per hour", right: "$11 → $59" },
              { at: r(558.9), text: "Revenue (3 trucks + catering)", right: "$680,000" },
              { at: r(564.5), text: "Debt left", right: "$41,000" },
              { at: r(569.0), text: "Your own money in", right: "$8,000. Once.", color: GREEN, bold: true },
            ]}
          />,
        )
      }>
        {(r) => <Small at={r(547.0)} until={r(571.6)} text="Illustrative, not typical." />}
      </Scene>

      {/* what nobody saw */}
      <Scene start={571.9} end={575.6} name="Nobody saw 1" grade="gray" rain dust={false} cam={{ from: { x: -140, y: -80, z: 1.25 }, to: { x: -120, y: -90, z: 1.3 } }} layers={() => lotLayers("office", "rain", { cook: cookIn({ who: "youTruck", expr: "sad" }) }, null, "ns1")} />
      <Scene start={575.6} end={577.2} name="Nobody saw 2" grade="gray" rain dust={false} cam={{ from: { z: 1.06 }, to: { z: 1.1 } }} layers={() => [{ d: 0.6, node: <ShopFront state="closed" id="ns2" /> }]} />
      <Scene start={577.2} end={579.7} name="Nobody saw 3" grade="gray" cam={{ from: { z: 1.04 }, to: { z: 1.1 } }} layers={() =>
        desk(<NotebookPage x={900} y={560} w={1150} h={640} size={56} gap={100} title="That month" lines={[{ at: -99, text: "In (both trucks)", right: "14,800" }, { at: -99, text: "Out", right: "17,500" }, { at: -99, text: "Profit", right: "–$2,700", color: RED, bold: true }]} />)
      } />
      <Scene
        start={579.7}
        end={582.6}
        name="Nobody saw 4"
        grade="gray"
        cam={{ from: { x: -100, y: -60, z: 1.22 }, to: { x: -90, y: -70, z: 1.28 } }}
        layers={() => lotLayers("brewery", "night", { cook: cookIn({ who: "youTruck", expr: "tired" }) }, null, "ns4")}
      />

      <Scene
        start={582.6}
        end={592.7}
        name="A man in line"
        grade="night"
        cam={{ from: { x: 160, z: 1.04 }, to: { x: 40, y: -40, z: 1.18 } }}
        layers={(r) =>
          lotLayers(
            "brewery",
            "night",
            { cook: cookIn({ who: "youLate", expr: "neutral", exprAt: [{ at: r(586.9), expr: "shocked" }, { at: r(590.8), expr: "neutral" }], nods: [r(591.2)] }) },
            <g>
              <Doll who="s2" x={1250} y={1080} scale={0.72} view="back" seed={4} exitAt={r(584)} />
              <Doll
                who="dad"
                x={1880}
                y={1090}
                scale={0.8}
                view="left"
                walk={{ toX: 1200, from: r(583.0), until: r(586.6) }}
                armAt={[{ at: r(588.3), arm: "point" }, { at: r(590.6), arm: "down" }]}
                seed={2}
              />
            </g>,
          )
        }
      />

      <Scene
        start={592.7}
        end={603.6}
        name="Dad eats"
        grade="night"
        focus={1}
        cam={{ from: { x: 0, z: 1.05 }, to: { x: 40, y: 20, z: 1.16 } }}
        layers={(r) => [
          { d: 0.35, node: <LotBack kind="brewery" time="night" id="dad" /> },
          { d: 0.5, node: <FoodTruck id="dad-t" x={1650} y={980} s={0.55} paint="mustard" lights /> },
          {
            d: 1,
            glow: true,
            node: (
              <Doll
                who="dad"
                x={900}
                y={1000}
                scale={0.95}
                sit
                view="front"
                expr="neutral"
                holds="burger"
                arm="hold"
                lookAt={[{ at: r(597.4), look: 1 }, { at: r(599.5), look: 0.3 }]}
                exprAt={[{ at: r(600.8), expr: "happy" }]}
                nods={[r(600.8)]}
              />
            ),
          },
          { d: 1.08, node: <PicnicTable x={900} y={1330} s={1.5} /> },
        ]}
      />

      <Scene
        start={603.6}
        end={609.2}
        name="The fryer"
        grade="night"
        focus={1.3}
        cam={{ from: { x: -560, y: 120, z: 1.5 }, to: { x: -580, y: 110, z: 1.6 } }}
        layers={() => [
          { d: 0.5, node: <TruckInsideBack id="ins2" /> },
          { d: 1.3, node: <TruckInsideFront /> },
        ]}
      />

      <Scene
        start={609.2}
        end={620.9}
        name="The ticket"
        grade="night"
        focus={0.5}
        cam={{ from: { x: 0, y: -180, z: 1.5 }, to: { x: 0, y: -200, z: 1.75 } }}
        layers={() => [{ d: 0.5, node: <TruckInsideBack id="ins3" /> }]}
      >
        {(r) => (
          <Title
            y={560}
            size={72}
            lines={[
              { at: r(616.3), text: "Know your plate." },
              { at: r(617.5), text: "Guard your spots.", color: "#f3c25a" },
              { at: r(619.2), text: "Build the regulars." },
            ]}
          />
        )}
      </Scene>

      <Scene
        start={620.9}
        end={626.0}
        name="Shutter"
        grade="night"
        fadeToBlack={18}
        cam={{ from: { z: 1.04 }, to: { z: 1.1 } }}
        layers={(r) => [
          { d: 0.5, node: <TruckInsideBack id="ins4" shutterAt={r(621.2)} /> },
          { d: 1, glow: true, node: <Doll who="youLate" x={1250} y={1080} scale={1.05} view="back" arm="up" armAt={[{ at: r(622.4), arm: "down" }]} /> },
          { d: 1.3, blur: 6, node: <TruckInsideFront /> },
        ]}
      >
        {(r) => <Line at={r(622.6)} until={r(625.6)} who="Someone outside" text="Are you still open?" />}
      </Scene>

      <Scene start={626.0} end={636.6} name="Disclaimer" grade="night" dust={false} layers={() => []}>
        {(r) => (
          <Title
            y={330}
            size={52}
            lines={[
              { at: r(626.1), text: "Everything in this story is illustrative." },
              { at: r(629.1), text: "Food truck costs, permits and rules vary by city." },
              { at: r(633.3), text: "Do your own research. Talk to an accountant.", color: "#f3c25a" },
            ]}
          />
        )}
      </Scene>

      <Scene
        start={636.6}
        end={643.0}
        name="Question"
        grade="night"
        focus={1.8}
        cam={{ from: { z: 1.0 }, to: { z: 1.08, y: -20 } }}
        layers={() => lotLayers("brewery", "night", { shutter: 0 }, null, "q")}
      >
        {(r) => (
          <>
            <Title y={250} size={74} lines={[{ at: r(637.9), text: "If you had $8,000 and a truck," }, { at: r(639.0), text: "what would you sell?", color: "#f3c25a" }]} />
            <Line at={r(641.4)} until={r(643.0)} text="Tell me in the comments. I read them." />
          </>
        )}
      </Scene>

      <Scene start={643.0} end={EP02_STORY_SECONDS} name="Next" grade="night" cam={{ from: { z: 1.04 }, to: { z: 1.08 } }} layers={() => lotLayers("roadside", "night", null, null, "next")}>
        {(r) => (
          <>
            <Subscribe at={r(643.0)} dur={sec(2.2)} text="Next: the roadside motel." />
          </>
        )}
      </Scene>
    </AbsoluteFill>
  );
};
