chrome.devtools.panels.create("Inventashif", "", "network.html", (panel) => {
  let view;
  panel.onShown.addListener((window) => {
    view = window;
    view.dispatchEvent(new view.Event("inspector-shown"));
  });
  panel.onHidden.addListener(() => {
    if (view) view.dispatchEvent(new view.Event("inspector-hidden"));
    view = undefined;
  });
});
