const slider = document.getElementById('speed-slider');
const speedVal = document.getElementById('speed-val');
const Reset_B = document.getElementById('Reset_B');

async function init() {

  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  
  // 2. On vérifie si on est bien sur YouTube
  if (tab && tab.url?.includes("youtube.com")) {
    

    try {
      const response = await browser.tabs.sendMessage(tab.id, { action: "getSpeed" });
      
      if (response && response.speed !== undefined) {
        slider.value = response.speed;
        speedVal.innerText = parseFloat(response.speed).toFixed(2) + 'x';
        slider.disabled = false;
        slider.style.opacity = "1";
      }
    } catch (error) {

      speedVal.innerText = "🔁 Refresh the page (F5)";
      slider.disabled = true;
      slider.style.opacity = "0.3";
    }

  } else {
    speedVal.innerText = "outside of YouTube";
    slider.disabled = true;
    slider.style.opacity = "0.3";
  }
}

slider.addEventListener('input', async (e) => {
  const speed = parseFloat(e.target.value);
  speedVal.innerText = speed.toFixed(2) + 'x';

  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  if (tab) {
    browser.tabs.sendMessage(tab.id, { action: "setSpeed", speed: speed }).catch(() => {});
  }
});

Reset_B.addEventListener('click', async () => {
  
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  
  if (tab) {

    speedVal.innerText = "1.00x";
    slider.value = 1.00;
    
    browser.tabs.sendMessage(tab.id, { action: "setSpeed", speed: 1.00 }).catch(() => {});
  }
});

init();
