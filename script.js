
document.addEventListener('DOMContentLoaded', function() {
  const ageForm = document.getElementById('ageForm');
  const ageInput = document.getElementById('age');
  ageForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const age = parseInt(ageInput.value, 10);
    let status = '';
    if (age < 18) {
      status = 'not eligible';
    } else {
      status = 'eligible';
    }
    window.location.href = `summit.html?status=${encodeURIComponent(status)}`;
  });
});
     
