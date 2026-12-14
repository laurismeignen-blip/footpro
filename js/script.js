// Listener 1: clicking an offer writes into the page
const offerButtons = document.querySelectorAll(".btn-offer");
const offerMessage = document.querySelector("#offer-message");

offerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".card-offer");
    const name = card.querySelector("h3").innerText;
    const price = card.querySelector(".price").innerText;

    document.querySelectorAll(".card-offer").forEach((offer) => {
      offer.classList.remove("selected");
    });
    card.classList.add("selected");

    offerMessage.innerText = `Tu as choisi l'offre ${name} (${price}). Inscris-toi plus bas pour la précommander !`;
  });
});

// Listener 2: the copy button reads the promo code and copies it to the clipboard
const copyButton = document.querySelector("#copy-button");
const promoCode = document.querySelector("#promo-code");

copyButton.addEventListener("click", () => {
  navigator.clipboard.writeText(promoCode.innerText).then(() => {
    copyButton.innerHTML = '<i class="fa-solid fa-check"></i> Copié !';
    setTimeout(() => {
      copyButton.innerHTML = '<i class="fa-regular fa-copy"></i> Copier';
    }, 2000);
  });
});
