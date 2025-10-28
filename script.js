const themes = ['cyan', 'hotpink', 'yellow', 'violet', 'lime'];
function applyTheme() {
  const multi = localStorage.getItem('multiTheme') === 'true';
  let color = 'cyan';
  if (multi) color = themes[Math.floor(Math.random() * themes.length)];
  document.documentElement.style.setProperty('--accent-color', color);
}
document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  const toggle = document.getElementById('multiThemeToggle');
  if (toggle) {
    toggle.checked = localStorage.getItem('multiTheme') === 'true';
    toggle.addEventListener('change', () => {
      localStorage.setItem('multiTheme', toggle.checked);
      applyTheme();
    });
  }
});
