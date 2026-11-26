const stops = [
  { phase: 0, label: 'Burger inteiro' },
  { phase: .82, layer: 5, y: .61, label: 'Pão de cima' },
  { phase: 1.35, layer: 4, y: .18, label: 'Folhas' },
  { phase: 1.72, layer: 3, y: -.02, label: 'Tomate' },
  { phase: 2.15, layer: 2, y: -.17, label: 'Queijo' },
  { phase: 3, layer: 1, y: -.37, label: 'Carne' },
  { phase: 4, layer: 0, y: -.68, label: 'Pão da base' },
  { phase: 5, label: 'Burger montado' },
];

export function chapterPhase(chapters) {
  const focus = innerHeight * (innerWidth <= 760 ? .65 : .5);
  const centers = chapters.map(el => {
    const rect = el.getBoundingClientRect();
    return rect.top + rect.height / 2;
  });
  return centers.slice(1).reduce((phase, center, i) =>
    phase + Math.max(0, Math.min(1, (focus - centers[i]) / (center - centers[i]))), 0);
}

export function focusAt(phase) {
  const index = stops.findIndex(stop => stop.phase >= phase);
  const to = stops[index < 0 ? stops.length - 1 : index];
  const from = stops[Math.max(0, index - 1)];
  const fraction = (phase - from.phase) / (to.phase - from.phase || 1);
  const t = Math.max(0, Math.min(1, (fraction - .18) / .64));
  const mix = t * t * (3 - 2 * t);
  return { from, to, mix, label: mix < .5 ? from.label : to.label };
}
