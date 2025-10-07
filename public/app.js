const form = document.getElementById('chat-form');
const input = document.getElementById('message');
const messagesEl = document.getElementById('messages');

function appendMessage(role, text) {
    const item = document.createElement('div');
    item.className = `msg ${role}`;
    item.textContent = text;
    messagesEl.appendChild(item);
    messagesEl.scrollTop = messagesEl.scrollHeight;
}

async function sendMessage(text) {
    appendMessage('user', text);
    appendMessage('bot pending', 'Thinking...');

    try {
        const res = await fetch('/api/chatbot/message', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: text })
        });
        const data = await res.json();

        // remove pending
        const last = messagesEl.querySelector('.msg.bot.pending');
        if (last) last.remove();

        if (!res.ok) {
            const detail = data?.details ? `\nDetails: ${JSON.stringify(data.details)}` : '';
            appendMessage('bot', 'Error: ' + (data?.error || 'Request failed') + detail);
            return;
        }

        const openai = data.openai ?? '';
        const gemini = data.gemini ?? '';

        if (openai) appendMessage('bot', `OpenAI: ${openai}`);
        if (gemini) appendMessage('bot', `Gemini: ${gemini}`);
    } catch (e) {
        const last = messagesEl.querySelector('.msg.bot.pending');
        if (last) last.remove();
        appendMessage('bot', 'Network error: ' + (e?.message || '')); 
    }
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    sendMessage(text);
});

