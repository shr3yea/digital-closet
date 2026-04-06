function initDigitalCloset() {
  const heightRange = document.getElementById("height-range");
  const heightValue = document.getElementById("height-value");
  const bodyType = document.getElementById("body-type");
  const avatarContainer = document.getElementById("avatar-container");

  function applyFittingRoom() {
    if (heightRange && heightValue) {
      const v = heightRange.value;
      heightValue.textContent = v;
      heightRange.setAttribute("aria-valuenow", v);
    }

    if (!avatarContainer || !heightRange || !bodyType) return;

    const h = Number.parseInt(heightRange.value, 10);
    const minH = Number(heightRange.min) || 150;
    const maxH = Number(heightRange.max) || 180;
    const tRaw = maxH > minH ? (h - minH) / (maxH - minH) : 0.5;
    const t = Number.isFinite(tRaw) ? Math.min(1, Math.max(0, tRaw)) : 0.5;
    const heightScale = 0.72 + t * 0.56;

    const type = bodyType.value;
    let sx = 1;
    let sy = 1;
    if (type === "petite") {
      sx = 0.86;
      sy = 0.88;
    } else if (type === "tall") {
      sx = 0.92;
      sy = 1.12;
    } else if (type === "curvy") {
      sx = 1.14;
      sy = 1.05;
    }

    let scaleX = heightScale * sx;
    let scaleY = heightScale * sy;
    if (!Number.isFinite(scaleX) || !Number.isFinite(scaleY)) {
      scaleX = 1;
      scaleY = 1;
    }

    avatarContainer.style.transform = `scale(${scaleX}, ${scaleY})`;
  }

  if (heightRange) {
    heightRange.addEventListener("input", applyFittingRoom);
    heightRange.addEventListener("change", applyFittingRoom);
  }
  if (bodyType) {
    bodyType.addEventListener("change", applyFittingRoom);
    bodyType.addEventListener("input", applyFittingRoom);
  }
  applyFittingRoom();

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

    if (grid && emptyMsg) {
      grid.insertBefore(card, emptyMsg);
    }
  }

  if (form && fileInput && categorySelect) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const file = fileInput.files?.[0];
      const category = categorySelect.value;
      if (!file || !category) return;

      const url = URL.createObjectURL(file);
      addClothingCard(url, category);
      form.reset();
    });
  }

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
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initDigitalCloset);
} else {
  initDigitalCloset();
}
