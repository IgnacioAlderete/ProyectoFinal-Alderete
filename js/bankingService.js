const API_URL = "https://jsonplaceholder.typicode.com/posts";

export async function crearCuenta(nombre) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({ nombre }),
      headers: {
        "Content-type": "application/json; charset=UTF-8"
      }
    });

    if (!response.ok) {
      throw new Error("Error al crear cuenta");
    }

    const data = await response.json();

    return {
      id: data.id,
      nombre,
      saldo: 0,
      historial: []
    };

  } catch (error) {
    throw error;
  }
}

export async function depositar(usuario, monto) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({ monto }),
      headers: {
        "Content-type": "application/json; charset=UTF-8"
      }
    });

    if (!response.ok) {
      throw new Error("Error en el depósito");
    }

    await response.json();

    usuario.saldo += monto;

    usuario.historial.push({
      tipo: "Depósito",
      monto,
      fecha: new Date().toLocaleString()
    });

    localStorage.setItem("usuario", JSON.stringify(usuario));

    return usuario;

  } catch (error) {
    throw error;
  }
}

export async function transferir(usuario, monto) {
  try {
    if (monto > usuario.saldo) {
      throw new Error("Saldo insuficiente");
    }

    const response = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({ monto }),
      headers: {
        "Content-type": "application/json; charset=UTF-8"
      }
    });

    if (!response.ok) {
      throw new Error("Error en la transferencia");
    }

    await response.json();

    usuario.saldo -= monto;

    usuario.historial.push({
      tipo: "Transferencia",
      monto,
      fecha: new Date().toLocaleString()
    });

    localStorage.setItem("usuario", JSON.stringify(usuario));

    return usuario;

  } catch (error) {
    throw error;
  }
}
