// Recipe order is also the reading order of the eight ingredient chapters.
export const recipe = [
  { label: 'Pão de Brioche Max', y: .78 },
  { label: 'BKS Sauce', y: .45 },
  { label: 'Cebola caramelizada', y: .34 },
  { label: 'Bacon', y: .20 },
  { label: 'Bife de 180 g + cheddar', y: -.06 },
  { label: 'Alface', y: -.36 },
  { label: 'BKS Sauce', y: -.48 },
  { label: 'Pão de Brioche Max', y: -.68 },
];
const stops = [
  { phase: 0, label: 'Bangô tradicional' },
  ...recipe.map((ingredient, index) => ({
    ...ingredient, phase: index + 1, layer: recipe.length - 1 - index,
  })),
  { phase: recipe.length + 1, label: 'Bangô montado' },
];
export function chapterPhase(chapters) {
  const focus = innerHeight * (innerWidth <= 760 ? .65 : .5);
  // Long chapters (the founders' story and Reel) hold their ingredient in view.
  const transition = innerHeight * (innerWidth <= 760 ? .38 : .65);
  return chapters.slice(1).reduce((phase, chapter) => {
    const distance = focus - chapter.getBoundingClientRect().top;
    return phase + Math.max(0, Math.min(1, .5 + distance / transition));
  }, 0);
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
