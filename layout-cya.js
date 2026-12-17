document.addEventListener("DOMContentLoaded", function () {
    const edicion = document.body.dataset.edicion || "Nº 64 – año 32";
    const navEdicion = document.body.dataset.navEdicion || "Número 64 - Año 32";
    const navUrl = document.body.dataset.navUrl || "https://ojs.economicas.uba.ar/Contyaudit/issue/current";

    const headerHTML = `
    <header class="ojs-site-header">
        <div class="ojs-header-container">
            <div id="nombre-revista">
                <h1>Contabilidad y Auditoría</h1>
                <h4>ISSN 1515-2340 (Impreso) ISSN 1852-446X (En Línea) ISSN 1851-9202 (Vía Mail)</h4>
                <h4>${edicion}</h4>
            </div>
            <a href="https://www.economicas.uba.ar" class="logo" target="_blank" rel="noopener">
                <img src="https://ojs.economicas.uba.ar/public/site/images/gio_cervantes/fce-8547b4c749f3a10aed457ebd0204442c.png" alt="Universidad de Buenos Aires, Facultad de Ciencias Económicas">
            </a>
        </div>
    </header>
    <nav class="ojs-header-bar" aria-label="Navegación de la revista">
        <div class="ojs-nav-container">
            <a href="${navUrl}" target="_blank" rel="noopener">${navEdicion}</a>
            <span class="ojs-nav-sep" aria-hidden="true">/</span>
            <a href="https://ojs.economicas.uba.ar/Contyaudit/issue/archive" target="_blank" rel="noopener">Archivos</a>
            <span class="ojs-nav-sep" aria-hidden="true">/</span>
            <a href="https://ojs.economicas.uba.ar/Contyaudit/user/register" target="_blank" rel="noopener">Registrarse</a>
        </div>
    </nav>`;

    const footerHTML = `
    <footer class="ojs-footer">
        <p><strong>Contabilidad y Auditoría</strong> &bull; Facultad de Ciencias Económicas, Universidad de Buenos Aires (FCE-UBA)</p>
        <p>ISSN 1515-2340 (papel) ISSN 1852-446X (en línea) ISSN 1851-9202 (vía mail) ISSN 1850-6933</p>
        <p><b>Directora:</b> Dra. Luisa Fronti de García</p>
        <p><b>Propietario:</b> Universidad de Buenos Aires - Facultad de Ciencias Económicas - Instituto de Investigaciones en Administración, Contabilidad y Métodos Cuantitativos para la Gestión (IADCOM) - Sección de Investigaciones Contables</p>
        <p><b>Rector:</b> Ricardo Gelpi</p>
        <p>Av. Córdoba 2122, 2º piso, CP 1120, Ciudad Autónoma de Buenos Aires, República Argentina</p>
        <p><a href="mailto:sic_revista@economicas.uba.ar">sic_revista@economicas.uba.ar</a> / <a href="mailto:sic@fce.uba.ar">sic@fce.uba.ar</a></p>
        <p><a href="mailto:luisa.fronti@fce.uba.ar">luisa.fronti@fce.uba.ar</a></p>
        <p><a href="http://creativecommons.org/licenses/by-nc-sa/4.0/" rel="license"><img style="border-width: 0; vertical-align: middle;" src="https://i.creativecommons.org/l/by-nc-sa/4.0/88x31.png" alt="Licencia Creative Commons"></a>&nbsp; Esta obra está bajo una <a href="http://creativecommons.org/licenses/by-nc-sa/4.0/" rel="license">Licencia Creative Commons Atribución-NoComercial-CompartirIgual 4.0 Internacional</a>.</p>
    </footer>
    <button id="myBtn" title="Ir al inicio" style="display: none;">↑ Ir al inicio</button>`;

    const headerSlot = document.getElementById("ojs-header-slot");
    const footerSlot = document.getElementById("ojs-footer-slot");
    if (headerSlot) headerSlot.innerHTML = headerHTML;
    if (footerSlot) footerSlot.innerHTML = footerHTML;

    const mybutton = document.getElementById("myBtn");
    if (mybutton) {
        window.addEventListener("scroll", function () {
            mybutton.style.display = (window.scrollY > 20) ? "block" : "none";
        });
        mybutton.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});
