const loginForm = document.querySelector('.login-form');

loginForm.addEventListener('submit', handleSubmit);

function handleSubmit(event) {
  event.preventDefault();

  const formElements = event.currentTarget.elements;
  
  const emailInput = formElements.email.value.trim();
  const passwordInput = formElements.password.value.trim();

  if (emailInput === '' || passwordInput === '') {
    alert('All form fields must be filled in');
    return;
  }

  const userData = {
    email: emailInput,
    password: passwordInput,
  };

  console.log(userData);

  event.currentTarget.reset();
}