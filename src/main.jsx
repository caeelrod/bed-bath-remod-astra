import { summary } from "./model.js";
import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize,
  Sun,
  Moon,
  Heart,
  Plus,
  X,
  Menu,
  Download,
  Eye,
  EyeOff,
} from "lucide-react";
import { materials, rooms, photo, hasTile } from "./rooms";
import { Plans, Budget, Timeline } from "./Project";
import "./style.css";
import "./project.css";

const pages = {
  tour: "Room tour",
  plans: "Floor plans",
  materials: "Materials",
  budget: "Budget",
  timeline: "Timeline",
};
const pageKey = () =>
  Object.hasOwn(pages, location.hash.slice(1))
    ? location.hash.slice(1)
    : "tour";
const storageKey = "astra-v1";
const initial = {
  saved: [],
  light: false,
  notes: "",
  option: "focus",
  quotes: {},
  paid: {},
  reserve: 20,
  goal: 20000,
  limit: 30000,
  done: [],
};
const ordinal = (i) => String(i + 1).padStart(2, "0");

function Modal({ label, onClose, children, large = false }) {
  const el = useRef(null);
  useEffect(() => {
    const d = el.current;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      className={large ? "large" : ""}
      ref={el}
      aria-label={label}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === el.current) onClose();
      }}
    >
      <div className="dialog-content">
        <button aria-label="Close" onClick={onClose} className="circle close">
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}

function Save({ id, data, update, caption = false }) {
  const active = data.saved.includes(id);
  const label = active ? "Remove from saved" : "Save idea";
  return (
    <button
      className={caption ? "btn outline" : "circle save"}
      aria-label={label}
      aria-pressed={active}
      title={label}
      onClick={() =>
        update({
          saved: active
            ? data.saved.filter((i) => i !== id)
            : [...data.saved, id],
        })
      }
    >
      <Heart fill={active ? "currentColor" : "none"} />
      {caption && (active ? "Saved" : "Save idea")}
    </button>
  );
}

function Sample({ id }) {
  const [, , , x, y] = materials[id];
  return (
    <span
      className={"sample " + id}
      style={{ backgroundPosition: x + "% " + y + "%" }}
    />
  );
}

function Materials({ open, ...props }) {
  return (
    <main className="page two materials">
      <div className="board">
        <img
          src={photo("samples")}
          alt="Walnut, olive plaster, handmade tile, linen, brass, velvet and stone samples"
        />
      </div>
      <section>
        <div className="kicker">Finishes & textiles</div>
        <h1>The palette</h1>
        <p>
          Bring samples home together. Look at them by the window at breakfast,
          then under the bedside lamps after dark.
        </p>
        {Object.entries(materials).map(([id, [name, where]]) => (
          <div className="list-item" key={id}>
            <button className="item-link" onClick={() => open({ id })}>
              <Sample id={id} />
              <span>
                <b>{name}</b>
                <small>{where}</small>
              </span>
              <ArrowUpRight />
            </button>
            <Save id={id} {...props} />
          </div>
        ))}
      </section>
    </main>
  );
}

function Switch({ night, setNight }) {
  return (
    <div className="switch glass">
      <button aria-pressed={!night} onClick={() => setNight(false)}>
        <Sun /> Day
      </button>
      <button aria-pressed={night} onClick={() => setNight(true)}>
        <Moon /> Night
      </button>
    </div>
  );
}
function Tour({ index, select, open, night, setNight, zoom, ...props }) {
  const room = rooms[index];
  const { light } = props.data;
  const [show, setShow] = useState(true);
  const start = useRef(null);
  const change = (delta) =>
    select((index + delta + rooms.length) % rooms.length);
  useEffect(() => {
    const keyboard = (e) => {
      if (
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        (!zoom && document.querySelector("dialog[open]"))
      )
        return;
      if (e.key === "ArrowLeft") change(-1);
      if (e.key === "ArrowRight") change(1);
    };
    window.addEventListener("keydown", keyboard);
    return () => window.removeEventListener("keydown", keyboard);
  });
  const swipe = {
    onTouchStart: (e) => {
      start.current = e.touches.length === 1 ? e.touches[0] : null;
    },
    onTouchEnd: (e) => {
      if (!start.current) return;
      const end = e.changedTouches[0],
        dx = end.clientX - start.current.clientX;
      if (
        Math.abs(dx) > 55 &&
        Math.abs(dx) > Math.abs(end.clientY - start.current.clientY) * 1.7
      )
        change(dx > 0 ? -1 : 1);
      start.current = null;
    },
  };
  const arrows = (
    <div className="arrows">
      <button
        className="circle"
        aria-label="Previous room"
        onClick={() => change(-1)}
      >
        <ArrowLeft />
      </button>
      <span>
        {ordinal(index)} <i>/</i> <em>{ordinal(rooms.length - 1)}</em>
      </span>
      <button
        className="circle"
        aria-label="Next room"
        onClick={() => change(1)}
      >
        <ArrowRight />
      </button>
    </div>
  );
  const images = (
    <div key={room.id} className="image-stack appear">
      <img
        src={photo(room.id, false, light)}
        aria-hidden={night}
        alt={room.name + " concept in daylight"}
      />
      <img
        src={photo(room.id, true, light)}
        aria-hidden={!night}
        alt={room.name + " concept at night"}
        style={{ opacity: night ? 1 : 0 }}
      />
    </div>
  );
  const lighting = <Switch {...{ night, setNight }} />;
  if (zoom)
    return (
      <div className="theater" {...swipe}>
        {images}
        <div className="screen-head">{lighting}</div>
        <div className="screen-foot">
          <h2>{room.name}</h2>
          {arrows}
        </div>
      </div>
    );
  return (
    <main className="tour">
      <section className="intro">
        <div key={room.id} className="appear" aria-live="polite">
          <div className="kicker">
            Primary suite <span>·</span> 2027
          </div>
          <h1>
            <em>The</em> {room.name}
          </h1>
          <p>{room.description}</p>
          {hasTile(room.id) ? (
            <div
              className="swatches tiles"
              role="group"
              aria-label="Preview wall tile"
            >
              {[false, true].map((value) => (
                <button
                  key={String(value)}
                  aria-pressed={light === value}
                  onClick={() => props.update({ light: value })}
                >
                  <Sample id={value ? "sea" : "jade"} />
                  {value ? "Sea glass" : "Moss"}
                </button>
              ))}
            </div>
          ) : (
            <div className="swatches">
              {room.palette.map((id) => (
                <button
                  key={id}
                  title={materials[id][0]}
                  aria-label={materials[id][0]}
                  onClick={() => open({ id })}
                >
                  <Sample id={id} />
                </button>
              ))}
            </div>
          )}
        </div>
        <button className="btn" onClick={() => open({ id: room.id })}>
          Room details <ArrowUpRight />
        </button>
      </section>
      <section className="hero" {...swipe} aria-label="Concept visualization">
        {images}
        <div className="hero-top">
          {lighting}
          <Save {...props} id={room.id} />
        </div>
        {show && (
          <div className="pin-canvas" key={index}>
            {room.pins.map(([x, y, title], i) => (
              <button
                key={title}
                className="pin"
                aria-label={title}
                onClick={() => open({ id: room.id + "-" + i })}
                style={{ left: x + "%", top: y + "%" }}
              >
                <Plus />
                <span>{title}</span>
              </button>
            ))}
          </div>
        )}
        <div className="hero-bottom">
          <button
            className="glass pin-toggle"
            aria-pressed={show}
            onClick={() => setShow(!show)}
          >
            {show ? <EyeOff /> : <Eye />}
            {show ? "Hide details" : "Show details"}
          </button>
          <button
            className="glass circle"
            aria-label="Expand room view"
            onClick={() => open({ zoom: true })}
          >
            <Maximize />
          </button>
        </div>
      </section>
      {arrows}
      <nav className="film" aria-label="Rooms">
        {rooms.map(({ name, id }, i) => (
          <button
            key={id}
            aria-current={index === i ? "true" : undefined}
            onClick={() => select(i)}
          >
            <img src={photo(id, night, light)} alt="" />
            <span>{name}</span>
          </button>
        ))}
      </nav>
    </main>
  );
}
function idea(id) {
  if (Object.hasOwn(materials, id)) {
    const [name, where, copy] = materials[id];
    return { name, where, copy, sample: id };
  }
  const [root, num] = id.split("-");
  const room = rooms.find((r) => r.id === root);
  if (num !== undefined) {
    const [x, y, name, copy] = room.pins[num];
    return { room, name, where: room.name, copy, x, y };
  }
  return {
    room,
    name: "The " + room.name,
    where: "Room concept",
    copy: room.idea,
    details: true,
  };
}
function Detail({ id, night, open, ...props }) {
  const { name, where, copy, sample, room, details, x, y } = idea(id);
  return (
    <>
      {sample ? (
        <div className="swatch-feature">
          <Sample id={sample} />
        </div>
      ) : (
        <div className="detail-photo">
          <img
            style={
              details
                ? {}
                : {
                    transform: "scale(1.7)",
                    transformOrigin: x + "% " + y + "%",
                  }
            }
            src={photo(room.id, night, props.data.light)}
            alt=""
          />
        </div>
      )}
      <section className="padded">
        <div className="kicker">{where}</div>
        <h2>{name}</h2>
        <p>{copy}</p>
        <Save {...props} caption id={id} />
        {room && hasTile(room.id) && (
          <>
            <h3>Tile finish</h3>
            <div className="list-item">
              <button
                className="item-link"
                onClick={() => open({ id: props.data.light ? "sea" : "jade" })}
              >
                <Sample id={props.data.light ? "sea" : "jade"} />
                {props.data.light ? "Sea glass" : "Glazed moss"}
                <ArrowUpRight />
              </button>
              <Save {...props} id={props.data.light ? "sea" : "jade"} />
            </div>
          </>
        )}
        {details && (
          <>
            <h3>In the room</h3>
            {room.pins.map(([, , title], i) => (
              <div className="list-item" key={title}>
                <button
                  className="item-link"
                  onClick={() => open({ id: room.id + "-" + i })}
                >
                  {title}
                  <ArrowUpRight />
                </button>
                <Save {...props} id={room.id + "-" + i} />
              </div>
            ))}
            <h3>Before committing</h3>
            <p>{room.check}</p>
            <a className="btn" href="#plans" onClick={() => open(null)}>
              View floor plans <ArrowRight />
            </a>
          </>
        )}
        <small className="fine">
          {sample
            ? "Concept sample. Confirm the finish in person."
            : "AI concept study. See the schematic for placement and dimensions."}
        </small>
      </section>
    </>
  );
}
function Saved({ open, data, update }) {
  function download() {
    const lines = data.saved.map((id) => {
      const i = idea(id);
      return (
        "## " +
        i.name +
        " · " +
        i.where +
        "\n" +
        i.copy +
        "\n" +
        (i.details ? i.room.check : "")
      );
    });
    const file = new Blob(
      [
        [
          "# Astra · 2027",
          ...lines,
          "## Notes",
          data.notes,
          summary(data),
        ].join("\n\n"),
      ],
      { type: "text/markdown" },
    );
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = "Astra-2027.md";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  }
  return (
    <section className="padded saved">
      <div className="kicker">Primary suite · 2027</div>
      <h2>Saved ideas</h2>
      {!data.saved.length && (
        <p>
          Tap the heart on a room, detail or material to keep it here for your
          next conversation.
        </p>
      )}
      {data.saved.map((id) => {
        const { name, where, sample, room } = idea(id);
        return (
          <div className="list-item" key={id}>
            <button
              className="item-link"
              onClick={() => open({ id, back: true })}
            >
              {sample ? (
                <Sample id={id} />
              ) : (
                <img src={photo(room.id, false, data.light)} alt="" />
              )}
              <span>
                <b>{name}</b>
                <small>{where}</small>
              </span>
            </button>
            <Save {...{ data, update, id }} />
          </div>
        );
      })}
      <label htmlFor="notes">
        <h3>Decision notes</h3>
      </label>
      <textarea
        id="notes"
        value={data.notes}
        placeholder="What would we keep, change or try next?"
        onChange={(e) => update({ notes: e.target.value })}
      />
      <small className="fine">
        Saved in this browser. Download a copy with your ideas, notes, selected
        plan, budget and checklist.
      </small>
      <button className="btn" onClick={download}>
        Download project <Download />
      </button>
    </section>
  );
}

function App() {
  const [page, setPage] = useState(pageKey),
    [index, select] = useState(0),
    [night, setNight] = useState(false),
    [modal, open] = useState(null),
    [menu, setMenu] = useState(false);
  const [local, setLocal] = useState(true);
  const [data, setData] = useState(() => {
    try {
      return { ...initial, ...JSON.parse(localStorage.getItem(storageKey)) };
    } catch {
      return initial;
    }
  });
  const update = (patch) => setData((prev) => ({ ...prev, ...patch }));
  const props = { data, update, open, night, setNight, index, select };
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
    } catch {
      setLocal(false);
    }
  }, [data]);
  useEffect(() => {
    function navigate() {
      setPage(pageKey());
      open(null);
      setMenu(false);
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  useEffect(() => {
    document.title = pages[page] + " · Astra";
  }, [page]);
  return (
    <>
      <header>
        <div className="bar">
          <a
            className="logo"
            href="#tour"
            onClick={() => {
              select(0);
              setMenu(false);
            }}
          >
            <img src="./sun.svg" alt="" />
            Astra
          </a>
          <nav
            className={menu ? "pages expanded" : "pages"}
            aria-label="Project"
          >
            {Object.entries(pages).map(([key, title]) => (
              <a
                key={key}
                aria-current={key === page ? "page" : undefined}
                href={"#" + key}
                onClick={() => setMenu(false)}
              >
                {title}
              </a>
            ))}
          </nav>
          <button
            className="collection"
            onClick={() => {
              setMenu(false);
              open({ saved: true });
            }}
          >
            <Heart /> Saved
            {data.saved.length > 0 && <span>{data.saved.length}</span>}
          </button>
          <button
            className="menu"
            aria-label="Navigation"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      {!local && (
        <div role="alert">
          Browser storage unavailable. Download your project before leaving.
        </div>
      )}
      {page === "tour" ? (
        <Tour {...props} />
      ) : page === "materials" ? (
        <Materials {...props} />
      ) : page === "plans" ? (
        <Plans {...props} />
      ) : page === "budget" ? (
        <Budget {...props} />
      ) : (
        <Timeline {...props} />
      )}
      {modal && (
        <Modal
          key={modal.id || "overlay"}
          large={modal.zoom}
          onClose={() => open(modal.back ? { saved: true } : null)}
          label={
            modal.saved
              ? "Saved ideas"
              : modal.zoom
                ? "Room presentation"
                : idea(modal.id).name
          }
        >
          {modal.saved ? (
            <Saved {...props} />
          ) : modal.zoom ? (
            <Tour zoom {...props} />
          ) : (
            <Detail id={modal.id} {...props} />
          )}
        </Modal>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
