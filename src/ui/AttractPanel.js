import { gsap } from 'gsap';
import { ERA } from '@/ui/tokens';
import { make, prefersReduced } from '@/utils/dom';
/** The empty table, with no chip on show: the years turning over the wafer, the invitation, and a prompt in each dock. */
export class AttractPanel {
    el = make('div', 'attract');
    chips;
    year = make('div', 'big-year');
    shown = null;
    tween = null;
    constructor(chips, docks) {
        this.chips = chips;
        const body = make('div', 'attract-body');
        this.year.ariaHidden = 'true';
        body.append(this.year, make('h1', 'title', 'Unlock the power.'), make('p', 'line', 'Two chips. Two eras. Can you spot the difference?'));
        this.el.append(body);
        // Inside each of the black circles.
        for (const [x, y] of docks) {
            const place = make('p', 'hint low', 'Place chip here.');
            place.style.left = `${x}%`;
            place.style.top = `${y}%`;
            this.el.append(place);
        }
    }
    show(cycle) {
        if (cycle === this.shown)
            return;
        const from = this.shown === null ? this.chips[cycle].year : this.chips[this.shown].year;
        const to = this.chips[cycle].year;
        this.shown = cycle;
        this.year.style.color = ERA[cycle];
        this.tween?.kill();
        const state = { v: from };
        const draw = () => { this.year.textContent = String(Math.round(state.v)); };
        draw();
        // Back to the start of the loop it simply turns over; counting fifty years backwards would read as going back in time.
        this.tween = prefersReduced() || to < from
            ? gsap.set(state, { v: to, onComplete: draw })
            : gsap.to(state, { v: to, duration: 2.4, ease: 'power2.inOut', onUpdate: draw });
    }
    destroy() {
        this.tween?.kill();
        this.el.remove();
    }
}
