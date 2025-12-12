
  const flipCard = document.getElementById("flipCard");
  const btnFront = document.getElementById("btnFront");
  const btnBack = document.getElementById("btnBack");

  btnFront.addEventListener("click", () => {
    flipCard.classList.add("active");
  });

  btnBack.addEventListener("click", () => {
    flipCard.classList.remove("active");
  });

