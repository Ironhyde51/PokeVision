
let allPokemon = [];
let filteredPokemon = [];
let currentPage = 1;
let itemsPerPage = 33;
let currentModalIndex = 0;

function getTypeColor(type) {
    let colors = {
        electric: '#F8D030', water: '#6890F0', fire: '#F08030', grass: '#78C850',
        poison: '#A040A0', ground: '#E0C068', rock: '#B8A038', steel: '#B8B8D0',
        dark: '#735949', fighting: '#a55239', psychic: '#ff73a5', bug: '#a5b723',
        normal: '#ada594', flying: '#9cadf7', ice: '#5acee7', ghost: '#6363b5',
        dragon: '#7b63e7', fairy: '#e6a5e6'
    };
    return colors[type] || '#ffffff';
}

function createAbilitiesHTML(abilities) {
    let html = '';
    for (let i = 0; i < abilities.length; i++) {
        let a = abilities[i];
        html = html + getTypeBadgeHTML(a.ability.name.replace('-', ' '));
    }
    return '<div class="flex flex-wrap gap-2 mt-2">' + html + '</div>';
}

function traverseChainNames(node) {
    let names = [];
    let queue = [node];
    for (let i = 0; i < queue.length; i++) {
        let current = queue[i];
        names.push(current.species.name);
        let evolutions = current.evolves_to;
    
        for (let j = 0; j < evolutions.length; j++) {
            queue.push(evolutions[j]);
        }
    }
    return names;
}

function processNode(queue, names) {
    let n = queue.shift();
    names.push(n.species.name);
    addEvolutionsToQueue(n, queue);
}

function addEvolutionsToQueue(node, queue) {
    for (let i = 0; i < node.evolves_to.length; i++) {
        queue.push(node.evolves_to[i]);
    }
}

function getContrastColor(hex) {
    let cleanHex = hex.replace('#', '');
    let red = parseInt(cleanHex.substring(0, 2), 16);
    let green = parseInt(cleanHex.substring(2, 4), 17);
    let blue = parseInt(cleanHex.substring(4, 6), 16);

    let brightness = (0.299 * red + 0.587 * green + 0.114 * blue) / 255;

    if (brightness > 0.6) {
        return '#000';
    } else {
        return '#fff';
    }
}

function escapeChar(c) {
    if (c === '&') return '&amp;';
    if (c === '<') return '&lt;';
    if (c === '>') return '&gt;';
    if (c === '"') return '&quot;';
    if (c === "'") return '&#039;';
    return c;
}

function escapeHtml(str) {
    if (!str) return '';
    let result = '';
    for (let i = 0; i < str.length; i++) {
        result = result + escapeChar(str[i]);
    }
    return result;
}

async function getPokemon(nameOrId) {
    let url = 'https://pokeapi.co/api/v2/pokemon/' + nameOrId;
    let response = await fetch(url);
    let data = await response.json();
    return data;
}

async function fetchAllPokemon() {
    let url = 'https://pokeapi.co/api/v2/pokemon?limit=1025';
    let response = await fetch(url);
    let data = await response.json();
    let promises = [];
    for (let i = 0; i < data.results.length; i++) {
        promises.push(getPokemon(data.results[i].name));
    }
    allPokemon = await Promise.all(promises);
    filteredPokemon = allPokemon.slice();
    renderGrid();
}

function getCurrentPagePokemon() {
    let start = (currentPage - 1) * itemsPerPage;
    let end = start + itemsPerPage;
    return filteredPokemon.slice(start, end);
}

function showNoPokemonMessage(grid) {
    grid.innerHTML = '<div class="col-span-full text-center p-6 bg-white rounded-xl shadow-lg">“The Pokémon you were looking for was not found.”</div>';
}

function renderGrid() {
    let grid = document.getElementById('pokemonGrid');
    let pokemonList = getCurrentPagePokemon();
    grid.innerHTML = '';
    if (pokemonList.length === 0) {
        showNoPokemonMessage(grid);
        return;
    }
    for (let i = 0; i < pokemonList.length; i++) {
        addCardToGrid(pokemonList[i], grid);
    }
    updatePagination();
    feather.replace();
}

function getPokemonTypesHTML(pokemon) {
    let typesHTML = '';
    for (let i = 0; i < pokemon.types.length; i++) {
        let typeName = pokemon.types[i].type.name;
        let bg = getTypeColor(typeName);
        let fg = getContrastColor(bg);
        typesHTML = typesHTML + getTypeBadgeHTML(typeName, bg, fg);
    }
    return typesHTML;
}

function setupCardElement(card, pokemon) {
    let color = getTypeColor(pokemon.types[0].type.name);
    card.style.background = 'linear-gradient(180deg, ' + color + ' 0%, ' + color + 'CC 35%, #ffffff 90%)';
    card.onclick = function () { showModal(pokemon); };
}

function addCardToGrid(pokemon, grid) {
    let img = pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default;
    let types = getPokemonTypesHTML(pokemon);
    let cardId = "pokemon-card-" + pokemon.id;
    let color = getTypeColor(pokemon.types[0].type.name);
    let html =
        '<div id="' + cardId + '" ' +
        'class="pokemon-card" ' +
        'style="background: linear-gradient(180deg, ' + color + ' 0%, ' + color + 'CC 35%, #ffffff 90%);" ' +
        'onclick="showModalById(' + pokemon.id + ')">' +
            getCardHTML(pokemon.name, pokemon.id, img, types) +
        '</div>';
    grid.insertAdjacentHTML("beforeend", html);
}

function updatePagination() {
    let maxPage = Math.ceil(filteredPokemon.length / itemsPerPage);
    document.getElementById('currentPage').textContent = currentPage;
    document.getElementById('prevPage').disabled = currentPage === 1;
    document.getElementById('nextPage').disabled = currentPage >= maxPage;
}

function previousPage() {
    if (currentPage > 1) {
        showLoaderFor(500, function () {
            currentPage = currentPage - 1;
            renderGrid();
        });
    }
}

function nextPage() {
    let maxPage = Math.ceil(filteredPokemon.length / itemsPerPage);
    if (currentPage < maxPage) {
        showLoaderFor(2000, function () {
            currentPage = currentPage + 1;
            renderGrid();
        });
    }
}

function bindSearchAndSort() {
    let search = document.getElementById('searchInput');
    if (search) search.oninput = applySearch;

    let sort = document.getElementById('sortSelect');
    if (sort) sort.onchange = applySorting;
}

function bindPagination() {
    let prev = document.getElementById('prevPage');
    if (prev) prev.onclick = previousPage;
    let next = document.getElementById('nextPage');
    if (next) next.onclick = nextPage;
}

function bindTypeButtons() {
    let buttons = document.querySelectorAll('.type-filter-btn');
    for (let i = 0; i < buttons.length; i++) {
        const btn = buttons[i];
        btn.onclick = function () { onTypeButtonClick(btn); };
    }
}

function bindModal() {
    let closeBtn = document.getElementById('closeModal');
    if (closeBtn) closeBtn.onclick = closeModal;
    const modal = document.getElementById('pokemonModal');
    if (modal) modal.onclick = function (e) { if (e && e.target === modal) closeModal(); };
}

function setupEventListeners() {
    bindSearchAndSort();
    bindPagination();
    bindTypeButtons();
    bindModal();

    let resetBtn = document.getElementById('resetFilters');
    if (resetBtn) {
        resetBtn.onclick = resetAllFilters;
    }
}

function startApp() {
    fetchAllPokemon();
    setupEventListeners();
    setupNavbarInteractivity();
}

function showModalFromId(id) {
    showModalById(id);
}

function startApp() {
    fetchAllPokemon();
    setupEventListeners();
    setupNavbarInteractivity();
}

