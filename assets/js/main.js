// COMPONENTE MENU
fetch("../../componentes/menu.html")
  .then((res) => res.text())
  .then((html) => {
    document.getElementById("menu").innerHTML = html;

    const path = window.location.pathname.split("/").pop();

    const adminPages = [
      "facturas.html",
      "asesores.html",
      "inhabilitados.html",
      "bloqueados.html",
      "community.html",
    ];

    // 🚀 TOGGLE DEL SIDE NAV SOLO CON CLASES
    const navToggles = document.querySelectorAll(".nav-toggle"),
      nav = document.querySelector("#nav-bar"),
      bodypd = document.querySelector("#body-pd"),
      headerpd = document.querySelector("header"),
      body = document.body;  // <--- agrego referencia al body

    navToggles.forEach(toggle => {
      toggle.addEventListener("click", () => {
        nav.classList.toggle("show");
        bodypd.classList.toggle("body-pd");
        headerpd.classList.toggle("body-pd");

        // Cambia el ícono en TODOS los toggles
        navToggles.forEach(btn => btn.classList.toggle("bx-x"));
      });
    });

    // 🔥 MENÚ DINÁMICO
    const navLinks = document.querySelectorAll("#menu .nav_link");

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href === path) {
        link.classList.add("active");
      }

      // Aquí agrego el manejo de la clase compact al dar click en nav_link
      link.addEventListener("click", () => {
        if (!body.classList.contains("compact")) {
          body.classList.add("compact");
        }
      });

      const submenu = link.nextElementSibling;
      if (submenu && submenu.classList.contains("menuAdministracion")) {
        $(link).on("click", function (e) {
          e.preventDefault();
          e.stopPropagation();

          // 📌 Si el side nav está cerrado, abrirlo primero
          if (!nav.classList.contains("show")) {
            nav.classList.add("show");
            bodypd.classList.add("body-pd");
            headerpd.classList.add("body-pd");
            navToggles.forEach(btn => btn.classList.add("bx-x"));

            // Espera 200ms antes de mostrar el submenú
            setTimeout(() => {
              $(".menuAdministracion").not(submenu).slideUp(300);
              $(submenu).slideToggle(300);
            }, 200);
          } else {
            // Si ya está abierto, abrir/cerrar submenú normal
            $(".menuAdministracion").not(submenu).slideUp(300);
            $(submenu).slideToggle(300);
          }
        });
      }
    });

    $(".menuAdministracion").on("click", function (e) {
      e.stopPropagation();
    });

    $(document).on("click", function () {
      $(".menuAdministracion").slideUp(300);
    });

    // 👇 ELEMENTOS QUE SE OCULTAN EN MÓVIL
    $(".nav-toggle").on("click", function () {
      $("body").toggleClass("compact");

      if (window.innerWidth < 600) {
        $(".nombreUsuario, .btnProspectos, .buscadorContent, .iconosAjustes").toggleClass("d-none");

        const icono = $(".iconoSalir");
        icono.css("top", icono.css("top") === "28px" ? "" : "28px");
      }
    });
  })
  .catch((err) => console.error("Error al cargar el menú:", err));
