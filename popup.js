document.addEventListener('DOMContentLoaded', async () => {
  const copyCurrentTabBtn = document.getElementById('copyCurrentTab');
  const copyAllTabsBtn = document.getElementById('copyAllTabs');
  const includeTitleCheckbox = document.getElementById('includeTitle');
  const markdownFormatCheckbox = document.getElementById('markdownFormat');
  const statusDiv = document.getElementById('status');
  const tabCountSpan = document.getElementById('tabCount');

  // Load saved preferences
  chrome.storage.local.get(['includeTitle', 'markdownFormat'], (result) => {
    includeTitleCheckbox.checked = result.includeTitle || false;
    markdownFormatCheckbox.checked = result.markdownFormat || false;
  });

  // Save preferences when changed
  includeTitleCheckbox.addEventListener('change', () => {
    chrome.storage.local.set({ includeTitle: includeTitleCheckbox.checked });
  });

  markdownFormatCheckbox.addEventListener('change', () => {
    chrome.storage.local.set({ markdownFormat: markdownFormatCheckbox.checked });
  });

  // Update tab count
  async function updateTabCount() {
    const tabs = await chrome.tabs.query({ currentWindow: true });
    tabCountSpan.textContent = tabs.length;
  }

  await updateTabCount();

  // Show status message
  function showStatus(message, isSuccess = true) {
    statusDiv.textContent = message;
    statusDiv.className = `status show ${isSuccess ? 'success' : 'error'}`;
    
    setTimeout(() => {
      statusDiv.classList.remove('show');
    }, 2000);
  }

  // Format URL based on options
  function formatUrl(url, title = '') {
    const includeTitle = includeTitleCheckbox.checked;
    const isMarkdown = markdownFormatCheckbox.checked;

    if (includeTitle && title) {
      if (isMarkdown) {
        return `[${title}](${url})`;
      } else {
        return `${title}\n${url}`;
      }
    }
    return url;
  }

  // Copy text to clipboard
  async function copyToClipboard(text) {
    try {
      // Using the Chrome extension clipboard API
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      console.error('Failed to copy:', err);
      return false;
    }
  }

  // Copy current tab URL
  copyCurrentTabBtn.addEventListener('click', async () => {
    try {
      const [currentTab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (currentTab) {
        const formatted = formatUrl(currentTab.url, currentTab.title);
        const success = await copyToClipboard(formatted);
        
        if (success) {
          showStatus('현재 탭 URL이 복사되었습니다!');
        } else {
          showStatus('복사 실패. 다시 시도해주세요.', false);
        }
      }
    } catch (error) {
      console.error('Error:', error);
      showStatus('오류가 발생했습니다.', false);
    }
  });

  // Copy all tabs URLs
  copyAllTabsBtn.addEventListener('click', async () => {
    try {
      const tabs = await chrome.tabs.query({ currentWindow: true });
      
      if (tabs.length > 0) {
        const urls = tabs.map(tab => formatUrl(tab.url, tab.title));
        const text = urls.join('\n');
        const success = await copyToClipboard(text);
        
        if (success) {
          showStatus(`${tabs.length}개 탭 URL이 복사되었습니다!`);
        } else {
          showStatus('복사 실패. 다시 시도해주세요.', false);
        }
      }
    } catch (error) {
      console.error('Error:', error);
      showStatus('오류가 발생했습니다.', false);
    }
  });

  // Listen for tab changes
  chrome.tabs.onCreated.addListener(updateTabCount);
  chrome.tabs.onRemoved.addListener(updateTabCount);
});