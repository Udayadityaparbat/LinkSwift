document.getElementById('shortenForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const urlInput = document.getElementById('urlInput');
    const resultDiv = document.getElementById('result');
    const shortUrlLink = document.getElementById('shortUrlLink');
    const errorMessage = document.getElementById('errorMessage');
    const errorMsgText = document.getElementById('errorMsgText');
    const submitBtn = document.getElementById('submitBtn');
    const btnSpan = submitBtn.querySelector('span');

    // Reset UI
    resultDiv.classList.add('hidden');
    errorMessage.classList.add('hidden');
    submitBtn.disabled = true;
    btnSpan.textContent = 'Shortening...';

    try {
        const response = await fetch('/shorten', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ url: urlInput.value })
        });

        const data = await response.json();

        if (response.ok) {
            shortUrlLink.href = data.shortUrl;
            shortUrlLink.textContent = data.shortUrl;
            resultDiv.classList.remove('hidden');
            urlInput.value = ''; // Clear input
        } else {
            errorMsgText.textContent = data.error || (data.errors && data.errors[0].msg) || 'Failed to shorten URL';
            errorMessage.classList.remove('hidden');
        }
    } catch (err) {
        errorMsgText.textContent = 'Network error. Please try again.';
        errorMessage.classList.remove('hidden');
    } finally {
        submitBtn.disabled = false;
        btnSpan.textContent = 'Shorten';
    }
});

document.getElementById('copyBtn').addEventListener('click', () => {
    const shortUrl = document.getElementById('shortUrlLink').textContent;
    navigator.clipboard.writeText(shortUrl).then(() => {
        const btn = document.getElementById('copyBtn');
        const originalContent = btn.innerHTML;
        // Show checkmark
        btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
        setTimeout(() => {
            btn.innerHTML = originalContent;
        }, 2000);
    });
});
