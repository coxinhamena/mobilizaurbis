document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("loginBtn");

  if (loginBtn) {
    loginBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const usuario = prompt("Digite seu usuário:");
      const senha = prompt("Digite sua senha:");

      if (usuario && senha) {
        alert("Login realizado com sucesso!");
        window.location.href = "principal.html";
      } else {
        alert("Preencha usuário e senha para continuar.");
      }
    });
  }

  // Upload e preview das fotos
  const previewDiv = document.getElementById("preview");
  const inputs = [document.getElementById("uploadFile"), document.getElementById("cameraFile")];

  inputs.forEach(input => {
    if (input) {
      input.addEventListener("change", (event) => {
        const file = event.target.files[0];
        if (file) {
          const img = document.createElement("img");
          img.src = URL.createObjectURL(file);
          previewDiv.innerHTML = ""; // limpa antes
          previewDiv.appendChild(img);
        }
      });
    }
  });
});