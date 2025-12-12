
function showModal(pokemon) {
    let pageList = getCurrentPagePokemon();        
    let index = pageList.indexOf(pokemon);         

    if (index >= 0) {
        currentModalIndex = index;
    }

    fillModalWithData(pokemon);
    openModal();
}

function showModalById(id) {
    for (let i = 0; i < allPokemon.length; i++) {
        if (allPokemon[i].id === id) {
            showModal(allPokemon[i]);
            return;
        }
    }
}

function previousPokemon() {
    let pageList = getCurrentPagePokemon();

    if (currentModalIndex > 0) {
        currentModalIndex = currentModalIndex - 1;
        let p = pageList[currentModalIndex];
        fillModalWithData(p);
        updateModalNavButtons();
    }
}

function nextPokemon() {
    let pageList = getCurrentPagePokemon();
    let last = pageList.length - 1;

    if (currentModalIndex < last) {
        currentModalIndex = currentModalIndex + 1;
        let p = pageList[currentModalIndex];
        fillModalWithData(p);
        updateModalNavButtons();
    }
}

function updateModalNavButtons() {
    let pageList = getCurrentPagePokemon();  
    let last = pageList.length - 1;           
    let prev = document.getElementById('modalPrev');
    let next = document.getElementById('modalNext');
    if (prev) {
        if (currentModalIndex === 0) {
            prev.style.display = "none";   
        } else {
            prev.style.display = "flex";   
        }
    }
    if (next) {
        if (currentModalIndex >= last) {
            next.style.display = "none";   
        } else {
            next.style.display = "flex";   
        }
    }
}

function fillModalWithData(pokemon) {
    let modal = document.getElementById('modalContent');
    let type = pokemon.types[0].type.name;

    modal.innerHTML = getModalContentHTML(pokemon);
    applyModalStyle(modal, type);

    feather.replace();
    loadEvolutionChain(pokemon.id);
}

function getModalContentHTML(pokemon) {
    let height = (pokemon.height / 10).toFixed(1);
    let weight = (pokemon.weight / 10).toFixed(1);
    let header = getModalHeaderHTML(pokemon.name, pokemon.id, pokemon.sprites.other['official-artwork'].front_default);
    let info = getModalInfoHTML(height, weight);
    let stats = createStatsHTML(pokemon.stats);
    let abilities = createAbilitiesHTML(pokemon.abilities);
    let evoBox = '<div class="evolution-chain flex gap-4 mt-2"></div>';

    return header +
        info +
        '<h3 class="text-xl font-bold mt-4">Stats</h3>' + stats +
        '<h3 class="text-xl font-bold mt-4">Abilities</h3>' + abilities +
        '<h3 class="text-xl font-bold mt-4">Evolution Chain</h3>' + evoBox;
}

function createStatsHTML(stats) {
    return stats.map(s => {
        let value = s.base_stat;
        let capped = Math.min(value, 200);
        let widthPercent = Math.round((capped / 200) * 100);
        return getStatLineHTML(s.stat.name.replace('-', ' '), value, widthPercent);
    }).join('');
}

function applyModalStyle(modal, typeName) {
    let color = getTypeColor(typeName);

    modal.style.background =
        'linear-gradient(180deg, ' +
        color + ' 0%, ' +
        color + 'CC 35%, #ffffff 90%)';

    modal.style.color = 'darkslategray';
}

async function loadEvolutionChain(pokemonId) {
    let chain = await fetchEvolutionChain(pokemonId);
    let names = traverseChainNames(chain.chain);
    renderEvolutionChain(names);
}

async function fetchEvolutionChain(pokemonId) {
    let speciesRes = await fetch(
        'https://pokeapi.co/api/v2/pokemon-species/' + pokemonId + '/'
    );
    let speciesData = await speciesRes.json();
    let chainRes = await fetch(speciesData.evolution_chain.url);
    return await chainRes.json();
}

function renderEvolutionChain(names) {
    let container = document.querySelector('.evolution-chain');
    if (container === null || container === undefined) {
        return;
    }
    container.innerHTML = '';
    loadEvolutionStage(names, container, 0);
}

async function loadEvolutionStage(names, container, index) {
    if (index >= names.length) {
        return;
    }

    let data = await getPokemon(names[index]);
    let sprite = getPokemonSprite(data);

    let html = getEvolutionHTML(data.name, sprite);
    insertHtmlInto(container, html);

    loadEvolutionStage(names, container, index + 1);
}

function getPokemonSprite(data) {
    let sprite = data.sprites.front_default;
    if (data.sprites && data.sprites.other && data.sprites.other['showdown'] && data.sprites.other['showdown'].front_default) {
        sprite = data.sprites.other['showdown'].front_default;
    }
    return sprite;
}

function insertHtmlInto(container, html) {
    container.innerHTML = container.innerHTML + html;
}

function openModal() {
    let modal = document.getElementById('pokemonModal');
    let nav = document.getElementById('modalNavContainer');
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(function () {
        modal.classList.add('active');
    }, 100);

    if (nav) {
        nav.style.display = 'flex';
    }
    updateModalNavButtons();
}

function closeModal() {
    let modal = document.getElementById('pokemonModal');
    let content = document.getElementById('modalContent');
    let nav = document.getElementById('modalNavContainer');
    modal.classList.remove('active');
    setTimeout(function () {
        modal.classList.add('hidden');
    }, 500);
    content.style.background = '';
    content.style.color = '';
    document.body.style.overflow = '';
    if (nav) {
        nav.style.display = 'none';
    }
}
