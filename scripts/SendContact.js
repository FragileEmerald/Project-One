const form = document.querySelector('.contact__form');
const nameInput = document.querySelector('.contactinput__name');
const emailInput = document.querySelector('.contactinput__mail');
const messageInput = document.querySelector('.contactinput__message');

function showNotification(message, isError = false) {
  const notification = document.createElement('div');
  notification.textContent = message;
  notification.classList.add('button__notification');
  if (isError) notification.classList.add('error');

  document.body.appendChild(notification);

  requestAnimationFrame(() => {
    notification.classList.add('show');
  });

  setTimeout(() => {
    notification.classList.remove('show');
    notification.addEventListener('transitionend', () => notification.remove());
  }, 3000);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  if (!name || !email || !message) {
    showNotification('Пожалуйста, заполните все поля!', true);
    return;
  }

  const payload = { name, email, message };

  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    console.log('Ответ от JSONPlaceholder:', data);

    showNotification('Сообщение отправлено!');

    nameInput.value = '';
    emailInput.value = '';
    messageInput.value = '';
  } catch (error) {
    console.error('Ошибка отправки формы:', error);
    showNotification('Ошибка отправки. Попробуйте снова.', true);
  }
});

