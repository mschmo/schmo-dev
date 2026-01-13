const contactForm = document.getElementById('contact-form');
const submitButton = document.getElementById('contact-submit');
const notificationsArea = document.getElementById('notifications');
const sendMessageLambdaEndpoint = 'https://yda6chi58f.execute-api.us-east-1.amazonaws.com/prod/contact-email';
// with great power comes great responsibility...
const publicKey = 'MGZRERAQAo225tTRkKJu5arHMK0vICn293v3UeMC';

contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const messageInput = document.getElementById('message');
    if (messageInput.value === '') {
        notificationsArea.style.color = 'red';
        notificationsArea.textContent = 'You have to write something, silly.';
        return;
    }

    const formData = new FormData(contactForm);
    const postData = Object.fromEntries(formData.entries());
    submitButton.disabled = true;
    fetch(sendMessageLambdaEndpoint, {
        method: 'POST',
        headers: {
            'x-api-key': publicKey,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(postData),
    })
    .then(response => response.json())
    .then(data => {
        console.log('Success:', data);
        notificationsArea.style.color = 'green';
        notificationsArea.textContent = 'Thanks for the message!';
        contactForm.style.display = 'none';
    })
    .catch((error) => {
        console.error('Error:', error);
        notificationsArea.style.color = 'red';
        notificationsArea.textContent = 'Crud. An error has occurred. Reload and try again, or give up.';
        contactForm.style.display = 'none';
    });
});
