// 1. Cambio de tema Neón
const btnModo = document.getElementById('btn-modo');
btnModo.addEventListener('click', () => {
  document.body.classList.toggle('modo-ultra');
});

// 2. Efecto 3D interactivo al mover el mouse sobre las tarjetas
const tarjetas = document.querySelectorAll('.tilt-card');
tarjetas.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    card.style.transform = `perspective(1000px) rotateX(${-y / 15}deg) rotateY(${x / 15}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
  });
});

// 3. Simulador de proyección en Realidad Aumentada
const botonesJugar = document.querySelectorAll('.btn-jugar');
const estadoAr = document.getElementById('estado-ar');

botonesJugar.forEach(boton => {
  boton.addEventListener('click', () => {
    const nombreJuego = boton.getAttribute('data-juego');
    estadoAr.innerHTML = `Superficie detectada. Proyectando holograma de <strong>${nombreJuego}</strong> en tu entorno...`;
    document.getElementById('visor').scrollIntoView({ behavior: 'smooth' });
  });
});
