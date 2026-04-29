const STORAGE_KEY = "cronograma_anatomia_medicina_2026_v1";
const cardsEl = document.getElementById("cards");
const template = document.getElementById("cardTemplate");
const searchEl = document.getElementById("search");
const tipoEl = document.getElementById("filterTipo");
const statusEl = document.getElementById("filterStatus");

let state = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");

function key(item){ return `${item.semana}_${item.data}_${item.conteudo}`; }
function save(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

function tipoClasse(tipo){
  if(tipo === "PROVA") return "prova";
  if(tipo === "FERIADO") return "feriado";
  if(tipo === "P") return "pratica";
  return "teoria";
}

function render(){
  cardsEl.innerHTML = "";
  const q = searchEl.value.toLowerCase();
  const tipo = tipoEl.value;
  const status = statusEl.value;

  CRONOGRAMA
    .filter(item => !tipo || item.tipo === tipo)
    .filter(item => {
      const st = state[key(item)]?.status || "pendente";
      return !status || st === status;
    })
    .filter(item => {
      const hay = `${item.semana} ${item.data} ${item.tipo} ${item.conteudo} ${item.professora}`.toLowerCase();
      return hay.includes(q);
    })
    .forEach(item => {
      const id = key(item);
      if(!state[id]) state[id] = { status:"pendente", professora:item.professora, obs:"", fotos:[] };

      const node = template.content.cloneNode(true);
      const card = node.querySelector(".card");
      card.classList.add(tipoClasse(item.tipo));

      node.querySelector(".badge").textContent = item.tipo;
      node.querySelector("h2").textContent = `Semana ${item.semana} • ${item.data}`;
      node.querySelector(".meta").textContent = `Professora: ${state[id].professora || item.professora || "—"}`;
      node.querySelector(".content").textContent = item.conteudo;

      const statusSelect = node.querySelector(".status");
      statusSelect.value = state[id].status;
      statusSelect.onchange = () => { state[id].status = statusSelect.value; save(); render(); };

      const prof = node.querySelector(".prof");
      prof.value = state[id].professora || "";
      prof.oninput = () => { state[id].professora = prof.value; save(); };

      const obs = node.querySelector(".obs");
      obs.value = state[id].obs || "";
      obs.oninput = () => { state[id].obs = obs.value; save(); };

      const photos = node.querySelector(".photos");
      function paintPhotos(){
        photos.innerHTML = "";
        (state[id].fotos || []).forEach((src, index) => {
          const wrap = document.createElement("div");
          wrap.className = "photo";
          const img = document.createElement("img");
          img.src = src;
          const btn = document.createElement("button");
          btn.textContent = "×";
          btn.onclick = () => { state[id].fotos.splice(index, 1); save(); paintPhotos(); };
          wrap.append(img, btn);
          photos.appendChild(wrap);
        });
      }
      paintPhotos();

      node.querySelector(".photoInput").onchange = async (e) => {
        const files = Array.from(e.target.files);
        for(const file of files){
          const src = await resizeImage(file, 900);
          state[id].fotos.push(src);
        }
        save();
        paintPhotos();
      };

      cardsEl.appendChild(node);
    });

  save();
}

function resizeImage(file, maxWidth){
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

searchEl.oninput = render;
tipoEl.onchange = render;
statusEl.onchange = render;

document.getElementById("exportBtn").onclick = () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], {type:"application/json"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "backup-cronograma-anatomia.json";
  a.click();
};

document.getElementById("importFile").onchange = e => {
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    state = JSON.parse(reader.result);
    save();
    render();
  };
  reader.readAsText(file);
};

let deferredPrompt;
const installBtn = document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.classList.remove("hidden");
});
installBtn.onclick = async () => {
  if(deferredPrompt){
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.classList.add("hidden");
  }
};

if("serviceWorker" in navigator){
  navigator.serviceWorker.register("sw.js");
}

render();
