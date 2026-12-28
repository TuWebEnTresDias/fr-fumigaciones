'use strict';
const form = document.querySelector('#contact-form');
const service = document.querySelector('#servicio');
document.querySelectorAll('.select-service').forEach(link => link.addEventListener('click', () => {
  if (service && [...service.options].some(option => option.value === link.dataset.service)) service.value = link.dataset.service;
}));
form?.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const fields = [...new FormData(form)].map(([key, value]) => [key, String(value).trim()]);
  const data = Object.fromEntries(fields);
  if (!data.nombre || !data.zona || !data.detalle) return;
  const message = 'Hola FR Fumigaciones, quisiera consultar por un servicio.\nNombre: ' + data.nombre + '\nZona: ' + data.zona + '\nServicio: ' + data.servicio + '\nConsulta: ' + data.detalle;
  const url = new URL('https://wa.me/5491154298516');
  url.searchParams.set('text',message);
  window.location.assign(url.toString());
});

if (form) { const button = form.querySelector('button[type="submit"]'); if (button) button.disabled = false; }
