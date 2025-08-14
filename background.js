// Handle keyboard shortcuts
chrome.commands.onCommand.addListener(async (command) => {
  // Get saved preferences
  const { includeTitle, markdownFormat } = await chrome.storage.local.get(['includeTitle', 'markdownFormat']);
  
  // Format URL based on options
  function formatUrl(url, title = '') {
    if (includeTitle && title) {
      if (markdownFormat) {
        return `[${title}](${url})`;
      } else {
        return `${title}\n${url}`;
      }
    }
    return url;
  }

  // Copy text to clipboard using offscreen document
  async function copyToClipboard(text) {
    try {
      // Create offscreen document if it doesn't exist
      try {
        await chrome.offscreen.createDocument({
          url: 'offscreen.html',
          reasons: ['CLIPBOARD'],
          justification: 'Copy URLs to clipboard'
        });
      } catch (e) {
        // Document already exists
      }

      // Send message to offscreen document
      await chrome.runtime.sendMessage({
        type: 'copy-to-clipboard',
        text: text
      });

      return true;
    } catch (error) {
      console.error('Failed to copy:', error);
      
      // Fallback: try using tabs API with activeTab permission
      const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (activeTab) {
        chrome.tabs.sendMessage(activeTab.id, {
          type: 'copy-to-clipboard',
          text: text
        });
      }
      return false;
    }
  }

  // Show notification
  function showNotification(message) {
    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icon48.png',
      title: 'URL Copy Helper',
      message: message,
      priority: 1
    });
  }

  if (command === 'copy-current-url') {
    try {
      const [currentTab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (currentTab) {
        const formatted = formatUrl(currentTab.url, currentTab.title);
        
        // Try to copy using the simpler approach first
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
          if (tabs[0]) {
            chrome.scripting.executeScript({
              target: { tabId: tabs[0].id },
              func: (text) => {
                navigator.clipboard.writeText(text);
              },
              args: [formatted]
            }).then(() => {
              showNotification('현재 탭 URL이 복사되었습니다!');
            }).catch(async () => {
              // Fallback to offscreen document
              const success = await copyToClipboard(formatted);
              if (success) {
                showNotification('현재 탭 URL이 복사되었습니다!');
              }
            });
          }
        });
      }
    } catch (error) {
      console.error('Error copying current URL:', error);
      showNotification('복사 실패. 다시 시도해주세요.');
    }
  } else if (command === 'copy-all-urls') {
    try {
      const tabs = await chrome.tabs.query({ currentWindow: true });
      
      if (tabs.length > 0) {
        const urls = tabs.map(tab => formatUrl(tab.url, tab.title));
        const text = urls.join('\n');
        
        // Try to copy using the simpler approach first
        chrome.tabs.query({ active: true, currentWindow: true }, (activeTabs) => {
          if (activeTabs[0]) {
            chrome.scripting.executeScript({
              target: { tabId: activeTabs[0].id },
              func: (text) => {
                navigator.clipboard.writeText(text);
              },
              args: [text]
            }).then(() => {
              showNotification(`${tabs.length}개 탭 URL이 복사되었습니다!`);
            }).catch(async () => {
              // Fallback to offscreen document
              const success = await copyToClipboard(text);
              if (success) {
                showNotification(`${tabs.length}개 탭 URL이 복사되었습니다!`);
              }
            });
          }
        });
      }
    } catch (error) {
      console.error('Error copying all URLs:', error);
      showNotification('복사 실패. 다시 시도해주세요.');
    }
  }
});

// Handle messages from offscreen document
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'clipboard-write-response') {
    // Handle response if needed
    console.log('Clipboard write:', request.success);
  }
});