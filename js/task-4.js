document.querySelector('.login-form').addEventListener('submit', function(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const elements = form.elements;

  const email = elements.email?.value.trim();
  const password = elements.password?.value.trim();


  if (!email || !password) {
    alert('All form fields must be filled in');
    return;
  }

  const formData = {
    email,
    password
  };

  console.log(formData);

  form.reset(); 
});

