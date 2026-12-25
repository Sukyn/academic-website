import { CIRCUIT_COLORS as colors, gateGlyph, svgNode } from '../games/circuit-graphics.js';

export const CORRECTION_SIZE = 40;
export const CORRECTION_LABELS = { H: 'Hadamard (H)', X: 'Pauli X', Z: 'Pauli Z', S: 'Phase gate (S)', SDG: 'Inverse phase gate (S†)' };
const phaseRadius = 11;

// Two circular segments leave a real transparent slit, including over a wire.
function phaseShape(rotation) {
  const gap = Math.asin(2 / phaseRadius);
  return [0, Math.PI].map(offset => {
    const start = rotation + offset + gap, end = rotation + offset + Math.PI - gap;
    const x = phaseRadius * Math.cos(start), y = phaseRadius * Math.sin(start);
    const endX = phaseRadius * Math.cos(end), endY = phaseRadius * Math.sin(end);
    return `M${x} ${y}A${phaseRadius} ${phaseRadius} 0 0 1 ${endX} ${endY}Z`;
  }).join('');
}
const phases = { S: phaseShape(-Math.PI / 4), SDG: phaseShape(Math.PI / 4) };

/** A centred local Clifford gate, including its accessible name. */
export function correctionGlyph(gate, x, y) {
  const group = svgNode('g', { transform: `translate(${x},${y})`, class: 'graph-gate', 'data-gate': gate, role: 'img', 'aria-label': CORRECTION_LABELS[gate] });
  if (phases[gate]) {
    group.appendChild(svgNode('path', { d: phases[gate], fill: colors.z }));
  } else {
    const glyph = gateGlyph(gate);
    glyph.setAttribute('x', '-22'); glyph.setAttribute('y', '-22');
    group.appendChild(glyph);
  }
  return group;
}
