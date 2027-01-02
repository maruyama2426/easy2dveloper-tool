chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "test-menu",
    title: "テストメニュー",
    contexts: ["page"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "test-menu") {
    console.log("メニューがクリックされた");
  }
});