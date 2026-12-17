// Runs in <head> so the saved or system theme applies before the first paint.
export const themeScript = `<script>
      try {
        const saved = localStorage.getItem('theme');
        const theme = saved === 'dark' || saved === 'light' ? saved : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        document.documentElement.dataset.theme = theme;
      } catch {}
    </script>`;

// Horizontal bar showing how course time splits between theory and practice.
export function renderSplit({ theory, practice }) {
  return `<div class="split" role="img" aria-label="${theory}% თეორია, ${practice}% პრაქტიკა">
  <div class="split-bar" aria-hidden="true"><span class="split-theory" style="width:${theory}%"></span><span class="split-practice" style="width:${practice}%"></span></div>
  <div class="split-legend" aria-hidden="true"><span><i class="split-dot split-theory"></i>თეორია ${theory}%</span><span><i class="split-dot split-practice"></i>პრაქტიკა ${practice}%</span></div>
</div>`;
}

// Groups modules into months of four weekly modules.
export function byMonth(modules) {
  const months = [];
  modules.forEach((module, index) => {
    const month = Math.ceil(module.week / 4);
    (months[month - 1] ??= { month, items: [] }).items.push({ module, index });
  });
  return months.filter(Boolean);
}

export function monthLabel({ month, items }) {
  const weeks = items.map(({ module }) => module.week);
  return `თვე ${month} · კვირები ${Math.min(...weeks)}–${Math.max(...weeks)}`;
}
