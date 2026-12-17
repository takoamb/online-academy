// Syllabus page: open or close every module at once, and print every module open.
const modules = [...document.querySelectorAll('.syl-module')];
const toggle = document.querySelector('#toggle-modules');
const update = () => {
  toggle.textContent = modules.every(module => module.open) ? 'ყველას დახურვა' : 'ყველას გახსნა';
};
toggle.hidden = false;
toggle.addEventListener('click', () => {
  const open = !modules.every(module => module.open);
  for (const module of modules) module.open = open;
  update();
});
for (const module of modules) module.addEventListener('toggle', update);

let openBeforePrint = [];
addEventListener('beforeprint', () => {
  openBeforePrint = modules.map(module => module.open);
  for (const module of modules) module.open = true;
});
addEventListener('afterprint', () => {
  modules.forEach((module, index) => { module.open = openBeforePrint[index]; });
  update();
});
