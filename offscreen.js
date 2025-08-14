// Handle messages from background script
chrome.runtime.onMessage.addListener(async (request, sender, sendResponse) => {
  if (request.type === 'copy-to-clipboard') {
    try {
      await navigator.clipboard.writeText(request.text);
      chrome.runtime.sendMessage({
        type: 'clipboard-write-response',
        success: true
      });
    } catch (error) {
      console.error('Failed to copy to clipboard:', error);
      chrome.runtime.sendMessage({
        type: 'clipboard-write-response',
        success: false,
        error: error.message
      });
    }
  }
});