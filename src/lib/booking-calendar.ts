/**
 * Vanilla view of the Palma CruiseDateCalendar.
 * The approved source of the month grid is
 * palma-shore-excursions/src/components/booking/CruiseDateCalendar.tsx.
 * Future Astro booking pages should call mountBookingCalendar rather than
 * rendering a <select> of YYYY-MM-DD options.
 */
import { friendlyCruiseDate, monthCells, shiftIsoDate, shiftMonth, shipForDate } from "./cruise-calendar";

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

type Call = { date: string; ship: string };

type Campaign = { date: string; ship: string; source: string; campaign: string };

function readCampaign(search: string): Campaign {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const date = (params.get("date") ?? "").trim();
  const ship = (params.get("ship") ?? "").trim();
  const source = (params.get("utm_source") ?? params.get("src") ?? "").trim();
  const campaign = (params.get("utm_campaign") ?? "").trim();
  return {
    date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : "",
    ship: ship.length > 0 && ship.length <= 80 && !/[<>]/.test(ship) ? ship : "",
    source: /^[A-Za-z0-9._-]{1,40}$/.test(source) ? source : "",
    campaign: /^[A-Za-z0-9._-]{1,40}$/.test(campaign) ? campaign : "",
  };
}

export function mountBookingCalendar(options: {
  root: HTMLElement;
  dateInput: HTMLInputElement;
  shipSelect: HTMLSelectElement;
  selected: HTMLElement;
  rows: readonly Call[];
}): void {
  const calls = options.rows.filter((row) => row.date && row.ship);
  const open = new Set(calls.map((row) => row.date));
  const sorted = [...open].sort();
  const years = [...new Set(sorted.map((iso) => iso.slice(0, 4)))];
  let stored: Partial<Campaign> = {};
  try {
    stored = JSON.parse(sessionStorage.getItem("wat_campaign_v1") || "{}") as Partial<Campaign>;
  } catch {
    stored = {};
  }
  const fromUrl = readCampaign(window.location.search);
  const preferred: Campaign = {
    date: fromUrl.date || stored.date || "",
    ship: fromUrl.ship || stored.ship || "",
    source: fromUrl.source || stored.source || "",
    campaign: fromUrl.campaign || stored.campaign || "",
  };
  let value = open.has(preferred.date) ? preferred.date : "";
  const seed = value || sorted[0] || new Date().toISOString().slice(0, 10);
  let view = { year: Number(seed.slice(0, 4)), month: Number(seed.slice(5, 7)) - 1 };

  function shipsOn(date: string): string[] {
    const names: string[] = [];
    calls.forEach((row) => {
      if (row.date === date && !names.includes(row.ship)) names.push(row.ship);
    });
    return names;
  }

  function fillShips(date: string, preferredShip: string) {
    const ships = shipsOn(date);
    const chosen = shipForDate(ships, preferredShip);
    options.shipSelect.innerHTML = "";
    if (ships.length !== 1) {
      const blank = document.createElement("option");
      blank.value = "";
      blank.textContent = "Select your ship";
      options.shipSelect.append(blank);
    }
    ships.forEach((ship) => {
      const option = document.createElement("option");
      option.value = ship;
      option.textContent = ship;
      options.shipSelect.append(option);
    });
    options.shipSelect.value = chosen;
    options.shipSelect.disabled = ships.length === 0;
  }

  function commit(date: string, preferredShip: string) {
    value = date;
    options.dateInput.value = date;
    options.dateInput.dataset.display = date ? friendlyCruiseDate(date) : "";
    options.selected.textContent = date ? `Selected date ${friendlyCruiseDate(date)}` : "Select a green date";
    fillShips(date, preferredShip);
    const next = {
      date,
      ship: options.shipSelect.value,
      source: preferred.source,
      campaign: preferred.campaign,
    };
    try {
      sessionStorage.setItem("wat_campaign_v1", JSON.stringify(next));
    } catch {
      /* campaign memory is optional */
    }
    options.dateInput.dispatchEvent(new Event("change", { bubbles: true }));
    render();
  }

  function render() {
    const cells = monthCells(view.year, view.month);
    const monthLabel = new Intl.DateTimeFormat("en-GB", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(view.year, view.month, 1)));
    const firstOpen = sorted[0];
    const lastOpen = sorted[sorted.length - 1];
    const viewKey = view.year * 12 + view.month;
    const canPrev = Boolean(firstOpen) && viewKey > Number(firstOpen.slice(0, 4)) * 12 + Number(firstOpen.slice(5, 7)) - 1;
    const canNext = Boolean(lastOpen) && viewKey < Number(lastOpen.slice(0, 4)) * 12 + Number(lastOpen.slice(5, 7)) - 1;
    options.root.innerHTML = "";

    const label = document.createElement("p");
    label.id = "cruise-date-label";
    label.className = "cruise-cal-label";
    label.textContent = "Select your cruise date";
    options.root.append(label);

    const nav = document.createElement("div");
    nav.className = "cruise-cal-nav";
    const prev = document.createElement("button");
    prev.type = "button";
    prev.textContent = "←";
    prev.setAttribute("aria-label", "Previous month");
    prev.disabled = !canPrev;
    prev.addEventListener("click", () => {
      view = shiftMonth(view.year, view.month, -1);
      render();
    });
    const title = document.createElement("p");
    title.className = "cruise-cal-month";
    title.setAttribute("aria-live", "polite");
    title.textContent = monthLabel;
    const next = document.createElement("button");
    next.type = "button";
    next.textContent = "→";
    next.setAttribute("aria-label", "Next month");
    next.disabled = !canNext;
    next.addEventListener("click", () => {
      view = shiftMonth(view.year, view.month, 1);
      render();
    });
    nav.append(prev, title, next);
    options.root.append(nav);

    if (years.length > 1) {
      const yearRow = document.createElement("div");
      yearRow.className = "cruise-cal-years";
      yearRow.setAttribute("role", "group");
      yearRow.setAttribute("aria-label", "Year");
      years.forEach((year) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = year;
        button.setAttribute("aria-pressed", String(view.year) === year ? "true" : "false");
        if (String(view.year) === year) button.className = "is-current";
        button.addEventListener("click", () => {
          const first = sorted.find((iso) => iso.startsWith(year));
          if (!first) return;
          view = { year: Number(year), month: Number(first.slice(5, 7)) - 1 };
          render();
        });
        yearRow.append(button);
      });
      options.root.append(yearRow);
    }

    const heads = document.createElement("div");
    heads.className = "cruise-cal-heads";
    WEEKDAYS.forEach((day) => {
      const span = document.createElement("span");
      span.textContent = day;
      heads.append(span);
    });
    options.root.append(heads);

    const grid = document.createElement("div");
    grid.className = "cruise-cal-grid";
    grid.setAttribute("role", "grid");
    grid.setAttribute("aria-labelledby", "cruise-date-label");
    cells.forEach((iso, index) => {
      if (!iso) {
        const empty = document.createElement("span");
        empty.className = "cruise-day is-empty";
        grid.append(empty);
        return;
      }
      const bookable = open.has(iso);
      const button = document.createElement("button");
      button.type = "button";
      button.className = `cruise-day${bookable ? " is-open" : ""}${value === iso ? " is-selected" : ""}`;
      button.id = `cruise-day-${iso}`;
      button.textContent = String(Number(iso.slice(8, 10)));
      button.setAttribute("role", "gridcell");
      button.setAttribute("aria-label", `${friendlyCruiseDate(iso)}${bookable ? ", open to reserve" : ", not available"}`);
      button.disabled = !bookable;
      button.setAttribute("aria-pressed", value === iso ? "true" : "false");
      button.tabIndex = iso === (value || sorted[0]) ? 0 : -1;
      button.addEventListener("click", () => {
        if (!bookable) return;
        commit(iso, options.shipSelect.value || preferred.ship);
      });
      button.addEventListener("keydown", (event) => {
        const step = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" ? -7 : event.key === "ArrowDown" ? 7 : 0;
        if (!step) return;
        event.preventDefault();
        const moved = shiftIsoDate(iso, step);
        view = { year: Number(moved.slice(0, 4)), month: Number(moved.slice(5, 7)) - 1 };
        render();
        document.getElementById(`cruise-day-${moved}`)?.focus();
      });
      if (index < 0) return;
      grid.append(button);
    });
    options.root.append(grid);

    const hint = document.createElement("p");
    hint.className = "field-hint";
    hint.textContent = "Green dates can be reserved. Grey dates are not available.";
    options.root.append(hint);
  }

  options.shipSelect.addEventListener("change", () => {
    try {
      const raw = JSON.parse(sessionStorage.getItem("wat_campaign_v1") || "{}") as Campaign;
      raw.ship = options.shipSelect.value;
      raw.date = value;
      sessionStorage.setItem("wat_campaign_v1", JSON.stringify(raw));
    } catch {
      /* ignore */
    }
  });

  commit(value, preferred.ship);
}
