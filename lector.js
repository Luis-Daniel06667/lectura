let qrboxSize = 250;
const asistencia = new Set();
let qrScanner;

const readerDiv = document.getElementById("reader");
const zoomSlider = document.getElementById("zoomNivel");

function agregarALista(data) {
  if (!asistencia.has(data)) {
    asistencia.add(data);
    const li = document.createElement("li");
    li.textContent = data;
    document.getElementById("listaAsistencia").appendChild(li);
    document.getElementById("notificacion").textContent = `✅ Escaneado: ${data}`;
  }
}

function descargarLista() {
  const contenido = Array.from(asistencia).join("\n");
  const blob = new Blob([contenido], { type: "text/plain" });
  const enlace = document.createElement("a");
  enlace.href = URL.createObjectURL(blob);
  enlace.download = "asistencia.txt";
  enlace.click();
}

function limpiarLista() {
  asistencia.clear();
  document.getElementById("listaAsistencia").innerHTML = "";
  document.getElementById("notificacion").textContent = "🧹 Lista limpiada.";
}

function iniciarEscaneo() {
  if (qrScanner) {
    qrScanner.stop().then(() => {
      readerDiv.innerHTML = "";
      reiniciarScanner();
    });
  } else {
    reiniciarScanner();
  }
}

function reiniciarScanner() {
  qrScanner = new Html5Qrcode("reader");
  Html5Qrcode.getCameras().then(devices => {
    if (devices && devices.length) {
      qrScanner.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: qrboxSize },
        qrCodeMessage => agregarALista(qrCodeMessage),
        error => {}
      );
    }
  });
}

zoomSlider.addEventListener("input", e => {
  qrboxSize = parseInt(e.target.value);
  iniciarEscaneo();
});

document.getElementById("descargarLista").addEventListener("click", descargarLista);
document.getElementById("limpiarLista").addEventListener("click", limpiarLista);

iniciarEscaneo();
