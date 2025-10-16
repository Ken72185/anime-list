const animeList = document.getElementById('animeList');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const animeDetail = document.getElementById('animeDetail');
const detailContent = document.getElementById('detailContent');
const backBtn = document.getElementById('backBtn');

async function getAnime(query = "") {
  animeList.innerHTML = "<p>Sedang memuat...</p>";
  animeList.classList.remove("hidden");
  animeDetail.classList.add("hidden");

  try {
    const url = query
      ? `https://api.jikan.moe/v4/anime?q=${query}&limit=20`
      : `https://api.jikan.moe/v4/top/anime?limit=20`;

    const response = await fetch(url);
    const data = await response.json();
    showAnime(data.data);
  } catch (error) {
    animeList.innerHTML = "<p>Gagal memuat data 😢</p>";
  }
}

function showAnime(animeData) {
  animeList.innerHTML = "";
  animeData.forEach(anime => {
    const card = document.createElement('div');
    card.classList.add('anime-card');
    card.innerHTML = `
      <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
      <div class="anime-info">
        <h3>${anime.title}</h3>
        <p>⭐ ${anime.score || 'N/A'}</p>
        <button class="detail-btn" data-id="${anime.mal_id}">Lihat Detail</button>
      </div>
    `;
    animeList.appendChild(card);
  });

  document.querySelectorAll('.detail-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.dataset.id;
      getAnimeDetail(id);
    });
  });
}

async function getAnimeDetail(id) {
  animeList.classList.add("hidden");
  animeDetail.classList.remove("hidden");
  detailContent.innerHTML = "<p>Memuat detail...</p>";

  try {
    const res = await fetch(`https://api.jikan.moe/v4/anime/${id}`);
    const data = await res.json();
    const anime = data.data;

    const trailer = anime.trailer && anime.trailer.embed_url
      ? `<iframe width="560" height="315" src="${anime.trailer.embed_url}" frameborder="0" allowfullscreen></iframe>`
      : `<p><em>Trailer tidak tersedia.</em></p>`;

    detailContent.innerHTML = `
      <div class="detail">
        <h2>${anime.title}</h2>
        <img src="${anime.images.jpg.large_image_url}" alt="${anime.title}" width="300">
        <p><strong>Score:</strong> ${anime.score || 'N/A'}</p>
        <p><strong>Episodes:</strong> ${anime.episodes || '?'}</p>
        <p><strong>Genre:</strong> ${anime.genres.map(g => g.name).join(', ')}</p>
        <p>${anime.synopsis || 'Tidak ada sinopsis.'}</p>
        ${trailer}
      </div>
    `;
  } catch (error) {
    detailContent.innerHTML = "<p>Gagal memuat detail anime 😢</p>";
  }
}

backBtn.addEventListener('click', () => {
  animeDetail.classList.add("hidden");
  animeList.classList.remove("hidden");
});

searchBtn.addEventListener('click', () => getAnime(searchInput.value.trim()));
searchInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') getAnime(searchInput.value.trim());
});

getAnime();
