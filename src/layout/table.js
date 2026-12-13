const r3 = (v) => Math.round(v * 1000) / 1000; // trims float noise from SVG attributes
const rad = (deg) => (deg * Math.PI) / 180;
/** Pucks rest in a rack along the lower edge, outside the screen, in date order from left to right. */
export function homePositions(app, count) {
    const { homeRadius, arc: [from, to] } = app.pucks;
    return Array.from({ length: count }, (_, i) => {
        const deg = from + (i * (to - from)) / (count - 1);
        const a = rad(deg);
        return { x: r3(50 + homeRadius * Math.sin(a)), y: r3(50 - homeRadius * Math.cos(a)) };
    });
}
/** A real puck's width in stage percent: it is the same size wherever it sits, and it hides what is under it. */
export const puckSize = ({ pucks, display }) => (pucks.diameterMm / display.diameterMm) * 100;
/** Centre radius of a dial track; track 0 is the innermost. */
export const trackRadius = ({ dial }, track) => dial.inner + dial.width / 2 + track * (dial.width + dial.gap);
/** The trace from the foot of a track down to a dock's rim, in stage percent. Right-hand docks mirror the left. */
export function conduitPath(app, side, track) {
    const [dx, dy] = app.dock.positions[side];
    const flip = (x) => (side === 0 ? x : 100 - x);
    const r = app.dock.radius;
    const a = rad(app.dial.startDeg);
    const tr = trackRadius(app, track);
    const footX = 50 - tr * Math.cos(a);
    const footY = 50 + tr * Math.sin(a);
    // Each trace drops from its foot to its own level, then runs into the dock's left side; outer bands run lowest, so none cross.
    const runY = Math.max(dy + 1.5 + track * 1.7, footY + 1.1);
    const cx = side === 0 ? dx : 100 - dx;
    const ex = cx - Math.sqrt(Math.max(r * r - (runY - dy) ** 2, 0));
    return [[footX, footY], [footX, runY], [ex, runY]].map(([x, y]) => [flip(x), y]);
}
/** 3D heroes: one big chip or two side by side. An empty table shows none. */
export function layoutHeroes(app, chips, slots, count, accents) {
    const { single, pair, shrink } = app.hero;
    const scale = (i) => 1 - shrink * (i / (chips.length - 1));
    return slots.map((s, i) => s && {
        key: `${s.chip.id}-${count}`, chip: s.chip, index: s.index,
        pos: count === 1 ? [single.x, single.y] : [pair.x[i], pair.y],
        w: (count === 1 ? single.width : pair.width) * scale(s.index), accent: accents[s.index], ctl: i,
    }).filter(Boolean);
}
