import appJson from '../../config/app.json';
import chipsJson from '../../config/chips.json';
import { appSchema, chipsSchema } from '@/config/schema';
import { setShowYear } from '@/utils/metrics';
/** Validates bundled config. Throws with a readable message on any problem. */
export function loadConfig() {
    const app = appSchema.parse(appJson);
    const chips = chipsSchema.parse(chipsJson).chips;
    // Three bands instead of four (no year): `dial.showYear: false`, with `?lines=4` or `?lines=3` in the address to compare the two on the table.
    const lines = typeof window === 'undefined' ? null : new URLSearchParams(window.location.search).get('lines');
    const showYear = lines ? lines !== '3' : app.dial.showYear !== false;
    app.dial.showYear = showYear;
    setShowYear(showYear);
    // The dial keeps its outer edge: the three remaining bands share the width of four.
    if (!showYear)
        app.dial.width = (4 * app.dial.width + app.dial.gap) / 3;
    const ids = new Set();
    for (const c of chips) {
        if (ids.has(c.id))
            throw new Error(`Duplicate chip id: ${c.id}`);
        ids.add(c.id);
    }
    return { app, chips };
}
