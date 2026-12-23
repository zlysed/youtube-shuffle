document.getElementById("open").addEventListener("click", () => {
  const api = globalThis.browser || globalThis.chrome;
  api.tabs.create({url:"https://www.youtube.com/"});
});