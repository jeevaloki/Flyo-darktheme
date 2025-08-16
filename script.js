function validate() {
  const email = document.getElementById("getemail").value;
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (pattern.test(email)) {
    alert("valid email address.");
  } else {
    alert("Invalid email address.");
  }
}
