export function render(data) {
  const pre = document.createElement("pre");
  pre.textContent = JSON.stringify(data, null, 2);
  document.body.appendChild(pre);
}
