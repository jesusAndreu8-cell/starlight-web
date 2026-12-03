// STARLIGHT CAR INTERIORS — interacciones de la página
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Revela las secciones cuando entran en pantalla.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // Visor de la carta gráfica original.
  const posterDialog = document.getElementById("poster-dialog");
  document.querySelector("[data-open-poster]")?.addEventListener("click", () => {
    posterDialog?.showModal();
  });
  document.querySelector("[data-close-poster]")?.addEventListener("click", () => {
    posterDialog?.close();
  });
  posterDialog?.addEventListener("click", (event) => {
    if (event.target === posterDialog) posterDialog.close();
  });

  // Formulario sin servidor: prepara el texto y abre WhatsApp para que el cliente lo envíe.
  // El número de contacto se puede cambiar aquí si STARLIGHT facilita otro.
  const STARLIGHT_WHATSAPP = "34633971206";
  const quoteForm = document.getElementById("quote-form");
  const feedback = document.getElementById("form-feedback");

  quoteForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!quoteForm.reportValidity()) return;

    const data = new FormData(quoteForm);
    const message = [
      "Hola, quiero solicitar un presupuesto de STARLIGHT CAR INTERIORS.",
      "",
      `Nombre: ${data.get("nombre")}`,
      `Teléfono: ${data.get("telefono")}`,
      `Vehículo: ${data.get("vehiculo")}`,
      `Servicio: ${data.get("servicio")}`,
      `Detalles: ${data.get("mensaje") || "Sin detalles adicionales"}`
    ].join("\n");

    const whatsappUrl = `https://wa.me/${STARLIGHT_WHATSAPP}?text=${encodeURIComponent(message)}`;
    if (feedback) feedback.textContent = "Abriendo WhatsApp. Revisa el mensaje y pulsa Enviar.";
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
});


// Efectos de movimiento adicionales: progreso de lectura, halo del cursor y tilt suave.
(() => {
  const progress = document.querySelector(".scroll-progress span");
  const aura = document.querySelector(".pointer-aura");
  let ticking = false;

  const updateScrollProgress = () => {
    if (!progress) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const percent = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, percent))}%`;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollProgress);
      ticking = true;
    }
  }, { passive: true });
  updateScrollProgress();

  if (aura && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    window.addEventListener("pointermove", (event) => {
      aura.style.left = `${event.clientX}px`;
      aura.style.top = `${event.clientY}px`;
    }, { passive: true });
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * 5;
        const rotateX = (0.5 - y) * 5;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }
})();
