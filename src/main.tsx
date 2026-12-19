import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, useReducedMotion } from "framer-motion";
import { address, b } from "./content/business";
import { en as l } from "./content/i18n";
import "@fontsource/anton/latin.css";
import "@fontsource/inter/latin.css";
import "@fontsource/fraunces/latin-700.css";
import "@fontsource/caveat-brush/latin.css";
import "./theme/tokens.css";
const base = import.meta.env.BASE_URL,
  Scene = lazy(() => import("./Scene"));
const order = (
    <a className="btn" href={b.order} target="_blank" rel="noopener">
      {l.order} ↗
    </a>
  ),
  call = <a href={b.tel}>Call {b.phone}</a>,
  rating = (
    <a className="rating" href={b.maps}>
      {b.rating} ★ · {b.count} Google reviews · as of {b.date}
    </a>
  );
function Art({
  kind,
  start = 0,
  count = 0,
}: {
  kind: number;
  start?: number;
  count?: number;
}) {
  const ref = useRef<HTMLDivElement>(null),
    [show, S] = useState(false),
    [ready, R] = useState(false),
    [tilt, T] = useState(0),
    reduce = useReducedMotion();
  useEffect(() => {
    if (
      reduce ||
      navigator.hardwareConcurrency <= 2 ||
      !document.createElement("canvas").getContext("webgl2")
    )
      return;
    let io = new IntersectionObserver(([e]) => {
      S(e.isIntersecting);
      if (!e.isIntersecting) R(false);
    });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [reduce]);
  const name = [
    "Chicken karahi over fire, grilled kebabs, biryani, nihari and naan",
    "Clay tandoor with hot coals and naan",
    "Biryani pot and serving trays",
  ][kind];
  return (
    <div ref={ref} className={"art art" + kind} role="img" aria-label={name}>
      {(!ready || reduce) && <img src={base + kind + ".webp"} alt={name} />}
      {show && !reduce && (
        <Suspense>
          <Scene {...{ kind, start, count, tilt }} ready={() => R(true)} />
        </Suspense>
      )}
      {kind === 1 && !ready && !!start && (
        <svg viewBox="0 0 300 200">
          <ellipse
            cx={count ? "225" : "76"}
            cy="96"
            rx="37"
            ry="35"
            fill={count ? "#edb465" : "#fff1ce"}
          />
        </svg>
      )}
      {kind === 0 &&
        show &&
        navigator.maxTouchPoints > 0 &&
        window.DeviceOrientationEvent && (
          <button
            onClick={async () => {
              const ask = (DeviceOrientationEvent as any).requestPermission;
              if (
                !ask ||
                (await ask.call(DeviceOrientationEvent)) === "granted"
              )
                window.addEventListener("deviceorientation", (e) =>
                  T((e.gamma || 0) / 45),
                );
            }}
          >
            Enable tilt
          </button>
        )}
    </div>
  );
}
function Oven() {
  const [start, A] = useState(0),
    [count, C] = useState(0),
    [busy, B] = useState(false),
    reduce = useReducedMotion();
  const bakeButton = useRef<HTMLButtonElement>(null);
  return (
    <section id="Tandoor" className="split">
      <button
        aria-label="Place naan in the tandoor"
        disabled={busy}
        onClick={() => bakeButton.current?.click()}
        className="oven"
      >
        <Art kind={1} start={start} count={count} />
      </button>
      <div>
        <em>Fresh off the tandoor!</em>
        <h2>Try the tandoor</h2>
        <button
          className="btn"
          ref={bakeButton}
          disabled={busy}
          onClick={() => {
            A(performance.now());
            B(true);
            setTimeout(
              () => {
                B(false);
                C(count + 1);
              },
              reduce ? 0 : 3500,
            );
          }}
        >
          Bake a naan
        </button>
        <p role="status">
          {busy ? "A naan is baking…" : count ? "Done! " : ""} Naans baked:{" "}
          {count}
        </p>
      </div>
    </section>
  );
}
function Hours() {
  const [now, N] = useState(new Date());
  useEffect(() => {
    let i = setInterval(() => N(new Date()), 30000);
    return () => clearInterval(i);
  }, []);
  if (b.hours.length !== 7) return <a href={b.tel}>{l.hours}</a>;
  const local = new Date(now.toLocaleString("en-US", { timeZone: b.zone })),
    d = local.getDay(),
    t = local.toTimeString().slice(0, 5),
    today = b.hours[d],
    prev = b.hours[(d + 6) % 7];
  const open =
    (today.opens <= t && (t < today.closes || today.closes < today.opens)) ||
    (prev.closes < prev.opens && t < prev.closes);
  return (
    <>
      <strong>{open ? "Open" : "Closed"}</strong>
      <table>
        <tbody>
          {b.hours.map((h) => (
            <tr key={h.name}>
              <th>{h.name}</th>
              <td>
                {h.opens === h.closes ? "Closed" : h.opens + " – " + h.closes}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
function Food({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 220 125" aria-hidden="true">
      <ellipse cx="110" cy="102" rx="79" ry="10" fill="#39211522" />
      <path d="M27 58Q34 108 110 108T193 58" fill="#25305e" />
      <ellipse
        cx="110"
        cy="58"
        rx="82"
        ry="37"
        fill="#fff6db"
        stroke="#1e4fa0"
        strokeWidth="6"
      />
      <ellipse
        cx="110"
        cy="57"
        rx="69"
        ry="30"
        fill={
          [
            "#ecaa21",
            "#b9340b",
            "#832a12",
            "#ffe8b4",
            "#ffe8b4",
            "#e45516",
            "#a55721",
            "#c77b18",
            "#ffe8b4",
            "#eda647",
          ][i]
        }
      />
      {[3, 4, 8].includes(i)
        ? [0, 1, 2].map((j) => (
            <g
              key={j}
              transform={"translate(49 " + (24 + j * 19) + ") rotate(11)"}
            >
              <rect width="142" height="4" fill="#827262" />
              <rect
                x="8"
                y="-7"
                width="112"
                height="20"
                rx="9"
                fill={i === 8 ? "#edb557" : i === 4 ? "#c63e0c" : "#813215"}
              />
            </g>
          ))
        : Array.from({ length: i ? 35 : 160 }, (_, j) => (
            <ellipse
              key={j}
              cx={110 + Math.sin(j * 7) * 61 * Math.sqrt(j / (i ? 35 : 160))}
              cy={55 + Math.cos(j * 7) * 24 * Math.sqrt(j / (i ? 35 : 160))}
              rx={i ? 6 : 4}
              ry={i ? 4 : 1.6}
              fill={
                i === 9
                  ? "#b26222"
                  : j % 7 === 1
                    ? "#568120"
                    : j % 3
                      ? "#ffbd47"
                      : "#fff1bd"
              }
              opacity=".8"
            />
          ))}
    </svg>
  );
}
function App() {
  const [index, I] = useState(0),
    [copied, P] = useState(false),
    reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    let id = setInterval(() => I((v) => (v + 1) % 4), 7500);
    return () => clearInterval(id);
  }, [reduce]);
  return (
    <>
      <header>
        <a href="#home">
          <img
            width="82"
            src={base + "logo.svg"}
            alt={b.short + " Restaurant"}
          />
        </a>
        <nav>
          {l.links.map((n) => (
            <a key={n} href={"#" + n}>
              {n}
            </a>
          ))}
        </nav>
        <small title="As stated by the owner">{b.halal}</small>
        {order}
      </header>
      <main id="home">
        <div className="hero">
          {[-1, 1].map((n) => (
            <div
              className="string"
              key={n}
              style={{ transform: "scaleX(" + n + ")" }}
            >
              {Array.from({ length: 10 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    left: i * 10 + "%",
                    top: 100 - ((i - 3) * 2.2) ** 2 + "%",
                    animationDelay: i * 45 + "ms",
                  }}
                />
              ))}
            </div>
          ))}
          <motion.div
            initial={reduce ? false : { y: -22 }}
            animate={{ y: 0 }}
            className="sign"
          >
            <h1>{b.short}</h1>
            <b>RESTAURANT</b>
            <div className="tagline">
              Pakistani comfort food in Jamaica, Queens
            </div>
            <p>
              {b.halal} · Dine-in · Takeaway · Delivery · Catering · {b.price}
            </p>
            <div className="actions">
              {order}
              <a className="btn blue" href={b.directions}>
                {l.directions}
              </a>
              {call}
            </div>
            {rating}
          </motion.div>
          <Art kind={0} />
        </div>
        <div className="tile" />
        <section className="light">
          <em>From the kitchen</em>
          <h2>House favorites</h2>
          <div className="cards">
            {b.dishes.map(([name, desc, , flag], i) => (
              <motion.article
                key={name}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {b.photos[name] ? (
                  <img alt={name} src={base + b.photos[name]} />
                ) : (
                  <>
                    <Food i={i} />
                    <small>Photo coming soon</small>
                  </>
                )}
                <h3>{name}</h3>
                {desc}
                {flag && <strong>{flag}</strong>}
              </motion.article>
            ))}
          </div>
        </section>
        <Oven />
        <section className="light" id="Menu">
          <h2>Menu</h2>
          <p>
            See full menu &amp; prices on{" "}
            <a href={b.order} target="_blank" rel="noopener">
              Uber Eats
            </a>{" "}
            or {call}
          </p>
          <div className="categories">
            {b.categories.map((c, i) => {
              let items = b.dishes.filter((d) => d[2] === i);
              return items.length ? (
                <div key={c}>
                  <h3>{c}</h3>
                  {items.map(([n, , , , price]) => (
                    <p key={n}>
                      {n} {price != null && <b>${price.toFixed(2)}</b>}
                    </p>
                  ))}
                </div>
              ) : null;
            })}
          </div>
        </section>
        <section id="Catering" className="light split">
          <div>
            <h2>Catering</h2>
            <h3>Feeding a party or a family gathering? We cater.</h3>
            {b.cateringDetails.map((x) => (
              <p key={x}>{x}</p>
            ))}
            <a href={b.tel} className="btn">
              Call to plan your order
            </a>
          </div>
          <Art kind={2} />
        </section>
        <section id="About">
          <h2>About {b.short}</h2>
          <p>
            On Parsons Boulevard in Jamaica, Queens, we serve Pakistani comfort
            food for quick lunches, family dinners and gatherings. Come for
            chicken biryani, karahi, nihari and seekh kebabs.
          </p>
          <p>
            The owner describes the food as {b.halal}. Google reviewers praise
            the food, cleanliness and value.
          </p>
          {b.yearsInBusinessConfirmed && b.openedYear && (
            <p>Serving Queens since {b.openedYear}</p>
          )}
        </section>
        <div className="tile" />
        <section id="Reviews">
          <h2>Neighborhood reviews</h2>
          {rating}
          <blockquote>
            “{index === 3 ? "…" : ""}
            {b.reviews[index][0]}”<cite>— {b.reviews[index][1]}</cite>
          </blockquote>
          <button onClick={() => I((index + 1) % 4)}>Next review →</button> ·{" "}
          <a href={b.maps}>Read all {b.count} reviews on Google</a>
        </section>
        <section id="Visit" className="light split">
          <div>
            <h2>Visit us</h2>
            <a href={b.directions}>{address}</a>{" "}
            <button
              onClick={async () => {
                await navigator.clipboard.writeText(address);
                P(true);
              }}
            >
              {copied ? "Copied" : "Copy address"}
            </button>
            <p>{b.plus}</p>
            <Hours />
            <p>{call}</p>
            {b.services.map((s) => (
              <small key={s}>{s}</small>
            ))}
            <p>{order}</p>
          </div>
          <iframe
            loading="lazy"
            title="Restaurant location"
            src={
              "https://maps.google.com/maps?q=" +
              encodeURIComponent(address) +
              "&output=embed"
            }
          />
        </section>
      </main>
      <footer>
        {b.name} · {address} · {b.phone}
        <p>Info from our Google listing</p>
        {!b.isApprovedByOwner && (
          <small>
            Concept site — not yet affiliated with or approved by {b.name}
          </small>
        )}
      </footer>
      <aside>
        <a href={b.tel}>Call</a>
        <a href={b.directions}>Directions</a>
        <a href={b.order} target="_blank" rel="noopener">
          Order ↗
        </a>
      </aside>
    </>
  );
}
document.documentElement.dir = l.dir;
createRoot(document.getElementById("root")!).render(<App />);
