document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('managementForm');
  const button = document.getElementById('management-submit');
  const status = document.getElementById('management-form-status');
  if (!form || !button || !status) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    button.disabled = true;
    status.textContent = 'Sending your message…';

    try {
      const formData = new FormData(form);
      const response = await fetch('/management', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          description: formData.get('description'),
          image: formData.get('image'),
          imageAlt: formData.get('imageAlt'),
          status: formData.get('status'),
          price: formData.get('price')
        })
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'Unable to send your message. Please try again.');
      }

      status.textContent = result.message;
      form.reset();
    } catch (error) {
      console.error('form submission failed:', error);
      status.textContent = error.message || 'An error occurred while submitting the form.';
    } finally {
      button.disabled = false;
    }
  });
});