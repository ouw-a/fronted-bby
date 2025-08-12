const handleSubmit = (e) => {
  e.preventDefault();

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const userFound = users.find(
    (u) => u.email === email && u.password === password
  );

  if (userFound) {
    localStorage.setItem("user", email);
    navigate("/biblioteca");
  } else {
    alert("Credenciales incorrectas");
  }
};
