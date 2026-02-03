function parbauditVardu(vards) {
  const p = document.getElementById("rezultats");
  const clean = vards.trim();

  if (clean.length >= 2) {
    p.textContent = `Sveiks, ${clean}! Ievade ir korekta.`;
    p.style.color = "#b7ffcdff";
  } else {
    p.textContent = "Kļūda: ievadi vārdu vismaz no 2 burtiem";
    p.style.color = "#ff2c4bff";
  }
}

document.getElementById("poga").addEventListener("click", () => {
  const vards = document.getElementById("vards").value;
  parbauditVardu(vards);
});
