const m = document.getElementById("M");
const div = document.getElementById("Div");

let Momento = true;

function Mudar() {
  if (Momento === true) {
    m.innerHTML = `No momento está: <strong>Claro</strong>`;
    div.classList.remove("Escuro");
    div.classList.add("Claro");
    Momento = false;
  } else {
    m.innerHTML = `No momento está: <strong>Escuro</strong>`;
    div.classList.remove("Claro");
    div.classList.add("Escuro");
    Momento = true;
  }
}
