// Referencias al DOM
const formularioLogin = document.getElementById("formulario-login");
const formularioRegistro = document.getElementById("formulario-registro");
const botonIrRegistro = document.getElementById("ir-registro");
const botonIrLogin = document.getElementById("ir-login");

const loginUsuario = document.getElementById("login-usuario");
const loginContrasena = document.getElementById("login-contrasena");

const registroUsuario = document.getElementById("registro-usuario");
const registroCorreo = document.getElementById("registro-correo");
const registroContrasena = document.getElementById("registro-contrasena");
const seguridad = document.getElementById("nivelseguridad");
const rutaBlueLock = "home.html";
const tiempoVistaContrasenaMs = 700;

const mostrarRegistro = () => {
    formularioLogin?.classList.add("oculto");
    formularioRegistro?.classList.remove("oculto");
};

const mostrarLogin = () => {
    formularioRegistro?.classList.add("oculto");
    formularioLogin?.classList.remove("oculto");
};

botonIrRegistro?.addEventListener("click", mostrarRegistro);
botonIrLogin?.addEventListener("click", mostrarLogin);

const actualizarSeguridad = () => {
    if (!registroContrasena || !seguridad) return;

    const valor = registroContrasena.value;
    let fortaleza = 0;

    if (valor.length > 5) {
        fortaleza += 30;
    }

    if (valor.match(/[A-Z]/)) {
        fortaleza += 30;
    }

    if (valor.match(/[0-9]/)) {
        fortaleza += 40;
    }

    seguridad.style.width = `${fortaleza}%`;

    if (fortaleza < 40) {
        seguridad.style.background = "#ef4444";
    } else if (fortaleza < 70) {
        seguridad.style.background = "#f59e0b";
    } else {
        seguridad.style.background = "#22c55e";
    }
};

const validarContrasena = () => {
    if (!registroContrasena) return;
    const valor = registroContrasena.value;
    if (valor.length === 0) {
        registroContrasena.setCustomValidity("");
        return;
    }
    const cumpleMinimo = valor.length >= 8;
    const tieneLetra = /[A-Za-z]/.test(valor);
    const tieneNumero = /\d/.test(valor);

    if (!cumpleMinimo || !tieneLetra || !tieneNumero) {
        registroContrasena.setCustomValidity(
            "La contrasena debe tener minimo 8 caracteres, incluyendo letras y numeros."
        );
    } else {
        registroContrasena.setCustomValidity("");
    }
};

registroContrasena?.addEventListener("input", () => {
    validarContrasena();
    actualizarSeguridad();
});

const revelarTemporalmente = (input) => {
    if (!input) return;
    if (input.type === "password") {
        input.type = "text";
    }
    const anterior = input.getAttribute("data-hide-timeout");
    if (anterior) {
        clearTimeout(Number(anterior));
    }
    const timeoutId = window.setTimeout(() => {
        input.type = "password";
        input.removeAttribute("data-hide-timeout");
    }, tiempoVistaContrasenaMs);
    input.setAttribute("data-hide-timeout", String(timeoutId));
};

loginContrasena?.addEventListener("input", () => revelarTemporalmente(loginContrasena));
registroContrasena?.addEventListener("input", () =>
    revelarTemporalmente(registroContrasena)
);

const limpiarErroresRegistro = () => {
    formularioRegistro
        ?.querySelectorAll(".campo-invalido")
        .forEach((campo) => campo.classList.remove("campo-invalido"));
    formularioRegistro
        ?.querySelectorAll(".datos-entrada.mostrar-error")
        .forEach((campo) => campo.classList.remove("mostrar-error"));
    formularioRegistro
        ?.querySelectorAll("input, select, textarea")
        .forEach((campo) => campo.removeAttribute("data-tocado"));
};

const marcarErroresRegistro = () => {
    formularioRegistro
        ?.querySelectorAll("input, select, textarea")
        .forEach((campo) => {
            const contenedor = campo.closest(".datos-entrada");
            const fueTocado = campo.getAttribute("data-tocado") === "true";
            if (!campo.checkValidity()) {
                campo.classList.add("campo-invalido");
                if (fueTocado) {
                    contenedor?.classList.add("mostrar-error");
                } else {
                    contenedor?.classList.remove("mostrar-error");
                }
            } else {
                campo.classList.remove("campo-invalido");
                contenedor?.classList.remove("mostrar-error");
            }
        });
};

formularioRegistro
    ?.querySelectorAll("input, select, textarea")
    .forEach((campo) => {
        campo.addEventListener("input", () => {
            campo.setAttribute("data-tocado", "true");
            if (campo.checkValidity()) {
                campo.classList.remove("campo-invalido");
                campo.closest(".datos-entrada")?.classList.remove("mostrar-error");
            } else {
                campo.closest(".datos-entrada")?.classList.add("mostrar-error");
            }
        });
        campo.addEventListener("blur", () => {
            campo.setAttribute("data-tocado", "true");
            marcarErroresRegistro();
        });
    });

const guardarCookieUsuario = (datosUsuario) => {
    try {
        const valor = encodeURIComponent(JSON.stringify(datosUsuario));
        document.cookie = `usuario=${valor}; path=/; max-age=2592000`;
    } catch (error) {
        console.error("No se pudo guardar en cookie", error);
    }
};

const leerCookieUsuario = () => {
    const cookies = document.cookie.split(";").map((item) => item.trim());
    const cookieUsuario = cookies.find((item) => item.startsWith("usuario="));
    if (!cookieUsuario) return null;
    return decodeURIComponent(cookieUsuario.split("=").slice(1).join("="));
};

const guardarUsuario = (datosUsuario) => {
    try {
        localStorage.setItem("usuario", JSON.stringify(datosUsuario));
    } catch (error) {
        console.error("No se pudo guardar en localStorage", error);
    }
    try {
        sessionStorage.setItem("usuario", JSON.stringify(datosUsuario));
    } catch (error) {
        console.error("No se pudo guardar en sessionStorage", error);
    }
    guardarCookieUsuario(datosUsuario);
};

const leerUsuario = () => {
    return (
        localStorage.getItem("usuario") ||
        sessionStorage.getItem("usuario") ||
        leerCookieUsuario()
    );
};

const marcarErroresLogin = () => {
    formularioLogin
        ?.querySelectorAll("input, select, textarea")
        .forEach((campo) => {
            const contenedor = campo.closest(".datos-entrada");
            const fueTocado = campo.getAttribute("data-tocado") === "true";
            if (!campo.checkValidity()) {
                campo.classList.add("campo-invalido");
                if (fueTocado) {
                    contenedor?.classList.add("mostrar-error");
                } else {
                    contenedor?.classList.remove("mostrar-error");
                }
            } else {
                campo.classList.remove("campo-invalido");
                contenedor?.classList.remove("mostrar-error");
            }
        });
};

formularioLogin
    ?.querySelectorAll("input, select, textarea")
    .forEach((campo) => {
        campo.addEventListener("input", () => {
            campo.setAttribute("data-tocado", "true");
            if (campo.checkValidity()) {
                campo.classList.remove("campo-invalido");
                campo.closest(".datos-entrada")?.classList.remove("mostrar-error");
            } else {
                campo.closest(".datos-entrada")?.classList.add("mostrar-error");
            }
        });
        campo.addEventListener("blur", () => {
            campo.setAttribute("data-tocado", "true");
            marcarErroresLogin();
        });
    });

formularioRegistro?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!formularioRegistro.checkValidity()) {
        marcarErroresRegistro();
        const primerInvalido = formularioRegistro.querySelector(":invalid");
        if (primerInvalido) {
            if (typeof primerInvalido.focus === "function") {
                primerInvalido.focus();
            }
        }
        return;
    }

    const datosUsuario = {
        nombreusuario: registroUsuario?.value?.trim() ?? "",
        correo: registroCorreo?.value?.trim() ?? "",
        password: registroContrasena?.value ?? "",
        fecha: new Date().toLocaleString()
    };

    guardarUsuario(datosUsuario);
    alert("Usuario registrado correctamente");

    formularioRegistro.reset();
    limpiarErroresRegistro();
    if (seguridad) {
        seguridad.style.width = "0%";
    }
    mostrarLogin();
});

formularioLogin?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!formularioLogin.checkValidity()) {
        marcarErroresLogin();
        const primerInvalido = formularioLogin.querySelector(":invalid");
        if (primerInvalido) {
            if (typeof primerInvalido.focus === "function") {
                primerInvalido.focus();
            }
        }
        return;
    }

    const intento = {
        usuario: loginUsuario?.value?.trim() ?? "",
        password: loginContrasena?.value ?? ""
    };

    const usuarioGuardado = leerUsuario();
    if (!usuarioGuardado) {
        alert("No hay un usuario registrado. Registrese primero.");
        mostrarRegistro();
        return;
    }

    let datosGuardados;
    try {
        datosGuardados = JSON.parse(usuarioGuardado);
    } catch (error) {
        console.error("Registro guardado invalido", error);
        alert("Datos guardados invalidos. Registrese nuevamente.");
        mostrarRegistro();
        return;
    }

    const correoGuardado = datosGuardados.correo ?? datosGuardados.email ?? "";
    const coincideUsuario =
        (intento.usuario && intento.usuario === datosGuardados.nombreusuario) ||
        (intento.usuario && intento.usuario === correoGuardado);
    const coincidePassword = intento.password === datosGuardados.password;

    if (coincideUsuario && coincidePassword) {
        alert("Inicio de sesion exitoso");
        formularioLogin.reset();
        formularioLogin
            ?.querySelectorAll("input, select, textarea")
            .forEach((campo) => campo.removeAttribute("data-tocado"));
        window.location.href = rutaBlueLock;
        return;
    }

    alert("Credenciales incorrectas");
});
