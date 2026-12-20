// This script runs inside the isolated, bundled A4 report only.
(() => {
  const pages = Array.from(document.querySelectorAll("section.page"));
  const controls = document.createElement("nav");
  controls.className = "reader-controls";
  controls.setAttribute("aria-label", "Report navigation");
  controls.innerHTML =
    '<button type="button">Contents</button><select aria-label="Go to page"></select><select aria-label="Page zoom"><option value="fit">Fit width</option><option value="1">100%</option><option value="1.5">150%</option><option value="2">200%</option></select>';
  document.body.prepend(controls);
  const [jump, zoom] = controls.querySelectorAll("select");
  const width = pages[0].getBoundingClientRect().width;
  pages.forEach((page, i) => {
    page.id = "report-page-" + (i + 1);
    page.tabIndex = -1;
    page.setAttribute("aria-label", "Page " + (i + 1));
    jump.add(new Option("Page " + (i + 1) + " / " + pages.length, String(i)));
  });
  function go(index) {
    const page = pages[index];
    if (!page) return;
    page.focus({ preventScroll: true });
    window.scrollTo(
      0,
      page.getBoundingClientRect().top +
        window.scrollY -
        controls.offsetHeight -
        8,
    );
  }
  controls.querySelector("button").onclick = () => go(1);
  jump.onchange = () => go(Number(jump.value));
  function fit() {
    const scale =
      zoom.value === "fit"
        ? Math.min(1, (document.documentElement.clientWidth - 12) / width)
        : Number(zoom.value);
    document.documentElement.style.setProperty("--page-scale", String(scale));
  }
  fit();
  zoom.onchange = () => {
    fit();
    go(Number(jump.value));
  };
  window.addEventListener("resize", fit);
  window.addEventListener(
    "scroll",
    () => {
      const index = pages.findIndex(
        (page) =>
          page.getBoundingClientRect().bottom > controls.offsetHeight + 12,
      );
      if (index >= 0) jump.value = String(index);
    },
    { passive: true },
  );
  function activate(node, action) {
    node.tabIndex = 0;
    node.setAttribute("role", "button");
    node.addEventListener("click", action);
    node.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        action();
      }
    });
  }
  document.querySelectorAll(".toc-row").forEach((row) => {
    const index = Number(row.querySelector(".toc-p").textContent) - 1;
    if (pages[index]) activate(row, () => go(index));
  });
  const dialog = document.createElement("dialog");
  dialog.className = "reader-detail";
  dialog.innerHTML =
    '<button type="button" autofocus>Close</button><div tabindex="0" role="region" aria-label="Enlarged figure"></div>';
  document.body.append(dialog);
  dialog.querySelector("button").onclick = () => dialog.close();
  document.querySelectorAll("svg.chart,table.tbl").forEach((item, index) => {
    const name = item.getAttribute("aria-label") || "table " + (index + 1);
    const target = document.createElement("div");
    target.className = "reader-target";
    target.setAttribute("aria-label", "Enlarge " + name);
    item.before(target);
    target.append(item);
    activate(target, () => {
      dialog.setAttribute("aria-label", name);
      dialog.querySelector("div").replaceChildren(item.cloneNode(true));
      dialog.showModal();
      dialog.querySelector("div").scrollTo(0, 0);
    });
  });
})();
