document.addEventListener("DOMContentLoaded", () => {
  const botoes =
  document.querySelectorAll(".curriculo");
  const msg =
  document.getElementById("msg");
  
  botoes.forEach(botao => {
    botao.addEventListener("click", () => {
      msg.style.display = "inline-block";
      setTimeout(() => {
      msg.style.display = "none";
      }, 3000);
    });
  });
})