document.addEventListener("DOMContentLoaded", function () {
  function calculateRank(wins, losses) {
    const balance = wins - losses;
    let level;

    if (wins < 10) {
      level = "Ferro";
    } else if (wins >= 11 && wins <= 20) {
      level = "Bronze";
    } else if (wins >= 21 && wins <= 50) {
      level = "Prata";
    } else if (wins >= 51 && wins <= 80) {
      level = "Ouro";
    } else if (wins >= 81 && wins <= 90) {
      level = "Diamante";
    } else if (wins >= 91 && wins <= 100) {
      level = "Lendário";
    } else if (wins >= 101) {
      level = "Imortal";
    } else {
      level = "Indefinido";
    }

    return `O Herói tem um saldo de ${balance} e está no nível de ${level}`;
  }

  const form = document.getElementById("rank-form");
  const resultParagraph = document.getElementById("result");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const wins = parseInt(document.getElementById("wins").value);
    const losses = parseInt(document.getElementById("losses").value);

    if (!isNaN(wins) && !isNaN(losses)) {
      const message = calculateRank(wins, losses);
      resultParagraph.textContent = message;
    } else {
      resultParagraph.textContent =
        "Por favor, insira valores válidos para vitórias e derrotas.";
    }
  });
});
