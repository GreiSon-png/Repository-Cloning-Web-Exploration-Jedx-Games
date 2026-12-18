// 📦 1. Data Game
const gamesData = [
  {
    id: 1,
    title: "Cyber Surge",
    genre: "Action",
    description: "Pertarungan futuristik berkecepatan tinggi di kota neon.",
    developer: "Neon Pixel Studio",
    price: "Rp 50.000",
    image: "/assets/game1.jpg"
  },
  {
    id: 2,
    title: "Lost Horizon",
    genre: "Adventure",
    description: "Jelajahi pulau tersembunyi dan pecahkan teka-teki kuno.",
    developer: "Aura Games",
    price: "Gratis",
    image: "/assets/game2.jpg"
  },
  {
    id: 3,
    title: "Hollow Craft",
    genre: "Indie",
    description: "Petualangan piksel buatan developer indie dengan cerita mendalam.",
    developer: "Pixel Art Studio",
    price: "Rp 35.000",
    image: "/assets/game3.jpg"
  },
  {
    id: 4,
    title: "Realm of Valor",
    genre: "RPG",
    description: "Bentuk tim pahlawanmu dan kalahkan raja kegelapan.",
    developer: "Mythic Entertainment",
    price: "Rp 120.000",
    image: "/assets/game4.jpg"
  },
  {
    id: 5,
    title: "Street Goal 2026",
    genre: "Sport",
    description: "Pertandingan sepak bola jalanan dengan trik dan gaya bebas.",
    developer: "Kickoff Labs",
    price: "Gratis",
    image: "/assets/game5.jpg"
  },
  {
    id: 6,
    title: "Retro Drift 80s",
    genre: "Racing",
    description: "Balapan mobil synthwave dengan trek meliuk tajam.",
    developer: "Velocity Works",
    price: "Rp 40.000",
    image: "/assets/game6.jpg"
  }
];

// 🎨 2. Fungsi Menampilkan Kartu Game
function displayGames(games) {
  const container = document.getElementById("course-list");
  if (!container) return; // Mencegah error jika halaman tidak memiliki #course-list

  container.innerHTML = "";

  // 📭 Pesan jika hasil pencarian kosong
  if (games.length === 0) {
    container.innerHTML = "<p class='no-game'>Game tidak ditemukan!</p>";
    return;
  }

  games.forEach((game) => {
    const card = document.createElement("div");
    card.classList.add("menu-card");

    card.innerHTML = `
      <img src="${game.image}" alt="${game.title}">
      <div class="menu-card-content">
        <h3>${game.title}</h3>
        <p>${game.description}</p>
        <small>Developer: ${game.developer}</small>
        <div class="card-footer">
          <strong>${game.price}</strong>
          <a href="#" class="btn-play" data-id="${game.id}">Main Sekarang</a>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

// 🪟 3. Fungsi Kelola Modal Detail Game
function openModal(game) {
  document.getElementById("modal-img").src = game.image;
  document.getElementById("modal-title").textContent = game.title;
  document.getElementById("modal-genre").innerHTML = `<strong>Genre:</strong> ${game.genre}`;
  document.getElementById("modal-desc").textContent = game.description;
  document.getElementById("modal-dev").innerHTML = `<strong>Developer:</strong> ${game.developer}`;
  document.getElementById("modal-price").textContent = game.price;

  const modal = document.getElementById("game-modal");
  if (modal) modal.classList.add("active");
}

function closeModal() {
  const modal = document.getElementById("game-modal");
  if (modal) modal.classList.remove("active");
}

// 🚀 4. Inisialisasi Event Listener saat DOM Ready
document.addEventListener("DOMContentLoaded", () => {
  // Render awal game jika berada di halaman utama
  displayGames(gamesData);

  // 🔍 Event Listener Pencarian
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const keyword = e.target.value.toLowerCase();
      const filteredGames = gamesData.filter((game) => {
        return game.title.toLowerCase().includes(keyword) ||
               game.genre.toLowerCase().includes(keyword);
      });
      displayGames(filteredGames);
    });
  }

  // 📱 Event Listener Menu Mobile
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const navLinks = document.getElementById("nav-links");
  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }

  // 🪟 Event Listener Klik Tombol "Main Sekarang" (Event Delegation)
  const courseList = document.getElementById("course-list");
  if (courseList) {
    courseList.addEventListener("click", (e) => {
      if (e.target.classList.contains("btn-play")) {
        e.preventDefault();
        const gameId = parseInt(e.target.getAttribute("data-id"));
        const selectedGame = gamesData.find((g) => g.id === gameId);
        if (selectedGame) {
          openModal(selectedGame);
        }
      }
    });
  }

  // ❌ Event Listener Tutup Modal
  const closeBtn = document.getElementById("close-modal");
  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  const modal = document.getElementById("game-modal");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // 🏷️ Event Listener Filter Kategori Genre
const filterButtons = document.querySelectorAll(".filter-btn");
if (filterButtons.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Hapus kelas 'active' dari semua tombol, lalu pasang ke tombol yang diklik
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedGenre = btn.getAttribute("data-genre");

      // Kosongkan kolom pencarian agar tidak bentrok
      if (searchInput) searchInput.value = "";

      if (selectedGenre === "All") {
        displayGames(gamesData);
      } else {
        const filtered = gamesData.filter(
          (game) => game.genre === selectedGenre
        );
        displayGames(filtered);
      }
    });
  });
}

// 🎮 Aksi Tombol "Mainkan Sekarang" di dalam Modal
  const modalPlayBtn = document.getElementById("modal-play-btn");
  const toast = document.getElementById("toast");

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }

  if (modalPlayBtn) {
    modalPlayBtn.addEventListener("click", () => {
      const gameTitle = document.getElementById("modal-title").textContent;
      closeModal();
      showToast(`Memuat "${gameTitle}"... Siap bermain! 🕹️`);
    });
  }

  // ✉️ Validasi sederhana Form Kontak
  const contactForm = document.querySelector(".contact form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactForm.reset();
      showToast("Pesan berhasil dikirim ke developer! 📩");
    });
  }

});