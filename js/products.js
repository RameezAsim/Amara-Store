/* ==========================================================================
   AMARA HOME — product data & card rendering
   ========================================================================== */
window.AMARA_PRODUCTS = [
  {
    id: "p01", name: "Marlowe Linen Sofa", category: "Living Room",
    price: 1890, oldPrice: 2400, rating: 4.9, reviews: 214, badge: "Sale",
    colors: ["#B99A78", "#5E6F52", "#2E2B28"],
    img1: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600&auto=format&fit=crop",
    img2: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p02", name: "Sable Oak Coffee Table", category: "Living Room",
    price: 640, oldPrice: null, rating: 4.8, reviews: 132, badge: "New",
    colors: ["#8A6B4C", "#2E2B28"],
    img1: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=600&auto=format&fit=crop",
    img2: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p03", name: "Terra Ceramic Vase Set", category: "Decor",
    price: 96, oldPrice: 120, rating: 4.7, reviews: 88, badge: "Sale",
    colors: ["#D96C47", "#F3C7A7", "#726B63"],
    img1: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?q=80&w=600&auto=format&fit=crop",
    img2: "https://images.unsplash.com/photo-1602872030490-4a484a7b3ba6?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p04", name: "Nordic Rattan Dining Chair", category: "Dining",
    price: 310, oldPrice: null, rating: 4.9, reviews: 176, badge: null,
    colors: ["#C7A97E", "#2E2B28"],
    img1: "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=600&auto=format&fit=crop",
    img2: "https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p05", name: "Willow Woven Pendant Lamp", category: "Lighting",
    price: 220, oldPrice: 260, rating: 4.6, reviews: 61, badge: "Sale",
    colors: ["#C7A97E", "#726B63"],
    img1: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=600&auto=format&fit=crop",
    img2: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p06", name: "Ochre Boucle Armchair", category: "Living Room",
    price: 980, oldPrice: null, rating: 5.0, reviews: 94, badge: "New",
    colors: ["#D9A05B", "#7B8C5A", "#2E2B28"],
    img1: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=600&auto=format&fit=crop",
    img2: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p07", name: "Linden Walnut Bed Frame", category: "Bedroom",
    price: 1420, oldPrice: 1690, rating: 4.8, reviews: 143, badge: "Sale",
    colors: ["#6B4A2E", "#2E2B28"],
    img1: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=600&auto=format&fit=crop",
    img2: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p08", name: "Alba Handwoven Throw", category: "Textiles",
    price: 78, oldPrice: null, rating: 4.7, reviews: 201, badge: null,
    colors: ["#F3C7A7", "#5E6F52", "#726B63"],
    img1: "https://images.unsplash.com/photo-1600166898405-da9535204843?q=80&w=600&auto=format&fit=crop",
    img2: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e6?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p09", name: "Camden Bookshelf Unit", category: "Living Room",
    price: 860, oldPrice: null, rating: 4.9, reviews: 77, badge: null,
    colors: ["#8A6B4C", "#2E2B28"],
    img1: "https://images.unsplash.com/photo-1594620302200-9a762244a156?q=80&w=600&auto=format&fit=crop",
    img2: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p10", name: "Juniper Marble Dining Table", category: "Dining",
    price: 2150, oldPrice: 2490, rating: 4.9, reviews: 58, badge: "Sale",
    colors: ["#E7E2D8", "#2E2B28"],
    img1: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?q=80&w=600&auto=format&fit=crop",
    img2: "https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p11", name: "Sienna Stoneware Dinner Set", category: "Dining",
    price: 145, oldPrice: null, rating: 4.8, reviews: 109, badge: "New",
    colors: ["#D9A05B", "#726B63"],
    img1: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?q=80&w=600&auto=format&fit=crop",
    img2: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p12", name: "Moss Wool Area Rug", category: "Textiles",
    price: 410, oldPrice: 480, rating: 4.6, reviews: 66, badge: "Sale",
    colors: ["#7B8C5A", "#F3C7A7"],
    img1: "https://images.unsplash.com/photo-1600166898405-da9535204843?q=80&w=600&auto=format&fit=crop",
    img2: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=600&auto=format&fit=crop"
  }
];

function amaraStars(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function amaraProductCard(p) {
  const badge = p.badge ? `<span class="product-badge ${p.badge === 'New' ? 'new' : ''}">${p.badge}</span>` : "";
  const oldPrice = p.oldPrice ? `<span class="old">$${p.oldPrice}</span>` : "";
  const colors = p.colors.map((c, i) => `<span style="background:${c}" class="${i === 0 ? 'active' : ''}"></span>`).join("");
  return `
  <article class="product-card">
    <div class="product-media">
      ${badge}
      <button class="wishlist-btn" aria-label="Add ${p.name} to wishlist">
        <svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
      </button>
      <img class="primary" src="${p.img1}" alt="${p.name}" loading="lazy" />
      <img class="secondary" src="${p.img2}" alt="" loading="lazy" />
      <a href="product-details.html?id=${p.id}" class="product-quickview">Quick View</a>
    </div>
    <div class="product-info">
      <span class="product-cat">${p.category}</span>
      <h3><a href="product-details.html?id=${p.id}">${p.name}</a></h3>
      <div class="product-rating">${amaraStars(p.rating)} <span class="count">(${p.reviews})</span></div>
      <div class="product-price"><span class="now">$${p.price}</span>${oldPrice}</div>
      <div class="color-variants">${colors}</div>
      <button class="add-cart-btn">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>
        Add to Cart
      </button>
    </div>
  </article>`;
}

function amaraRenderGrid(elId, list) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.innerHTML = list.map(amaraProductCard).join("");
  // re-bind interactions added dynamically
  el.querySelectorAll(".wishlist-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      btn.classList.toggle("active");
      if (window.showToast) window.showToast(btn.classList.contains("active") ? "Added to wishlist" : "Removed from wishlist");
    });
  });
  el.querySelectorAll(".add-cart-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      if (window.showToast) window.showToast("Added to cart");
    });
  });
  el.querySelectorAll(".color-variants").forEach((row) => {
    row.querySelectorAll("span").forEach((sw) => {
      sw.addEventListener("click", () => {
        row.querySelectorAll("span").forEach((s) => s.classList.remove("active"));
        sw.classList.add("active");
      });
    });
  });
}

function amaraInitShopFilters() {
  const grid = document.getElementById("shop-grid");
  const panel = document.querySelector(".filter-panel");
  if (!grid || !panel) return;

  const P = window.AMARA_PRODUCTS;
  const catBoxes = panel.querySelectorAll(".filter-group:nth-of-type(1) .check-row input[type=checkbox]");
  const priceSlider = panel.querySelector(".price-slider input[type=range]");
  const colorSwatches = panel.querySelectorAll(".color-swatches span");
  const ratingRadios = panel.querySelectorAll(".rating-filter input[type=radio]");
  const applyBtn = panel.querySelector(".btn-block");
  const sortSelect = document.querySelector(".shop-toolbar select");
  const resultCount = document.getElementById("results-count");

  // Color swatches previously had no click handler at all — wire multi-select toggle.
  colorSwatches.forEach((sw) => {
    sw.addEventListener("click", () => sw.classList.toggle("active"));
  });

  function getFiltered() {
    const checkedCats = [...catBoxes]
      .filter((c) => c.checked)
      .map((c) => c.parentElement.textContent.trim().replace(/\s*\(\d+\)$/, ""));
    const maxPrice = priceSlider ? parseInt(priceSlider.value, 10) : Infinity;
    const activeColors = [...colorSwatches]
      .filter((s) => s.classList.contains("active"))
      .map((s) => s.getAttribute("data-color"));
    const checkedRating = [...ratingRadios].findIndex((r) => r.checked);
    const minRating = checkedRating === -1 ? 0 : [5, 4, 3][checkedRating];

    return P.filter((p) => {
      if (checkedCats.length && !checkedCats.includes(p.category)) return false;
      if (p.price > maxPrice) return false;
      if (activeColors.length && !p.colors.some((c) => activeColors.includes(c))) return false;
      if (p.rating < minRating) return false;
      return true;
    });
  }

  function applyFilters() {
    let list = getFiltered();
    const sortVal = sortSelect ? sortSelect.value : "";
    if (sortVal.includes("Low to High")) list = list.slice().sort((a, b) => a.price - b.price);
    else if (sortVal.includes("High to Low")) list = list.slice().sort((a, b) => b.price - a.price);
    else if (sortVal === "Newest") list = list.slice().reverse();
    else if (sortVal === "Top Rated") list = list.slice().sort((a, b) => b.rating - a.rating);

    amaraRenderGrid("shop-grid", list);
    if (resultCount) resultCount.textContent = list.length;
    if (window.showToast) window.showToast(`Showing ${list.length} product${list.length === 1 ? "" : "s"}`);
  }

  applyBtn && applyBtn.addEventListener("click", applyFilters);
  sortSelect && sortSelect.addEventListener("change", applyFilters);
  ratingRadios.forEach((r) => r.addEventListener("change", applyFilters));
}

document.addEventListener("DOMContentLoaded", () => {
  const P = window.AMARA_PRODUCTS;
  amaraRenderGrid("featured-grid", P.slice(0, 8));
  amaraRenderGrid("bestseller-grid", P.slice(4, 8).concat(P.slice(0, 0)));
  amaraRenderGrid("shop-grid", P);
  amaraRenderGrid("wishlist-grid", [P[0], P[2], P[5], P[8]]);
  amaraRenderGrid("related-grid", P.slice(2, 6));
  amaraRenderGrid("related-suggestions", P.slice(6, 10));
  amaraInitShopFilters();
});
