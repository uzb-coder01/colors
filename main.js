const tugma = document.getElementById('btn-change');
const matn = document.getElementById('rang-kodi');

function rangYarat() {
  const harfSonlar = "0123456789ABCDEF";
  let rang = "#";
  
  for (let i = 0; i < 6; i++) {
    rang += harfSonlar[Math.floor(Math.random() * 16)];
  }
  return rang;
}

tugma.addEventListener('click', () => {
  const yangiRang = rangYarat();

  document.body.style.backgroundColor = yangiRang;

  matn.innerText = yangiRang;
});