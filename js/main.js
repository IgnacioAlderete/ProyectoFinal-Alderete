import { crearCuenta, depositar, transferir } from "./bankingService.js";

const app = document.getElementById("app");

let usuario = null;


function renderInicio() {
  app.innerHTML = `
    <h1>Bienvenido al Home Banking</h1>
    <input type="text" id="inputNombre" placeholder="Ingrese tu nombre">
    <button id="btnCrear">Crear cuenta</button>
  `;
}


function renderBanco() {
  app.innerHTML = `
    <h2>Hola ${usuario.nombre}</h2>

    <button id="btnDepositar">Depositar</button>
    <button id="btnTransferir">Transferir</button>
    <button id="btnHistorial">Ver historial</button>
    <button id="btnCerrar" class="btn-danger">Cerrar sesión</button>

    <div id="operacion"></div>

    <div class="monto-box">
      <p>MONTO ACTUAL</p>
      <span>$ ${usuario.saldo}</span>
    </div>

    <div id="historial"></div>
  `;
}



document.addEventListener("click", async (e) => {


  if (e.target.id === "btnCrear") {
    const nombre = document.getElementById("inputNombre").value.trim();

    if (!nombre) {
      Toastify({
        text: "Debe ingresar un nombre",
        backgroundColor: "red"
      }).showToast();
      return;
    }

    try {
      usuario = await crearCuenta(nombre);

      Toastify({
        text: `Bienvenido ${usuario.nombre} 👋`,
        backgroundColor: "green"
      }).showToast();

      renderBanco();

    } catch (error) {
      Toastify({
        text: error.message,
        backgroundColor: "red"
      }).showToast();
    }
  }


  if (e.target.id === "btnDepositar") {
    document.getElementById("operacion").innerHTML = `
      <input type="number" id="inputMonto" placeholder="Ingrese monto">
      <button id="confirmDeposito">Confirmar</button>
    `;
  }


  if (e.target.id === "confirmDeposito") {

    const monto = Number(document.getElementById("inputMonto").value);

    if (!monto || monto <= 0) {
      Toastify({
        text: "Monto inválido",
        backgroundColor: "red"
      }).showToast();
      return;
    }

    try {

      usuario = await depositar(usuario, monto);

      Toastify({
        text: "Depósito realizado 💰",
        backgroundColor: "green"
      }).showToast();

      renderBanco();

    } catch (error) {
      Toastify({
        text: error.message,
        backgroundColor: "red"
      }).showToast();
    }
  }


  if (e.target.id === "btnTransferir") {
    document.getElementById("operacion").innerHTML = `
      <input type="number" id="inputMonto" placeholder="Ingrese monto">
      <button id="confirmTransfer">Confirmar</button>
    `;
  }


  if (e.target.id === "confirmTransfer") {

  const monto = Number(document.getElementById("inputMonto").value);

  if (!monto || monto <= 0) {
    Toastify({
      text: "Monto inválido",
      backgroundColor: "red"
    }).showToast();
    return;
  }

  document.getElementById("operacion").innerHTML = `
    <div class="confirm-box">
      <p>¿Estás seguro de transferir $${monto}?</p>
      <button id="siTransferir">Sí, transferir</button>
      <button id="noTransferir" class="btn-secundario">Cancelar</button>
    </div>
  `;

  document.getElementById("siTransferir").dataset.monto = monto;
}

if (e.target.id === "siTransferir") {

  const monto = Number(e.target.dataset.monto);

  try {

    usuario = await transferir(usuario, monto);

    Toastify({
      text: "Transferencia realizada 💸",
      backgroundColor: "green"
    }).showToast();

    renderBanco();

  } catch (error) {

    Toastify({
      text: error.message,
      backgroundColor: "red"
    }).showToast();
  }
}


if (e.target.id === "noTransferir") {
  renderBanco();
}


  

  if (e.target.id === "btnHistorial") {
    const lista = usuario.historial
      .map(m => `<p>${m.tipo}: $${m.monto} - ${m.fecha}</p>`)
      .join("");

    document.getElementById("historial").innerHTML = lista;
  }

  

  if (e.target.id === "btnCerrar") {
    usuario = null;
    localStorage.removeItem("usuario");
    renderInicio();
  }

});




renderInicio();
