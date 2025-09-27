
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault(); 

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const errorMsg = document.getElementById("errorMsg");

 
  function validatePassword(password) {
    const minLength = 8; 
    const regexUppercase = /[A-Z]/; 
    const regexSpecialChar = /[!@#$%^&*(),.?":{}|<>]/; 
    const regexNumbersConsecutive = /(012|123|234|345|456|567|678|789|890|01|12|23|34|45|56|67|78|89|90)/; // No permitir números consecutivos

    if (password.length < minLength) {
      return "La contraseña debe tener al menos 8 caracteres.";
    }
    if (!regexUppercase.test(password)) {
      return "La contraseña debe contener al menos una letra mayúscula.";
    }
    if (!regexSpecialChar.test(password)) {
      return "La contraseña debe contener al menos un carácter especial.";
    }
    if (regexNumbersConsecutive.test(password)) {
      return "La contraseña no puede contener números consecutivos.";
    }

    return null; 
  }

 
  if (username === "admin" && password === "Gabri@z9") {  
    errorMsg.style.color = "green";
    errorMsg.textContent = "Login exitoso!";
  } else {
    const passwordValidation = validatePassword(password);
    if (passwordValidation) {
      errorMsg.style.color = "red";
      errorMsg.textContent = passwordValidation;
    } else {
      errorMsg.textContent = "Usuario o contraseña incorrectos.";
    }
  }
});
