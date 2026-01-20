/*
ARCHIVO: auth.js - RESPONSABILIDAD:
   - Simular un login 
   - Guardar sesión en localStorage
   - Proteger páginas privadas
   - Manejar el cierre de sesión
*/

/*
DATOS DE USUARIO SIMULADOS
*/

/*
En una aplicación real, estos datos vendrían desde una base de datos y un servidor.
En este proyecto los dejamos fijos para simular el proceso.
*/
const USER_EMAIL = "usuario@alkewallet.com";
const USER_PASSWORD = "123456";

 /*
 FUNCIÓN: checkLogin
 */

 /*
 Esta función verifica si el usuario está logueado - Se ejecuta al cargar páginas privadas
 - Revisa si existe la clave "loggedIn" en localStorage
 */
function checkLogin() {
    const isLoggedIn = localStorage.getItem("loggedIn");

    // Si el usuario NO está logueado
    if (!isLoggedIn) {
        // Lo enviamos al login
        window.location.href = "login.html";
    }
}

 /*
 FUNCIÓN: logout
 */

 /*
 Esta función elimina la sesión del usuario y redirige al login
 */
function logout() {
    // Eliminamos la marca de sesión
    localStorage.removeItem("loggedIn");

    // Redirigimos al login
    window.location.href = "login.html";
}

 /*
 LOGIN (solo se ejecuta en login.html)
 */

 /*
 Este código solo se ejecutará cuando la página ya terminó de cargarse.
 */
document.addEventListener("DOMContentLoaded", function () {

 /*
 DOMContentLoaded significa: "El HTML ya está listo y podemos trabajar con él".
 Buscamos el formulario de login en el HTML. 
 - En login.html existe un formulario con id="loginForm"
 - En las otras páginas NO existe, por eso primero preguntamos si lo encontramos.   
 Si no existe, no hacemos nada.
 */

    const loginForm = document.getElementById("loginForm");

    /*
    Si loginForm existe, significa que estamos en la página login.html
    */
    if (loginForm) {

       /*
       "Escuchamos" cuando el usuario presiona hace click en el botón "Ingresar" del formulario.
       */
        loginForm.addEventListener("submit", function (event) {

            // Evitamos que la página se recargue
            event.preventDefault();

            // Obtenemos valores ingresados por el usuario
            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;

             /*
             Validamos credenciales: Comparamos con los datos simulados.
             */
             if (email === USER_EMAIL && password === USER_PASSWORD) {

                /*
                Guardamos la sesión en localStorage ya que guarda datos incluso si el navegador se cierra.
                */
                localStorage.setItem("loggedIn", "true");

                /*
                Inicializamos datos básicos si es la primera vez que entra.
                */
                if (!localStorage.getItem("balance")) {
                    localStorage.setItem("balance", "0");
                }

                if (!localStorage.getItem("transactions")) {
                    localStorage.setItem("transactions", JSON.stringify([]));
                }

                // Redirigimos al menú principal
                window.location.href = "menu.html";

            } else {

                // Credenciales incorrectas
                alert("Correo o contraseña incorrectos");
            }
        });
    }

    /*
    PROTECCIÓN DE PÁGINAS PRIVADAS
    */

    /*
    Si NO estamos en login.html, verificamos que el usuario esté logueado.
    */
    const currentPage = window.location.pathname;

    if (!currentPage.includes("login.html")) {
        checkLogin();
    }

    /* 
    BOTÓN CERRAR SESIÓN
    */

    /*
    Buscamos el botón de logout. Solo existe en menu.html.
    */
    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {
        logoutBtn.addEventListener("click", logout);
    }

});
