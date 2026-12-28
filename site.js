const copy = document.querySelector('.copy');
if (copy) {
  const email = document.querySelector('.mail');
  const statusText = document.querySelector('.status');
  let timer;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      statusText.textContent = 'Email copied';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(email);
      statusText.textContent = 'Email selected. Use Copy to save it.';
    }
    clearTimeout(timer);
    timer = setTimeout(() => {statusText.textContent = ''}, 3000);
  });
}
