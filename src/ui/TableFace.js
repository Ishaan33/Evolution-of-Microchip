import { puckSize } from '@/layout/table';
import { ERA } from '@/ui/tokens';
const SVG = 'http://www.w3.org/2000/svg';
/** The rack around the screen: a socket for each puck, with its year. */
export class TableFace {
    el = document.createElementNS(SVG, 'svg');
    years;
    sockets;
    constructor(app, chips, home) {
        this.el.setAttribute('class', 'layer');
        this.el.setAttribute('viewBox', '0 0 100 100');
        this.el.setAttribute('aria-hidden', 'true');
        this.el.style.zIndex = 1;
        const r = puckSize(app) / 2 + 0.5;
        const r3 = (v) => Math.round(v * 1000) / 1000;
        // The year sits just below its puck, so a real puck standing in the socket never covers it.
        // The title is printed on the bezel, on the curve above the screen where the pucks are kept; in kiosk mode it is clipped away as the real print takes over.
        const tr = 52.5;
        this.el.innerHTML = `
      <g class="arc-title"><path id="arc-title-path" d="M ${50 - tr} 50 A ${tr} ${tr} 0 0 1 ${50 + tr} 50"/><text><textPath href="#arc-title-path" startOffset="50%" text-anchor="middle">EVOLUTION OF THE MICROCHIP</textPath></text></g>
      ${chips.map((_, i) => `<circle cx="${home[i].x}" cy="${home[i].y}" r="${r}" class="socket"/>`).join('')}
      ${chips.map((c, i) => `<text x="${home[i].x}" y="${r3(home[i].y + r + 3.4)}" class="year" style="--a:${ERA[i]}">${c.year}</text>`).join('')}`;
        this.years = [...this.el.querySelectorAll('.year')];
        this.sockets = [...this.el.querySelectorAll('.socket')];
    }
    update({ empty }) {
        this.years.forEach((y, i) => {
            const away = empty[i];
            y.classList.toggle('on', away);
            this.sockets[i].classList.toggle('open', away);
        });
    }
}
