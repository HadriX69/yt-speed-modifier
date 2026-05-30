browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
  const video = document.querySelector('video');

  if (request.action === "getSpeed") {
    // If a video exists, we return its speed, otherwise we return 1
    sendResponse({ speed: video ? video.playbackRate : 1.00 });
  } 
  
  else if (request.action === "setSpeed") {
    if (video) {
      video.playbackRate = request.speed;
      sendResponse({ success: true });
    } else {
      sendResponse({ success: false });
    }
  }
  
  return true;
});