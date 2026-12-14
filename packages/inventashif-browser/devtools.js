chrome.devtools.panels.create(
  "Inventashif",
  "icons/icon32.png",
  "performance.html",
  (panel) => {
    let view;
    panel.onShown.addListener((win) => {
      view = win;
    });
    panel.onHidden.addListener(() => {
      view?.dispatchEvent(new view.Event("pause-metrics"));
      view = undefined;
    });
  },
);
