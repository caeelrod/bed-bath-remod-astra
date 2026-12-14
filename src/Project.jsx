import React, { useState } from "react";
import { ArrowRight, Check, ChevronDown, TriangleAlert } from "lucide-react";
import { Plan } from "./Plan";
import {
  layout,
  concepts,
  estimate,
  money,
  stages,
  products,
  sketch,
  round,
} from "./model";
import { photo } from "./rooms";
function Entry({ data, update }) {
  return (
    <label className="toggle">
      <input
        type="checkbox"
        checked={!!data.entry}
        onChange={(e) => update({ entry: e.target.checked })}
      />
      Include D · Entry work in budget
    </label>
  );
}
function Choice({ data, update }) {
  return (
    <label className="choice">
      Layout
      <select
        value={data.option}
        onChange={(e) => update({ option: e.target.value })}
      >
        {Object.entries(concepts).map(([id, [code, title]]) => (
          <option key={id} value={id}>
            {code} · {title}
          </option>
        ))}
      </select>
    </label>
  );
}
export function Plans({ data, update, select }) {
  const [existing, setExisting] = useState(false);
  const choice = existing ? "existing" : data.option;
  const plan = layout(choice);
  const { total } = estimate(data);
  return (
    <main className="page two plans">
      <Plan choice={choice} light={data.light} />
      <section>
        <div className="kicker">Study drawings · Inches</div>
        <h1>Floor plans</h1>
        <p>
          Compare the existing footprint with four proposals. Selecting a
          proposal carries its scope into the budget.
        </p>
        <div className="plan-list">
          {Object.entries({
            existing: ["", "Existing shell"],
            ...concepts,
          }).map(([id, [code, title]]) => (
            <button
              key={id}
              aria-pressed={choice === id}
              onClick={() => {
                setExisting(id === "existing");
                if (id !== "existing") update({ option: id });
                if (matchMedia("(max-width:760px)").matches)
                  document
                    .querySelector(".plan-card")
                    .scrollIntoView({ block: "start" });
              }}
            >
              <span>{code || "–"}</span>
              {title}
              <small>
                {id === "existing" ? "Survey" : money(estimate(data, id).total)}
              </small>
            </button>
          ))}
        </div>
        {existing ? (
          <>
            <h3>What we know</h3>
            <p>
              The 138″ interior spans both rooms. The bedroom and bath are 148″
              and 114″ deep, with a 4.5″ partition between. The current openings
              measure 23.5″ and 24″. Confirm the ½″ discrepancy in the wall
              segments.
            </p>
            <p>
              Existing fixtures and ladder are placeholders. The existing
              bedroom furniture and loft are omitted pending survey.
            </p>
          </>
        ) : (
          <>
            <h3>{concepts[choice][1]}</h3>
            <p>{concepts[choice][2]}</p>
            {plan.tub ? (
              <p className="warning">
                <TriangleAlert />
                The red overlap is {Math.abs(plan.spare)}″. The bed and
                nightstands need {plan.run}″ along a wall reduced to{" "}
                {plan.usable}″. Even touching, they cannot fit.
              </p>
            ) : (
              <div className="measures">
                {[
                  [plan.walk, "Foot aisle"],
                  [plan.aisle, "Vanity aisle"],
                  [plan.spare, "Head wall spare"],
                ].map(([n, label]) => (
                  <div key={label}>
                    {n}″<small>{label}</small>
                  </div>
                ))}
              </div>
            )}
            <small>
              {plan.tub
                ? "Check hot-water capacity and the reach-in door beside the entry."
                : "Nominal clearances with drawers closed, before trim and tolerances. Verify the proposed 30″ pockets, header loads, switches and services."}
            </small>
            <a className="btn" href="#budget">
              Review {money(total)} budget <ArrowRight />
            </a>
          </>
        )}
        <details>
          <summary>
            Dimensions & assumptions <ChevronDown />
          </summary>
          <p>
            Owner sketch in inches. The 66″ bath lane is an interpretation.
            Closet depth is inferred at 62.6″. The remaining shower depth is{" "}
            {plan.s}″, about 0.2″ off the separate estimate. Verify walls and
            finished tile faces.
          </p>
          <p>Product drawings, width × depth × height</p>
          {Object.entries(products).map(([id, v], i) => (
            <div className="list-item" key={id}>
              <b>
                {
                  [
                    "Anton queen",
                    "Lilia nightstand × 2",
                    "Anton dresser",
                    "Austin vanity",
                  ][i]
                }
              </b>
              <span>{v.join(" × ")}″</span>
            </div>
          ))}
          <p>
            The vanity drawing shows a centered basin and includes a backsplash.
            Confirm the ordered top and drain. A 72″ cabinet leaves 42″ of the
            long wall for the toilet zone, subject to field and code checks.
          </p>
          <p>
            Gross bedroom floor {round((sketch.width * sketch.bed) / 144)} sq
            ft. Rear zone {round((sketch.width * sketch.bath) / 144)} sq ft
            including partitions. The 3D cutaway uses symbolic heights, generic
            fixtures and schematic joinery. Verify dimensions before ordering.
          </p>
        </details>
        <details>
          <summary>
            D · Entry with any layout <ChevronDown />
          </summary>
          <p>
            Try a bedroom pocket first. Tape the kitchen, laundry and back-door
            paths and test with a basket. Check that the pocket clears framing
            and services. A shift into the laundry needs a measured survey
            first.
          </p>
          <Entry {...{ data, update }} />
          <a href="#tour" className="link" onClick={() => select(4)}>
            View the entry →
          </a>
        </details>
        <small className="fine">
          Study only. Have qualified local professionals verify structure,
          openings, utilities and code requirements before work begins.
        </small>
      </section>
    </main>
  );
}

function Field({ name, value, set, placeholder = "", max = 9999999 }) {
  return (
    <input
      aria-label={name}
      type="number"
      min="0"
      max={max}
      step="1"
      inputMode="numeric"
      placeholder={placeholder}
      value={value ?? ""}
      onChange={(e) => {
        const val = e.target.value;
        if (val === "") set("");
        else if (e.target.validity.valid) set(Number(val));
      }}
    />
  );
}
export function Budget({ data, update }) {
  const { rows, total, subtotal, reserve, paid } = estimate(data);
  const { goal, limit } = data;
  const over = total > limit;
  const length = Math.max(1, goal, limit, total);
  const position = (n) => (100 * n) / length + "%";
  const number = (id, label, max) => (
    <label>
      {label}
      <Field
        name={label}
        value={data[id]}
        max={max}
        set={(val) => update({ [id]: val })}
      />
    </label>
  );
  const edit = (r, group) => (
    <Field
      name={r.title + (group === "paid" ? " paid" : " estimate")}
      value={data[group][r.id]}
      placeholder={group === "paid" ? "0" : String(r.base)}
      set={(v) => update({ [group]: { ...data[group], [r.id]: v } })}
    />
  );
  return (
    <main className="page two budget">
      <section className="board">
        <div className="kicker">Planning allowances · USD</div>
        <h1>Working budget</h1>
        <Choice {...{ data, update }} />
        <Entry {...{ data, update }} />
        <div className="ledger">
          <small>Projected with reserve</small>
          <h2>{money(total)}</h2>
          <div className="meter">
            <div style={{ width: position(total) }} />
            <i style={{ left: position(goal) }} />
            <i style={{ left: position(limit) }} />
          </div>
          <p aria-live="polite">
            {Number(limit) < Number(goal)
              ? "Check your numbers. The ceiling is lower than the target."
              : money(Math.abs(total - goal)) +
                (total > goal ? " above" : " below") +
                " target · " +
                money(Math.abs(total - limit)) +
                (over ? " over" : " below") +
                " ceiling"}
          </p>
          <div className="inputs">
            {number("goal", "Target ($)")}
            {number("limit", "Ceiling ($)")}
            {number("reserve", "Reserve (%)", 100)}
          </div>
        </div>
        <p>
          These are illustrative allowances for a mix of owner and professional
          work. The bed, nightstands, vanity and existing dresser are excluded.
          Add taxes, delivery and uncovered work to the last line.
        </p>
        {data.option === "tub" && (
          <p className="warning">
            <TriangleAlert />
            The tub study has an unresolved furniture conflict.
          </p>
        )}
      </section>
      <section className="costs">
        <h2>Cost breakdown</h2>
        <small>
          Edit an estimate as quotes arrive. Clear it to restore the allowance.
          Shared items carry across plans. Paid amounts track spending
          separately.
        </small>
        <div className="cost-row labels">
          <span>Item</span>
          <span>Estimate $</span>
          <span>Paid $</span>
        </div>
        {rows.map((r) => (
          <div key={r.id} className="cost-row">
            <label>
              {r.title}
              {String(data.quotes[r.id] ?? "") !== "" && (
                <small>Edited · base {money(r.base)}</small>
              )}
              {r.paid > r.amount && <small>Paid exceeds estimate</small>}
            </label>
            {edit(r, "quotes")}
            {edit(r, "paid")}
          </div>
        ))}
        {[
          ["Subtotal", subtotal],
          ["Reserve", reserve],
          ["Projected total", total],
          ["Paid to date", paid],
          [
            total >= paid ? "Remaining projection" : "Over projection",
            Math.abs(total - paid),
          ],
        ].map(([label, n]) => (
          <div className="totals" key={label}>
            {label}
            <b>{money(n)}</b>
          </div>
        ))}
        <small className="fine">
          Stored in this browser. Download a copy from Saved.
        </small>
      </section>
    </main>
  );
}

export function Timeline({ data, update }) {
  const total = stages.flatMap((s) => s[2]).length;
  return (
    <main className="page two timeline">
      <section className="board">
        <div className="kicker">2027 · Proposed sequence</div>
        <h1>Five weeks away</h1>
        <p>
          Reserve the first week for the full crew. Book trades, inspections and
          deliveries before moving out. The five-week goal depends on approvals,
          drying times and what the walls reveal.
        </p>
        <div className="progress">
          <span>
            {data.done.length} of {total} tasks complete
          </span>
          <progress max={total} value={data.done.length} />
        </div>
        <img src={photo("entry")} alt="Concept of the finished entry" />
        <small>
          Updates stay in this browser. Download the checklist from Saved.
        </small>
      </section>
      <section className="stages">
        {stages.map(([week, title, tasks], i) => (
          <article key={week}>
            <div className="kicker">{week}</div>
            <h3>{title}</h3>
            {tasks.map((task, j) => {
              const id = i + "-" + j,
                checked = data.done.includes(id);
              return (
                <label key={id}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      update({
                        done: checked
                          ? data.done.filter((v) => v !== id)
                          : [...data.done, id],
                      })
                    }
                  />
                  <span>{checked && <Check />}</span>
                  <span>{task}</span>
                </label>
              );
            })}
          </article>
        ))}
      </section>
    </main>
  );
}
