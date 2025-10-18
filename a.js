function calculateAge() {
  const dob = document.getElementById('dob').value;
  if(!dob) return alert("Please select your date of birth!");
  
  const dobDate = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - dobDate.getFullYear();
  const m = today.getMonth() - dobDate.getMonth();
  if(m < 0 || (m === 0 && today.getDate() < dobDate.getDate())) {
    age--;
  }
  document.getElementById('result').innerText = `You are ${age} years old 🎉`;
}