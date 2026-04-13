(function () {
  function chatApiUrl() {
    return (typeof window !== 'undefined' && window.API_BASE) ? window.API_BASE + '/chat' : 'http://localhost:5000/chat';
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      })[c];
    });
  }

  function formatBotHtml(text) {
    var esc = escapeHtml(text);
    esc = esc.replace(
      /tour-detail\.html\?tour=([a-z0-9-]+)/g,
      '<a href="tour-detail.html?tour=$1">View tour →</a>'
    );
    esc = esc.replace(/packages\.html(\?[^ \n<]*)?/g, function (_, q) {
      var href = 'packages.html' + (q || '');
      return '<a href="' + href + '">Browse packages</a>';
    });
    return esc.replace(/\n/g, '<br>');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var fab = document.getElementById('ai-chatbot-fab');
    var panel = document.getElementById('ai-chatbot-panel');
    var closeBtn = document.getElementById('ai-chatbot-close');
    var messagesEl = document.getElementById('ai-chatbot-messages');
    var inputEl = document.getElementById('ai-chatbot-input');
    var sendBtn = document.getElementById('ai-chatbot-send');
    var typingEl = document.getElementById('ai-chatbot-typing');

    if (!fab || !panel || !messagesEl) return;

    function setOpen(open) {
      if (open) {
        panel.classList.add('is-open');
        fab.setAttribute('aria-expanded', 'true');
        panel.setAttribute('aria-hidden', 'false');
      } else {
        panel.classList.remove('is-open');
        fab.setAttribute('aria-expanded', 'false');
        panel.setAttribute('aria-hidden', 'true');
      }
    }

    function addBubble(html, role) {
      var div = document.createElement('div');
      div.className =
        'ai-chat-msg ' +
        (role === 'user' ? 'ai-chat-msg-user' : 'ai-chat-msg-bot');
      if (role === 'user') {
        div.textContent = html;
      } else {
        div.innerHTML = html;
      }
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function setTyping(show, text) {
      if (!typingEl) return;
      typingEl.textContent = show ? (text || 'Thinking…') : '';
    }

    async function sendMessage(text) {
      var trimmed = String(text || '').trim();
      if (!trimmed) return;

      addBubble(trimmed, 'user');
      if (inputEl) inputEl.value = '';
      setTyping(true, 'Thinking…');

      try {
        var res = await fetch(chatApiUrl(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: trimmed })
        });
        var data = await res.json().catch(function () {
          return {};
        });
        setTyping(false);

        if (!res.ok) {
          var errDiv = document.createElement('div');
          errDiv.className = 'ai-chat-msg ai-chat-msg-bot';
          errDiv.textContent =
            (data && data.message) ||
            'Sorry, something went wrong. Is the backend running?';
          messagesEl.appendChild(errDiv);
          messagesEl.scrollTop = messagesEl.scrollHeight;
          return;
        }

        var reply = (data && data.reply) || '';
        addBubble(formatBotHtml(reply), 'bot');
      } catch (e) {
        setTyping(false);
        addBubble(
          'Could not reach the assistant. Start MongoDB and Flask on port 5000, then try again.',
          'bot'
        );
      }
    }

    fab.addEventListener('click', function () {
      var open = !panel.classList.contains('is-open');
      setOpen(open);
      if (open && inputEl) inputEl.focus();
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        setOpen(false);
      });
    }

    if (sendBtn) {
      sendBtn.addEventListener('click', function () {
        sendMessage(inputEl && inputEl.value);
      });
    }

    if (inputEl) {
      inputEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          sendMessage(inputEl.value);
        }
      });
    }

    document.querySelectorAll('.ai-chatbot-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        var msg = chip.getAttribute('data-message');
        if (msg) sendMessage(msg);
      });
    });

    addBubble(
      'Hi! I can suggest tours, help you book, or answer FAQs. Try a quick prompt below.',
      'bot'
    );
  });
})();
