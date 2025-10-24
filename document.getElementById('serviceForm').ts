document.getElementById('serviceForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const service = document.getElementById('service').value;
  const date = document.getElementById('date').value;

  const result = document.getElementById('result');
  result.innerText = `Thank you ${name}! Your ${service} service is booked for ${date}. We will contact you soon at ${phone}.`;

  this.reset();
});
