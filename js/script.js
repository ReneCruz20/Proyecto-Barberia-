/* ══ MOCK DATA ══ */
let SERVICES = [{
    id: 1,
    name: 'Corte Clásico',
    description: 'Corte tradicional personalizado de acuerdo con tu estilo y forma de rostro.',
    price: 80,
    duration: '30 min',
    icon: '✂️',
    active: true
}, {
    id: 2,
    name: 'Fade + Diseño',
    description: 'Fade personalizado acompañado de diseño realizado a detalle con navaja.',
    price: 120,
    duration: '45 min',
    icon: '💈',
    active: true
}, {
    id: 3,
    name: 'Corte + Barba',
    description: 'Combo completo: corte de cabello más perfilado o arreglo de barba.',
    price: 150,
    duration: '60 min',
    icon: '🪒',
    active: true
}, {
    id: 4,
    name: 'Arreglo de Barba',
    description: 'Perfilado y degradado de barba con productos premium especializados.',
    price: 80,
    duration: '30 min',
    icon: '🧔',
    active: true
}, {
    id: 5,
    name: 'Corte Kids',
    description: 'Corte especial para los más pequeños. Paciencia y resultado garantizado.',
    price: 60,
    duration: '25 min',
    icon: '👦',
    active: true
}, {
    id: 6,
    name: 'VIP Experience',
    description: 'Corte + barba + tratamiento capilar + masaje de cuero cabelludo.',
    price: 220,
    duration: '90 min',
    icon: '⭐',
    active: false
}, ];
let PROMOTIONS = [{
    id: 1,
    title: '2X1 EN FADE',
    badge: 'Lunes y Martes',
    description: 'Trae a un amigo cualquier lunes o martes y los dos pagan el precio de uno.',
    originalPrice: 240,
    promotionalPrice: 120,
    savings: 120,
    endDate: '2024-12-31',
    active: true,
    currentlyValid: true
}, {
    id: 2,
    title: 'CORTE + BARBA',
    badge: 'Combo del mes',
    description: 'Nuestro combo más popular con $30 de descuento. Cabello y barba juntos.',
    originalPrice: 150,
    promotionalPrice: 120,
    savings: 30,
    endDate: '2024-12-31',
    active: true,
    currentlyValid: true
}, {
    id: 3,
    title: 'PRIMERA VISITA',
    badge: 'Bienvenida',
    description: '¿Primera vez? Obtén 20% de descuento en cualquier servicio. Solo menciona la promo.',
    originalPrice: null,
    promotionalPrice: null,
    savings: null,
    endDate: null,
    active: true,
    currentlyValid: true
}, ];
let GALLERY = [{
    id: 1,
    title: 'Fade Alto',
    category: 'FADE',
    description: 'Degradado alto con diseño',
    icon: '💈',
    color: '#1A1A1A',
    accent: '#C9A84C',
    badge: 'Popular'
}, {
    id: 2,
    title: 'Skin Fade',
    category: 'FADE',
    description: 'Fade al skin',
    icon: '✂️',
    color: '#141414',
    accent: '#E2C36A',
    badge: null
}, {
    id: 3,
    title: 'Corte Clásico',
    category: 'CLASICO',
    description: 'Corte atemporal',
    icon: '💈',
    color: '#1E1E1E',
    accent: '#C9A84C',
    badge: null
}, {
    id: 4,
    title: 'Pompadour',
    category: 'CLASICO',
    description: 'Elegancia clásica',
    icon: '🪒',
    color: '#121212',
    accent: '#E2C36A',
    badge: 'Tendencia'
}, {
    id: 5,
    title: 'Texturizado',
    category: 'MODERNO',
    description: 'Corte moderno',
    icon: '✂️',
    color: '#1A1A1A',
    accent: '#C9A84C',
    badge: null
}, {
    id: 6,
    title: 'Drop Fade',
    category: 'FADE',
    description: 'Drop fade lateral',
    icon: '💈',
    color: '#161616',
    accent: '#E2C36A',
    badge: null
}, {
    id: 7,
    title: 'Barba Perfilada',
    category: 'BARBA',
    description: 'Perfilado navaja',
    icon: '🪒',
    color: '#1E1E1E',
    accent: '#C9A84C',
    badge: 'Nuevo'
}, {
    id: 8,
    title: 'Mid Fade',
    category: 'MODERNO',
    description: 'Mid fade + diseño',
    icon: '💈',
    color: '#121212',
    accent: '#E2C36A',
    badge: '⭐ TOP'
}, ];
let APPOINTMENTS = [{
    id: 1,
    clientName: 'Carlos Mendoza',
    phone: '55 1234 5678',
    serviceId: 1,
    serviceName: 'Corte Clásico',
    appointmentDate: '2024-08-14',
    appointmentTime: '10:00',
    price: 80,
    status: 'COMPLETADA',
    email: ''
}, {
    id: 2,
    clientName: 'Andrés López',
    phone: '55 9876 5432',
    serviceId: 2,
    serviceName: 'Fade + Diseño',
    appointmentDate: '2024-08-14',
    appointmentTime: '11:30',
    price: 120,
    status: 'CONFIRMADA',
    email: ''
}, {
    id: 3,
    clientName: 'Miguel Torres',
    phone: '55 5555 1234',
    serviceId: 3,
    serviceName: 'Corte + Barba',
    appointmentDate: '2024-08-14',
    appointmentTime: '13:00',
    price: 150,
    status: 'PENDIENTE',
    email: ''
}, {
    id: 4,
    clientName: 'Luis Ramírez',
    phone: '55 4444 3333',
    serviceId: 1,
    serviceName: 'Corte Clásico',
    appointmentDate: '2024-08-15',
    appointmentTime: '10:00',
    price: 80,
    status: 'PENDIENTE',
    email: ''
}, {
    id: 5,
    clientName: 'Roberto Silva',
    phone: '55 7777 8888',
    serviceId: 4,
    serviceName: 'Arreglo de Barba',
    appointmentDate: '2024-08-15',
    appointmentTime: '11:00',
    price: 80,
    status: 'PENDIENTE',
    email: ''
}, {
    id: 6,
    clientName: 'Jorge Castillo',
    phone: '55 2222 9999',
    serviceId: 2,
    serviceName: 'Fade + Diseño',
    appointmentDate: '2024-08-16',
    appointmentTime: '15:00',
    price: 120,
    status: 'PENDIENTE',
    email: ''
}, ];
let nxtId = {
    s: 7,
    p: 4,
    g: 9,
    a: 7
};
let loggedIn = false;
let editItem = null;
let galCat = 'all';
/* ══ NAV ══ */
function showView(id) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const el = document.getElementById(id);
    if (el)
        el.classList.add('active');
    document.getElementById('adminApp').classList.remove('active');
}
function goAdmin() {
    loggedIn ? openAdminPanel() : showView('loginView');
}
function openAdminPanel() {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById('adminApp').classList.add('active');
    loadDashboard();
}
function scrollSec(id) {
    const el = document.querySelector(id);
    if (el)
        el.scrollIntoView({
            behavior: 'smooth'
        });
}
function toggleMob() {
    const m = document.getElementById('mobileMenu');
    m.style.display = m.style.display === 'none' ? 'block' : 'none';
}
function closeMob() {
    document.getElementById('mobileMenu').style.display = 'none';
}
window.addEventListener('scroll', () => document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 60), {
    passive: true
});
/* ══ LOGIN ══ */
function doLogin() {
    const u = document.getElementById('loginUser').value;
    const p = document.getElementById('loginPass').value;
    document.getElementById('loginErr').style.display = 'none';
    if (u === 'admin' && p === 'admin123') {
        loggedIn = true;
        openAdminPanel();
        toast('Bienvenido admin ✦');
    } else
        document.getElementById('loginErr').style.display = 'block';
}
function doLogout() {
    loggedIn = false;
    showView('publicSite');
    toast('Sesión cerrada');
}
/* ══ ADMIN NAV ══ */
const admTitles = {
    dashboard: 'Dashboard',
    services: 'Servicios',
    promotions: 'Promociones',
    gallery: 'Galería',
    appointments: 'Citas'
};
function showAdminView(v) {
    document.querySelectorAll('.admin-view').forEach(x => x.classList.remove('active'));
    document.querySelectorAll('.si').forEach(b => b.classList.remove('active'));
    document.getElementById('view-' + v).classList.add('active');
    document.querySelector('[data-view="' + v + '"]').classList.add('active');
    document.getElementById('topbarTitle').textContent = admTitles[v];
    if (v === 'dashboard')
        loadDashboard();
    if (v === 'services')
        renderSvcs();
    if (v === 'promotions')
        renderPromos();
    if (v === 'gallery')
        renderGalAdmin();
    if (v === 'appointments')
        renderAppts();
    if (window.innerWidth < 992)
        document.getElementById('sidebar').classList.remove('open');
}
function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
}
/* ══ DASHBOARD ══ */
function loadDashboard() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('d-today').textContent = APPOINTMENTS.filter(a => a.appointmentDate === today).length;
    document.getElementById('d-pending').textContent = APPOINTMENTS.filter(a => a.status === 'PENDIENTE').length;
    document.getElementById('d-done').textContent = APPOINTMENTS.filter(a => a.status === 'COMPLETADA').length;
    document.getElementById('d-svcs').textContent = SERVICES.length;
    document.getElementById('d-promos').textContent = PROMOTIONS.filter(p => p.active).length;
    document.getElementById('d-gallery').textContent = GALLERY.length;
    const upcoming = APPOINTMENTS.filter(a => a.appointmentDate >= today && a.status !== 'CANCELADA').sort( (a, b) => a.appointmentDate.localeCompare(b.appointmentDate) || a.appointmentTime.localeCompare(b.appointmentTime)).slice(0, 6);
    const ul = document.getElementById('upcomingList');
    const sbMap = {
        PENDIENTE: 'b-pending',
        CONFIRMADA: 'b-confirmed',
        COMPLETADA: 'b-done',
        CANCELADA: 'b-cancelled'
    };
    ul.innerHTML = upcoming.length === 0 ? '<p style="color:var(--white-dim);font-size:.84rem">No hay próximas citas.</p>' : upcoming.map(a => `<div class="uitem"><div class="u-time">${a.appointmentTime}</div><div class="u-info"><div class="u-name">${a.clientName}</div><div class="u-svc">${a.serviceName} &middot; ${a.appointmentDate}</div></div><div class="u-price">$${a.price}</div><span class="${sbMap[a.status]}" style="margin-left:8px;font-size:.63rem">${a.status}</span></div>`).join('');
}
/* ══ PUBLIC SERVICES ══ */
function renderPublicSvcs() {
    const g = document.getElementById('servicesGrid');
    const active = SERVICES.filter(s => s.active);
    g.innerHTML = active.length === 0 ? '<p style="color:var(--white-dim);text-align:center;grid-column:1/-1">No hay servicios disponibles.</p>' : active.map(s => `<div class="svc-card fade-in"><div class="svc-icon">${s.icon}</div><div class="svc-name">${s.name}</div><div class="svc-desc">${s.description}</div><div class="svc-meta"><span class="svc-price">$${s.price}</span><span class="svc-dur">&#9201; ${s.duration}</span></div><button class="svc-btn" onclick="scrollSec('#citas');setTimeout(()=>{document.getElementById('f-service').value='${s.id}';updateSummary()},400)">Agendar</button></div>`).join('');
}
/* ══ PUBLIC PROMOS ══ */
function renderPublicPromos() {
    const g = document.getElementById('promosGrid');
    const active = PROMOTIONS.filter(p => p.active && p.currentlyValid);
    g.innerHTML = active.length === 0 ? '<div class="col-12 text-center py-4" style="color:var(--white-dim)">No hay promociones activas.</div>' : active.map(p => `<div class="col-lg-4 col-md-6"><div class="promo-card fade-in"><span class="promo-badge">${p.badge || 'Especial'}</span><div class="promo-title">${p.title}</div><div class="promo-desc">${p.description}</div><div class="promo-prices">${p.originalPrice ? `<span class="promo-orig">$${p.originalPrice}</span>` : ''}<span class="promo-final">${p.promotionalPrice ? '$' + p.promotionalPrice : '20% OFF'}</span>${p.savings ? `<span class="promo-save">Ahorras $${p.savings}</span>` : ''}</div><button class="promo-btn" onclick="scrollSec('#citas')">Agendar con promo</button></div></div>`).join('');
}
/* ══ PUBLIC GALLERY ══ */
function renderPublicGallery(cat) {
    galCat = cat || 'all';
    document.querySelectorAll('.gf-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === galCat));
    const filtered = galCat === 'all' ? GALLERY : GALLERY.filter(g => g.category === galCat);
    const grid = document.getElementById('galleryGrid');
    grid.innerHTML = filtered.length === 0 ? '<p style="color:var(--white-dim);grid-column:1/-1;text-align:center">Sin imágenes.</p>' : filtered.map(g => `<div class="gal-card fade-in">${g.badge ? `<span class="gal-badge">${g.badge}</span>` : ''}<div class="gal-placeholder" style="background:${g.color};height:100%"><span style="font-size:3.2rem;position:relative;z-index:1">${g.icon}</span><p style="color:${g.accent};font-size:.62rem;letter-spacing:2px;margin-top:8px;position:relative;z-index:1">${g.title.toUpperCase()}</p></div><div class="gal-overlay"><div class="gal-info"><h5>${g.title}</h5><p>${g.category}</p></div></div></div>`).join('');
}
document.querySelectorAll('.gf-btn').forEach(b => b.addEventListener('click', () => renderPublicGallery(b.dataset.cat)));
/* ══ FORM ══ */
function populateForm() {
    const ss = document.getElementById('f-service');
    ss.innerHTML = '<option value="">— Selecciona —</option>' + SERVICES.filter(s => s.active).map(s => `<option value="${s.id}" data-price="${s.price}" data-dur="${s.duration}">${s.name} — $${s.price}</option>`).join('');
    const ps = document.getElementById('f-promo');
    ps.innerHTML = '<option value="">Sin promoción</option>' + PROMOTIONS.filter(p => p.active && p.currentlyValid).map(p => `<option value="${p.id}">${p.title}</option>`).join('');
    document.getElementById('f-date').min = new Date().toISOString().split('T')[0];
}
function updateSummary() {
    const ss = document.getElementById('f-service');
    const so = ss.options[ss.selectedIndex];
    document.getElementById('s-svc').textContent = so && so.value ? so.text.split('—')[0].trim() : '—';
    document.getElementById('s-dur').textContent = so && so.value ? so.dataset.dur : '—';
    document.getElementById('s-price').textContent = so && so.value ? '$' + so.dataset.price : '—';
    document.getElementById('s-date').textContent = document.getElementById('f-date').value || '—';
    document.getElementById('s-time').textContent = document.getElementById('f-time').value || '—';
}
function submitAppt() {
    const name = document.getElementById('f-name').value.trim();
    const phone = document.getElementById('f-phone').value.trim();
    const svcId = document.getElementById('f-service').value;
    const date = document.getElementById('f-date').value;
    const time = document.getElementById('f-time').value;
    if (!name || !phone || !svcId || !date || !time) {
        toast('Completa los campos requeridos (*)', 'error');
        return;
    }
    const svc = SERVICES.find(s => s.id == svcId);
    APPOINTMENTS.push({
        id: nxtId.a++,
        clientName: name,
        phone,
        email: document.getElementById('f-email').value,
        serviceId: parseInt(svcId),
        serviceName: svc.name,
        appointmentDate: date,
        appointmentTime: time,
        price: svc.price,
        comments: document.getElementById('f-comments').value,
        status: 'PENDIENTE'
    });
    toast('✅ ¡Cita agendada exitosamente! Te contactaremos pronto.');
    ['f-name', 'f-phone', 'f-email', 'f-comments'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('f-service').value = '';
    document.getElementById('f-date').value = '';
    document.getElementById('f-time').value = '';
    updateSummary();
}
/* ══ SERVICES ADMIN ══ */
function renderSvcs() {
    document.getElementById('svcsBody').innerHTML = SERVICES.map(s => `<tr><td><strong>${s.name}</strong><br/><small style="color:var(--white-dim)">${s.description.substring(0, 45)}...</small></td><td style="color:var(--gold);font-family:var(--font-d);font-size:1.1rem">$${s.price}</td><td>${s.duration}</td><td><span class="${s.active ? 'b-active' : 'b-inactive'}">${s.active ? 'Activo' : 'Inactivo'}</span></td><td><button class="ab edit" onclick="openSvcModal(${s.id})">✏️</button><button class="ab" onclick="toggleSvc(${s.id})" title="${s.active ? 'Desactivar' : 'Activar'}">${s.active ? '🔴' : '🟢'}</button><button class="ab del" onclick="confirmDel('service',${s.id})">🗑️</button></td></tr>`).join('');
}
function toggleSvc(id) {
    const s = SERVICES.find(x => x.id === id);
    if (s) {
        s.active = !s.active;
        renderSvcs();
        renderPublicSvcs();
        populateForm();
        toast(`Servicio ${s.active ? 'activado' : 'desactivado'}`);
    }
}
function openSvcModal(id=null) {
    const s = id ? SERVICES.find(x => x.id === id) : null;
    editItem = {
        type: 'service',
        id
    };
    document.getElementById('modalContent').innerHTML = `<h4 class="modal-title">${s ? 'Editar' : 'Nuevo'} Servicio</h4>    <div class="mfg"><label class="ml">Nombre *</label><input class="mi" id="mn" value="${s ? s.name : ''}"/></div>    <div class="mfg"><label class="ml">Descripción</label><textarea class="mi" id="md" rows="3">${s ? s.description : ''}</textarea></div>    <div class="row g-2"><div class="col-6"><div class="mfg"><label class="ml">Precio ($) *</label><input class="mi" id="mpr" type="number" value="${s ? s.price : ''}"/></div></div>    <div class="col-6"><div class="mfg"><label class="ml">Duración *</label><input class="mi" id="mdu" value="${s ? s.duration : ''}"/></div></div></div>    <div class="mfg"><label class="ml">Ícono (emoji)</label><input class="mi" id="mic" value="${s ? s.icon : '✂️'}"/></div>    <div class="mfg"><label class="ml">Estado</label><select class="mi" id="mac"><option value="true" ${!s || s.active ? 'selected' : ''}>Activo</option><option value="false" ${s && !s.active ? 'selected' : ''}>Inactivo</option></select></div>    <div class="modal-footer"><button class="btn-cancel" onclick="closeModal()">Cancelar</button><button class="btn-save" onclick="saveSvc()">Guardar</button></div>`;
    openModal();
}
function saveSvc() {
    const name = document.getElementById('mn').value.trim();
    const price = parseFloat(document.getElementById('mpr').value);
    const dur = document.getElementById('mdu').value.trim();
    if (!name || !price || !dur) {
        toast('Completa los campos requeridos', 'error');
        return;
    }
    const data = {
        name,
        description: document.getElementById('md').value,
        price,
        duration: dur,
        icon: document.getElementById('mic').value || '✂️',
        active: document.getElementById('mac').value === 'true'
    };
    if (editItem.id) {
        Object.assign(SERVICES.find(x => x.id === editItem.id), data);
        toast('Servicio actualizado ✅');
    } else {
        SERVICES.push({
            id: nxtId.s++,
            ...data
        });
        toast('Servicio creado ✅');
    }
    closeModal();
    renderSvcs();
    renderPublicSvcs();
    populateForm();
}
/* ══ PROMOS ADMIN ══ */
function renderPromos() {
    document.getElementById('promosBody').innerHTML = PROMOTIONS.map(p => `<tr><td><strong>${p.title}</strong></td><td>${p.originalPrice ? '$' + p.originalPrice : '—'}</td><td style="color:var(--gold);font-family:var(--font-d)">${p.promotionalPrice ? '$' + p.promotionalPrice : '20% OFF'}</td><td style="color:var(--green)">${p.savings ? '$' + p.savings : '—'}</td><td style="font-size:.76rem">${p.endDate || 'Sin límite'}</td><td><span class="${p.active ? 'b-active' : 'b-inactive'}">${p.active ? 'Activa' : 'Inactiva'}</span></td><td><button class="ab edit" onclick="openPromoModal(${p.id})">✏️</button><button class="ab" onclick="togglePromo(${p.id})">${p.active ? '🔴' : '🟢'}</button><button class="ab del" onclick="confirmDel('promo',${p.id})">🗑️</button></td></tr>`).join('');
}
function togglePromo(id) {
    const p = PROMOTIONS.find(x => x.id === id);
    if (p) {
        p.active = !p.active;
        renderPromos();
        renderPublicPromos();
        toast(`Promoción ${p.active ? 'activada' : 'desactivada'}`);
    }
}
function openPromoModal(id=null) {
    const p = id ? PROMOTIONS.find(x => x.id === id) : null;
    editItem = {
        type: 'promo',
        id
    };
    document.getElementById('modalContent').innerHTML = `<h4 class="modal-title">${p ? 'Editar' : 'Nueva'} Promoción</h4>    <div class="mfg"><label class="ml">Título *</label><input class="mi" id="mt" value="${p ? p.title : ''}"/></div>    <div class="mfg"><label class="ml">Badge/Etiqueta</label><input class="mi" id="mb" value="${p ? p.badge || '' : ''}"/></div>    <div class="mfg"><label class="ml">Descripción</label><textarea class="mi" id="mdesc" rows="3">${p ? p.description : ''}</textarea></div>    <div class="row g-2">      <div class="col-6"><div class="mfg"><label class="ml">Precio original</label><input class="mi" id="morig" type="number" value="${p && p.originalPrice ? p.originalPrice : ''}"/></div></div>      <div class="col-6"><div class="mfg"><label class="ml">Precio promo</label><input class="mi" id="mprom" type="number" value="${p && p.promotionalPrice ? p.promotionalPrice : ''}"/></div></div>      <div class="col-6"><div class="mfg"><label class="ml">Fecha fin</label><input class="mi" id="mend" type="date" value="${p && p.endDate ? p.endDate : ''}"/></div></div>    </div>    <div class="mfg"><label class="ml">Estado</label><select class="mi" id="mact"><option value="true" ${!p || p.active ? 'selected' : ''}>Activa</option><option value="false" ${p && !p.active ? 'selected' : ''}>Inactiva</option></select></div>    <div class="modal-footer"><button class="btn-cancel" onclick="closeModal()">Cancelar</button><button class="btn-save" onclick="savePromo()">Guardar</button></div>`;
    openModal();
}
function savePromo() {
    const title = document.getElementById('mt').value.trim();
    if (!title) {
        toast('El título es requerido', 'error');
        return;
    }
    const orig = parseFloat(document.getElementById('morig').value) || null;
    const prom = parseFloat(document.getElementById('mprom').value) || null;
    const data = {
        title,
        badge: document.getElementById('mb').value,
        description: document.getElementById('mdesc').value,
        originalPrice: orig,
        promotionalPrice: prom,
        savings: orig && prom ? orig - prom : null,
        endDate: document.getElementById('mend').value || null,
        active: document.getElementById('mact').value === 'true',
        currentlyValid: true
    };
    if (editItem.id) {
        Object.assign(PROMOTIONS.find(x => x.id === editItem.id), data);
        toast('Promoción actualizada ✅');
    } else {
        PROMOTIONS.push({
            id: nxtId.p++,
            ...data
        });
        toast('Promoción creada ✅');
    }
    closeModal();
    renderPromos();
    renderPublicPromos();
}
/* ══ GALLERY ADMIN ══ */
function renderGalAdmin() {
    const g = document.getElementById('galAdminGrid');
    g.innerHTML = GALLERY.map(g => `<div class="gadm-card"><div class="gadm-img" style="background:${g.color}">${g.icon}</div><div class="gadm-info"><div class="gadm-title">${g.title}</div><div class="gadm-cat">${g.category}</div><div class="gadm-actions"><button class="gadm-btn edit" onclick="openGalModal(${g.id})">✏️ Editar</button><button class="gadm-btn del" onclick="confirmDel('gallery',${g.id})">🗑️</button></div></div></div>`).join('');
}
function openGalModal(id=null) {
    const g = id ? GALLERY.find(x => x.id === id) : null;
    editItem = {
        type: 'gallery',
        id
    };
    document.getElementById('modalContent').innerHTML = `<h4 class="modal-title">${g ? 'Editar' : 'Agregar'} Foto</h4>    <div class="mfg"><label class="ml">Título *</label><input class="mi" id="mgt" value="${g ? g.title : ''}"/></div>    <div class="mfg"><label class="ml">Categoría *</label><select class="mi" id="mgc">${['FADE', 'CLASICO', 'MODERNO', 'BARBA'].map(c => `<option value="${c}" ${g && g.category === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>    <div class="mfg"><label class="ml">Descripción</label><textarea class="mi" id="mgd" rows="2">${g ? g.description || '' : ''}</textarea></div>    <div class="mfg"><label class="ml">Ícono (emoji)</label><input class="mi" id="mgi" value="${g ? g.icon || '💈' : '💈'}"/></div>    <div class="mfg"><label class="ml">Badge</label><input class="mi" id="mgb" value="${g ? g.badge || '' : ''}" placeholder="Popular, Nuevo, Tendencia..."/></div>    <div class="modal-footer"><button class="btn-cancel" onclick="closeModal()">Cancelar</button><button class="btn-save" onclick="saveGal()">Guardar</button></div>`;
    openModal();
}
function saveGal() {
    const title = document.getElementById('mgt').value.trim();
    if (!title) {
        toast('El título es requerido', 'error');
        return;
    }
    const colors = ['#1A1A1A', '#141414', '#0F0F0F', '#1E1E1E', '#121212'];
    const accents = ['#C9A84C', '#E2C36A'];
    const data = {
        title,
        category: document.getElementById('mgc').value,
        description: document.getElementById('mgd').value,
        icon: document.getElementById('mgi').value || '💈',
        badge: document.getElementById('mgb').value || null,
        color: colors[Math.floor(Math.random() * colors.length)],
        accent: accents[Math.floor(Math.random() * accents.length)]
    };
    if (editItem.id) {
        Object.assign(GALLERY.find(x => x.id === editItem.id), data);
        toast('Foto actualizada ✅');
    } else {
        GALLERY.push({
            id: nxtId.g++,
            ...data
        });
        toast('Foto agregada ✅');
    }
    closeModal();
    renderGalAdmin();
    renderPublicGallery(galCat);
}
/* ══ APPOINTMENTS ADMIN ══ */
function renderAppts() {
    const fd = document.getElementById('filterDate').value;
    const fs = document.getElementById('filterStatus').value;
    let list = [...APPOINTMENTS];
    if (fd)
        list = list.filter(a => a.appointmentDate === fd);
    if (fs)
        list = list.filter(a => a.status === fs);
    list.sort( (a, b) => b.appointmentDate.localeCompare(a.appointmentDate) || b.appointmentTime.localeCompare(a.appointmentTime));
    const sbMap = {
        PENDIENTE: 'b-pending',
        CONFIRMADA: 'b-confirmed',
        COMPLETADA: 'b-done',
        CANCELADA: 'b-cancelled'
    };
    const tbody = document.getElementById('apptsBody');
    tbody.innerHTML = list.length === 0 ? '<tr><td colspan="8" style="text-align:center;color:var(--white-dim);padding:28px">No hay citas</td></tr>' : list.map(a => `<tr><td><strong>${a.clientName}</strong></td><td>${a.phone}</td><td>${a.serviceName}</td><td>${a.appointmentDate}</td><td>${a.appointmentTime}</td><td style="color:var(--gold);font-family:var(--font-d)">$${a.price}</td><td><span class="${sbMap[a.status]}">${a.status}</span></td><td><select class="af" style="padding:4px 8px;font-size:.7rem" onchange="chgStatus(${a.id},this.value)">${['PENDIENTE', 'CONFIRMADA', 'COMPLETADA', 'CANCELADA'].map(s => `<option ${a.status === s ? 'selected' : ''} value="${s}">${s}</option>`).join('')}</select></td></tr>`).join('');
}
function chgStatus(id, status) {
    const a = APPOINTMENTS.find(x => x.id === id);
    if (a) {
        a.status = status;
        toast(`Estado: ${status}`);
        renderAppts();
        loadDashboard();
    }
}
/* ══ DELETE CONFIRM ══ */
function confirmDel(type, id) {
    const names = {
        service: 'este servicio',
        promo: 'esta promoción',
        gallery: 'esta imagen'
    };
    document.getElementById('modalContent').innerHTML = `<h4 class="modal-title" style="color:var(--red)">&#9888; Confirmar eliminación</h4><p style="color:var(--white-dim);font-size:.88rem;margin-bottom:20px;line-height:1.6">¿Seguro que deseas eliminar ${names[type]}? Esta acción no se puede deshacer.</p><div class="modal-footer"><button class="btn-cancel" onclick="closeModal()">Cancelar</button><button class="btn-save" style="background:var(--red)" onclick="doDel('${type}',${id})">Sí, eliminar</button></div>`;
    openModal();
}
function doDel(type, id) {
    if (type === 'service') {
        SERVICES = SERVICES.filter(x => x.id !== id);
        renderSvcs();
        renderPublicSvcs();
        populateForm();
    }
    if (type === 'promo') {
        PROMOTIONS = PROMOTIONS.filter(x => x.id !== id);
        renderPromos();
        renderPublicPromos();
    }
    if (type === 'gallery') {
        GALLERY = GALLERY.filter(x => x.id !== id);
        renderGalAdmin();
        renderPublicGallery(galCat);
    }
    closeModal();
    toast('Eliminado correctamente');
}
/* ══ MODAL ══ */
function openModal() {
    document.getElementById('modalOverlay').classList.add('open');
}
function closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
    editItem = null;
}
document.getElementById('modalOverlay').addEventListener('click', function(e) {
    if (e.target === this)
        closeModal();
});
/* ══ TOAST ══ */
function toast(msg, type='success') {
    const c = document.getElementById('toastContainer');
    const d = document.createElement('div');
    d.className = 'toast-msg' + (type === 'error' ? ' error' : '');
    d.textContent = msg;
    c.appendChild(d);
    setTimeout( () => {
        d.style.cssText = 'opacity:0;transform:translateY(10px);transition:.3s';
        setTimeout( () => d.remove(), 300);
    }
    , 3500);
}

/* ══ AUTO CARRUSEL ══ */
function initAutoCarousels() {
  // Seleccionamos los tres contenedores que hicimos carruseles
  const containers = ['#servicesGrid', '#promosGrid', '#galleryGrid'];
  
  containers.forEach(selector => {
    const el = document.querySelector(selector);
    if (!el) return;

    let autoScroll;
    
    // Función que mueve el carrusel
    const startScroll = () => {
      autoScroll = setInterval(() => {
        // Si ya llegó al final, regresamos al principio
        if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
          el.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          // Si no, avanzamos unos 320px (el tamaño de una tarjeta)
          el.scrollBy({ left: 320, behavior: 'smooth' });
        }
      }, 3500); // 3500 = Se mueve cada 3.5 segundos
    };

    const stopScroll = () => clearInterval(autoScroll);

    // Iniciamos el movimiento
    startScroll();

    // Detenemos el auto-scroll si el usuario interactúa
    el.addEventListener('mouseenter', stopScroll); // Para computadora (mouse)
    el.addEventListener('mouseleave', startScroll);
    el.addEventListener('touchstart', stopScroll, {passive: true}); // Para tu celular (dedo)
    el.addEventListener('touchend', startScroll, {passive: true});
  });
}


/* ══ AUTO CARRUSEL ══ */
function initAutoCarousels() {
  // Seleccionamos los tres contenedores que hicimos carruseles
  const containers = ['#servicesGrid', '#promosGrid', '#galleryGrid'];
  
  containers.forEach(selector => {
    const el = document.querySelector(selector);
    if (!el) return;

    let autoScroll;
    
    // Función que mueve el carrusel
    const startScroll = () => {
      autoScroll = setInterval(() => {
        // Si ya llegó al final, regresamos al principio
        if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
          el.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          // Si no, avanzamos unos 320px (el tamaño de una tarjeta)
          el.scrollBy({ left: 320, behavior: 'smooth' });
        }
      }, 3500); // 3500 = Se mueve cada 3.5 segundos
    };

    const stopScroll = () => clearInterval(autoScroll);

    // Iniciamos el movimiento
    startScroll();

    // Detenemos el auto-scroll si el usuario interactúa
    el.addEventListener('mouseenter', stopScroll); // Para computadora (mouse)
    el.addEventListener('mouseleave', startScroll);
    el.addEventListener('touchstart', stopScroll, {passive: true}); // Para tu celular (dedo)
    el.addEventListener('touchend', startScroll, {passive: true});
  });
}

/* ══ INIT ══ */
setTimeout(()=>{
  renderPublicSvcs();
  renderPublicPromos();
  renderPublicGallery('all');
  populateForm();
  
  // Agregamos nuestra nueva función aquí
  initAutoCarousels(); 
},500);
