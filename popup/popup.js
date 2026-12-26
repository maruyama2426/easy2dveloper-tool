const toggle = document.getElementById("toggle");
const status = document.getElementById("status");

let enabled = false;

async function initialize() {
    try {
        const saved = await chrome.storage.local.get({ enabled: false });
        enabled = saved.enabled;
        toggle.checked = enabled;
        toggle.disabled = false;
    } catch (error) {
        status.textContent = "設定を読み込めませんでした。";
        console.error(error);
    }
}

toggle.addEventListener("change", async () => {
    toggle.disabled = true;
    status.textContent = "";

    try {
        const nextEnabled = toggle.checked;

        await chrome.storage.local.set({ enabled: nextEnabled });

        enabled = nextEnabled;
    } catch (error) {
        toggle.checked = enabled;
        status.textContent = "設定を保存できませんでした。";
        console.error(error);
    } finally {
        toggle.disabled = false;
    }
});

initialize();
