
document.addEventListener('DOMContentLoaded', function() {
  const loginBtn = document.getElementById('loginBtn');
  const loginModal = document.getElementById('loginModal');
  const closeModal = document.getElementById('closeModal');
  const form = document.getElementById("formLogin");

  // --- Control del modal ---
  if (loginBtn && loginModal && closeModal) {
    loginBtn.onclick = () => loginModal.style.display = 'block';
    closeModal.onclick = () => loginModal.style.display = 'none';
    window.onclick = (event) => {
      if (event.target === loginModal) {
        loginModal.style.display = 'none';
      }
    };
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const login = document.getElementById("login").value;
      const contrasena = document.getElementById("password").value;



      
      try {
        const res = await fetch("https://egadbacknode3.onrender.com/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cuenta: login, contrasena })
      });


        const data = await res.json().catch(() => ({}));

        if (res.ok && data.usuario?.cuenta) {
          alert("Acceso permitido: " + data.usuario.cuenta);
          const userNameSpan = document.getElementById('userName');
          if (userNameSpan) userNameSpan.textContent = data.usuario.cuenta;
          if (loginModal) loginModal.style.display = 'none';
          localStorage.setItem("cuenta", login);
          localStorage.setItem("contrasena", contrasena);
        } else {
          alert(data?.error ?? `Error ${res.status}`);
        }
      } catch (err) {
        console.error("Error al conectar con el servidor:", err);
        alert("Error de conexión con el servidor");
      }
    });
  }
});
