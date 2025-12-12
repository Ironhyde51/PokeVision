
function applySearch() {
    let searchBox = document.getElementById('searchInput');
    let searchText = searchBox.value.toLowerCase();
    let result = [];
    for (let i = 0; i < allPokemon.length; i++) {
        let name = allPokemon[i].name.toLowerCase();
        if (name.indexOf(searchText) !== -1) {
            result[result.length] = allPokemon[i];
        }
    }
    filteredPokemon = result;
    currentPage = 1;
    renderGrid();
}

function getActiveTypes() {
    let buttons = document.querySelectorAll('.type-filter-btn.bg-opacity-50');
    let types = [];
    for (let i = 0; i < buttons.length; i++) {
        types[types.length] = buttons[i].textContent.toLowerCase();
    }
    return types;
}

function pokemonMatchesType(pokemon, types) {
    for (let i = 0; i < pokemon.types.length; i++) {
        let typeName = pokemon.types[i].type.name;
        for (let j = 0; j < types.length; j++) {
            if (types[j] === typeName) return true;
        }
    }
    return false;
}

function filterPokemonByTypes(types) {
    let result = [];
    for (let i = 0; i < allPokemon.length; i++) {
        if (types.length === 0 || pokemonMatchesType(allPokemon[i], types)) {
            result[result.length] = allPokemon[i];
        }
    }
    filteredPokemon = result;
}

function applyTypeFilter() {
    let types = getActiveTypes();
    filterPokemonByTypes(types);
    currentPage = 1;
    renderGrid();
}

function onTypeButtonClick(button) {
    if (button.className.indexOf('bg-opacity-50') === -1) {
        button.className += ' bg-opacity-50';
    } else {
        button.className = button.className.replace(' bg-opacity-50', '');
    }
    applyTypeFilter();
}

function getSortType() {
    let select = document.getElementById('sortSelect');
    return select.value;
}

function sortByName() {
    for (let i = 0; i < filteredPokemon.length - 1; i++) {
        for (let j = i + 1; j < filteredPokemon.length; j++) {
            if (filteredPokemon[i].name > filteredPokemon[j].name) {
                let tmp = filteredPokemon[i];
                filteredPokemon[i] = filteredPokemon[j];
                filteredPokemon[j] = tmp;
            }
        }
    }
}

function sortByWeight() {
    for (let i = 0; i < filteredPokemon.length - 1; i++) {
        for (let j = i + 1; j < filteredPokemon.length; j++) {
            if (filteredPokemon[i].weight > filteredPokemon[j].weight) {
                let tmp = filteredPokemon[i];
                filteredPokemon[i] = filteredPokemon[j];
                filteredPokemon[j] = tmp;
            }
        }
    }
}

function sortByHeight() {
    for (let i = 0; i < filteredPokemon.length - 1; i++) {
        for (let j = i + 1; j < filteredPokemon.length; j++) {
            if (filteredPokemon[i].height > filteredPokemon[j].height) {
                let tmp = filteredPokemon[i];
                filteredPokemon[i] = filteredPokemon[j];
                filteredPokemon[j] = tmp;
            }
        }
    }
}

function sortFilteredPokemon(type) {
    if (type === 'name') sortByName();
    else if (type === 'weight') sortByWeight();
    else if (type === 'height') sortByHeight();
}

function applySorting() {
    let type = getSortType();
    sortFilteredPokemon(type);
    currentPage = 1;
    renderGrid();
}
