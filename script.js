(function () {
  const heightRange = document.getElementById("height-range");
  const heightValue = document.getElementById("height-value");
  if (heightRange && heightValue) {
    const syncHeight = () => {
      const v = heightRange.value;
      heightValue.textContent = v;
      heightRange.setAttribute("aria-valuenow", v);
    };
    heightRange.addEventListener("input", syncHeight);
    syncHeight();
  }

  const form = document.getElementById("upload-form");
  const fileInput = document.getElementById("clothing-file");
  const categorySelect = document.getElementById("clothing-category");
  const grid = document.getElementById("clothes-grid");
  const emptyMsg = document.getElementById("closet-empty");

  let selectedCard = null;
  let itemId = 0;

  function clearSelection() {
    if (selectedCard) {
      selectedCard.classList.remove("selected");
      selectedCard = null;
    }
  }

  function addClothingCard(src, category) {
    const id = ++itemId;
    const card = document.createElement("button");
    card.type = "button";
    card.className = "clothing-card";
    card.dataset.itemId = String(id);
    card.dataset.category = category;
    card.setAttribute("role", "listitem");
    card.setAttribute("aria-label", `Clothing item: ${category}`);

    const img = document.createElement("img");
    img.src = src;
    img.alt = "";

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = category;

    card.append(img, badge);

    card.addEventListener("click", () => {
      if (selectedCard === card) {
        clearSelection();
        return;
      }
      clearSelection();
      selectedCard = card;
      card.classList.add("selected");
    });

    grid.insertBefore(card, emptyMsg);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const file = fileInput.files?.[0];
    const category = categorySelect.value;
    if (!file || !category) return;

    const url = URL.createObjectURL(file);
    addClothingCard(url, category);
    form.reset();
  });

  document.querySelectorAll(".slot-drop").forEach((slot) => {
    const placeholder = document.createElement("span");
    placeholder.className = "slot-placeholder";
    placeholder.textContent = "Empty";
    slot.appendChild(placeholder);

    slot.addEventListener("click", () => {
      if (slot.querySelector("img")) {
        slot.innerHTML = "";
        slot.classList.remove("filled");
        const ph = document.createElement("span");
        ph.className = "slot-placeholder";
        ph.textContent = "Empty";
        slot.appendChild(ph);
        return;
      }

      if (!selectedCard) return;

      const imgSrc = selectedCard.querySelector("img")?.src;
      if (!imgSrc) return;

      slot.innerHTML = "";
      slot.classList.add("filled");
      const img = document.createElement("img");
      img.src = imgSrc;
      img.alt = "";
      slot.appendChild(img);
    });

    slot.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        slot.click();
      }
    });
  });
})();
