// ── Mapa Leaflet – Região Metropolitana do Recife
const map = L.map('mapa-leaflet', {
    center: [-8.05, -34.95],
    zoom: 10,
    scrollWheelZoom: false,
    zoomControl: true
});

// Tile layer com visual clean (CartoDB Positron)
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '© <a href="https://carto.com/">CARTO</a> | © <a href="https://www.openstreetmap.org/">OpenStreetMap</a>',
    maxZoom: 19
}).addTo(map);

// Ícone personalizado
const iconeCidade = L.divIcon({
    className: '',
    html: `<div style="
      width:14px; height:14px;
      background:#1C4E80;
      border:3px solid #fff;
      border-radius:50%;
      box-shadow:0 2px 8px rgba(28,78,128,.5);
    "></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7]
});

const iconeRecife = L.divIcon({
    className: '',
    html: `<div style="
      width:20px; height:20px;
      background:#2e8b57;
      border:3px solid #fff;
      border-radius:50%;
      box-shadow:0 3px 12px rgba(46,139,87,.6);
    "></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

// Cidades da Região Metropolitana
const cidades = [
    { nome: 'Recife', lat: -8.0539, lng: -34.8811, principal: true, desc: 'Capital – área central de atendimento' },
    { nome: 'Olinda', lat: -7.9989, lng: -34.8489, principal: false, desc: 'Região Metropolitana' },
    { nome: 'Jaboatão dos Guararapes', lat: -8.1131, lng: -35.0042, principal: false, desc: 'Região Metropolitana' },
    { nome: 'Paulista', lat: -7.9408, lng: -34.8728, principal: false, desc: 'Região Metropolitana' },
    { nome: 'Caruaru', lat: -8.2760, lng: -35.9753, principal: false, desc: 'Agreste Pernambucano' },
    { nome: 'Camaragibe', lat: -8.0228, lng: -34.9819, principal: false, desc: 'Região Metropolitana' },
    { nome: 'Cabo de Santo Agostinho', lat: -8.2843, lng: -35.0341, principal: false, desc: 'Região Metropolitana' },
    { nome: 'São Lourenço da Mata', lat: -7.9931, lng: -35.0167, principal: false, desc: 'Região Metropolitana' },
    { nome: 'Abreu e Lima', lat: -7.9061, lng: -34.8983, principal: false, desc: 'Região Metropolitana' },
    { nome: 'Igarassu', lat: -7.8345, lng: -34.9053, principal: false, desc: 'Região Metropolitana' },
    { nome: 'Moreno', lat: -8.1178, lng: -35.0924, principal: false, desc: 'Região Metropolitana' },
    { nome: 'Ipojuca', lat: -8.3994, lng: -35.0619, principal: false, desc: 'Região Metropolitana' },
];

cidades.forEach(c => {
    const marker = L.marker([c.lat, c.lng], {
        icon: c.principal ? iconeRecife : iconeCidade
    }).addTo(map);

    marker.bindPopup(`
      <div class="popup-title">📍 ${c.nome}</div>
      <div class="popup-sub">${c.desc}</div>
      <div style="margin-top:.5rem;font-size:.78rem;color:#2e8b57;font-weight:600;">
        ✔ Área atendida pela CeA Ambiental
      </div>
    `);
});

// Círculo de abrangência aproximado
L.circle([-8.05, -34.95], {
    radius: 55000,
    color: '#1C4E80',
    fillColor: '#1C4E80',
    fillOpacity: 0.07,
    weight: 2,
    dashArray: '6 6'
}).addTo(map);













// ── Animação dos contadores
const counters = document.querySelectorAll('.counter');
const speed = 200;

const animateCounters = () => {
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const inc = target / speed;

        const update = () => {
            const count = +counter.innerText;
            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(update, 10);
            } else {
                counter.innerText = target;
            }
        };
        update();
    });
};

// Dispara quando a seção entra na viewport
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            observer.disconnect();
        }
    });
}, { threshold: 0.3 });

const provaSection = document.querySelector('#prova-social');
if (provaSection) observer.observe(provaSection);