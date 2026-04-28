const HEADER_HTML = `
<div class="navbar-top">
    <div class="container d-flex justify-content-between">
        <span><i class="bi bi-telephone-fill me-1"></i>809-738-4852</span>
        <span>
            <a href="#"><i class="bi bi-facebook me-2"></i></a>
            <a href="#"><i class="bi bi-instagram me-2"></i></a>
            <a href="#"><i class="bi bi-twitter-x"></i></a>
        </span>
    </div>
</div>
<nav class="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm">
    <div class="container">
        <a class="navbar-brand" href="index.html">
            <img src="https://transparencia.itla.edu.do/wp-content/themes/transparencia/images/itla-logo-2020.png" height="50" alt="ITLA">
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto main-nav">
                <li class="nav-item"><a class="nav-link" href="index.html">Inicio</a></li>
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Sobre ITLA</a>
                    <ul class="dropdown-menu">
                        <li><a class="dropdown-item" href="quienes-somos.html">Quiénes Somos</a></li>
                        <li><a class="dropdown-item" href="historia.html">Historia</a></li>
                        <li><a class="dropdown-item" href="rectoria.html">Rectoría</a></li>
                        <li><a class="dropdown-item" href="calidad-en-la-gestion.html">Calidad en la Gestión</a></li>
                    </ul>
                </li>
                <li class="nav-item"><a class="nav-link" href="oferta-academica.html">Oferta Académica</a></li>
                <li class="nav-item"><a class="nav-link" href="cafe-digital.html">Café Digital</a></li>
                <li class="nav-item"><a class="nav-link" href="transparencia.html">Transparencia</a></li>
                <li class="nav-item"><a class="nav-link" href="gestion-docente.html">Gestión Docente</a></li>
                <li class="nav-item"><a class="nav-link btn btn-itla-red text-white px-3 ms-2" href="contacto.html">Contacto</a></li>
            </ul>
        </div>
    </div>
</nav>`;

const FOOTER_HTML = `
<footer class="footer-real">
    <div class="container">
        <div class="row g-4">
            <div class="col-md-3">
                <img src="https://transparencia.itla.edu.do/wp-content/themes/transparencia/images/itla-logo-2020.png" height="55" class="mb-3 bg-white p-1 rounded" alt="ITLA">
                <p>Instituto Tecnológico de las Américas (ITLA) es una institución educativa de formación técnica en tecnologías que contribuye con el desarrollo de profesionales en software, redes y mecatrónica, con un enfoque práctico y actualizado.</p>
            </div>
            <div class="col-md-2">
                <h6>Conócenos</h6>
                <a href="quienes-somos.html" class="d-block mb-1">Quiénes Somos</a>
                <a href="historia.html" class="d-block mb-1">Historia</a>
                <a href="rectoria.html" class="d-block mb-1">Rectoría</a>
                <a href="calidad-en-la-gestion.html" class="d-block mb-1">Calidad</a>
            </div>
            <div class="col-md-2">
                <h6>Contáctenos</h6>
                <p><i class="bi bi-telephone me-1"></i>Tel: (809)-738-4852</p>
                <p><i class="bi bi-telephone me-1"></i>Cel: (809)-750-6927</p>
                <a href="mailto:info@itla.edu.do"><i class="bi bi-envelope me-1"></i>info@itla.edu.do</a>
            </div>
            <div class="col-md-2">
                <h6>Búscanos</h6>
                <p><i class="bi bi-geo-alt me-1"></i>Autopista las Américas, Km 19, ITLA, La Caleta, Boca Chica 91901, RD.</p>
            </div>
            <div class="col-md-3">
                <h6>Infórmate</h6>
                <a href="#" class="d-block mb-1">Términos de uso</a>
                <a href="#" class="d-block mb-1">Políticas de Privacidad</a>
                <a href="#" class="d-block">Preguntas Frecuentes</a>
            </div>
        </div>
    </div>
    <div class="footer-bottom2 mt-4">
        <div class="container d-flex flex-wrap justify-content-between align-items-center gap-3">
            <p class="mb-0 text-muted small">© 2026 Todos los Derechos Reservados.</p>
            <div class="d-flex gap-2 align-items-center flex-wrap">
                <img src="https://placehold.co/46x46/ccc/555?text=A2" class="cert-badge" alt="A2">
                <img src="https://placehold.co/46x46/ccc/555?text=A3" class="cert-badge" alt="A3">
                <img src="https://placehold.co/46x46/ccc/555?text=A4" class="cert-badge" alt="A4">
                <img src="https://placehold.co/46x46/e30613/fff?text=E5" class="cert-badge" alt="E5">
                <img src="https://placehold.co/46x46/ccc/555?text=A5" class="cert-badge" alt="A5">
                <img src="https://placehold.co/46x46/4caf50/fff?text=A6" class="cert-badge" alt="A6">
            </div>
            <div class="d-flex gap-2 align-items-center">
                <span class="text-muted small">Síguenos</span>
                <a href="#" class="text-muted fs-5"><i class="bi bi-youtube"></i></a>
                <a href="#" class="text-muted fs-5"><i class="bi bi-twitter-x"></i></a>
                <a href="#" class="text-muted fs-5"><i class="bi bi-instagram"></i></a>
            </div>
        </div>
    </div>
</footer>`;

// Inyectar header y footer
document.getElementById('header-placeholder').innerHTML = HEADER_HTML;
document.getElementById('footer-placeholder').innerHTML = FOOTER_HTML;

// Marcar nav-link activo según la página actual
const page = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.main-nav .nav-link').forEach(link => {
    if (link.getAttribute('href') === page) link.classList.add('active');
});
