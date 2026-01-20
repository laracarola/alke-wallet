/* 
ARCHIVO: wallet.js  -  RESPONSABILIDAD:
   - Manejar el saldo del usuario
   - Registrar depósitos y envíos
   - Guardar y leer transacciones desde localStorage
   - Mostrar información en pantalla
*/


 /*
 FUNCIONES AUXILIARES
 */

 /*
 Función: getBalance: Obtiene el saldo actual desde localStorage.
 localStorage guarda TODO como texto, por eso usamos Number() para convertirlo a número.
 */
function getBalance() {
    return Number(localStorage.getItem("balance")) || 0;
}

 /*
 Función: setBalance: Guarda el nuevo saldo en localStorage.
 */
function setBalance(newBalance) {
    localStorage.setItem("balance", newBalance.toString());
}

 /*
 Función: getTransactions: Obtiene el arreglo de transacciones.
 Las transacciones se guardan como JSON, por eso usamos JSON.parse().
 */
function getTransactions() {
    return JSON.parse(localStorage.getItem("transactions")) || [];
}

 /*
 Función: saveTransactions: Guarda el arreglo de transacciones actualizado.
 */
function saveTransactions(transactions) {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

 /*
 Función: getCurrentDate: Devuelve la fecha actual en formato legible.
 */
function getCurrentDate() {
    const now = new Date();
    return now.toLocaleString();
}


 /*
 MOSTRAR SALDO EN menu.html
 */

 /*
 Si existe un elemento con id="balance", significa que estamos en menu.html y debemos mostrar el saldo actual.
 */
const balanceElement = document.getElementById("balance");

if (balanceElement) {
    balanceElement.textContent = getBalance();
}


 /* 
 DEPÓSITOS (deposit.html)
 */

 /*
 Buscamos el formulario de depósito. Si existe, significa que estamos en deposit.html
 */
const depositForm = document.getElementById("depositForm");

if (depositForm) {

    depositForm.addEventListener("submit", function (event) {
        event.preventDefault();

        // Obtenemos el monto ingresado
        const amountInput = document.getElementById("amount");
        const amount = Number(amountInput.value);

        // Validación básica
        if (amount <= 0) {
            alert("Ingresa un monto válido");
            return;
        }

        // Actualizamos saldo
        const currentBalance = getBalance();
        const newBalance = currentBalance + amount;
        setBalance(newBalance);

        // Registramos la transacción
        const transactions = getTransactions();

        transactions.push({
            date: getCurrentDate(),
            type: "Depósito",
            detail: "Depósito en cuenta",
            amount: amount
        });

        saveTransactions(transactions);

        // Mensaje al usuario
        alert("Depósito realizado con éxito");

        // Redirigimos al menú
        window.location.href = "menu.html";
    });
}


 /*
 ENVÍO DE DINERO (sendmoney.html)
 */

 /*
 Buscamos el formulario de envío.
 */
const sendForm = document.getElementById("sendForm");

if (sendForm) {

    sendForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const contact = document.getElementById("contact").value;
        const amount = Number(document.getElementById("amount").value);

        const currentBalance = getBalance();

        // Validaciones
        if (!contact) {
            alert("Selecciona un contacto");
            return;
        }

        if (amount <= 0) {
            alert("Ingresa un monto válido");
            return;
        }

        if (amount > currentBalance) {
            alert("Saldo insuficiente");
            return;
        }

        // Descontamos el saldo
        const newBalance = currentBalance - amount;
        setBalance(newBalance);

        // Registramos la transacción
        const transactions = getTransactions();

        transactions.push({
            date: getCurrentDate(),
            type: "Envío",
            detail: "Transferencia a " + contact,
            amount: -amount
        });

        saveTransactions(transactions);

        alert("Dinero enviado correctamente");

        window.location.href = "menu.html";
    });
}


 /*
 HISTORIAL DE TRANSACCIONES (transactions.html)
 */

 /*
 Buscamos el cuerpo de la tabla. Si existe, estamos en transactions.html
 */
const transactionsTable = document.getElementById("transactionsTable");
const noTransactionsMessage = document.getElementById("noTransactions");

if (transactionsTable) {

    const transactions = getTransactions();

    // Si no hay transacciones
    if (transactions.length === 0) {
        noTransactionsMessage.style.display = "block";
    } else {

        // Recorremos cada transacción
        transactions.forEach(function (transaction) {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${transaction.date}</td>
                <td>${transaction.type}</td>
                <td>${transaction.detail}</td>
                <td class="${transaction.amount < 0 ? 'text-danger' : 'text-success'}">
                    ${transaction.amount}
                </td>
            `;

            transactionsTable.appendChild(row);
        });
    }
}
