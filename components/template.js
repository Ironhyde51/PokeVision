
function getCardHTML(name, id, image, typesHTML) {
    return '<div class="pokemon-card rounded-xl shadow-lg p-6 h-64 flex flex-col items-center justify-center text-center" onclick="showModalFromId(' + id + ')">' +
        '<img src="' + image + '" alt="' + name + '" class="w-32 h-32 mx-auto mb-3">' +
        '<h3 class="text-xl font-bold capitalize mb-1">' + name + ' #' + id + '</h3>' +
        '<div class="flex gap-2 justify-center mt-2">' + typesHTML + '</div>' +
    '</div>';
}



function getTypeBadgeHTML(typeName, bgColor, textColor) {
    return '<span class="type-badge capitalize px-2 py-1 rounded" style="background:' + bgColor + '; color:' + textColor + '">' + typeName + '</span>';
}



function getLoadingCardHTML() {
    return '<div class="pokemon-card-loader animate-pulse bg-white rounded-xl shadow-lg p-6 h-64"></div>';
}



function getModalHeaderHTML(name, id, image) {
    return '<div class="w-full text-center">' +
        '<img src="' + image + '" alt="' + name + '" class="w-48 h-48 mx-auto">' +
        '<h2 class="text-3xl font-bold capitalize">' + name + '</h2>' +
        '<p class="text-gray-500">#' + id + '</p>' +
    '</div>';
}



function getModalInfoHTML(height, weight) {
    return '<div class="grid grid-cols-2 gap-4">' +
        '<div class="bg-gray-50 p-3 rounded">' +
            '<p class="text-gray-500">Höhe</p>' +
            '<p class="font-bold">' + height + ' m</p>' +
        '</div>' +
        '<div class="bg-gray-50 p-3 rounded">' +
            '<p class="text-gray-500">Gewicht</p>' +
            '<p class="font-bold">' + weight + ' kg</p>' +
        '</div>' +
    '</div>';
}



function getStatLineHTML(statName, displayValue, widthPercent) {
    return '<div class="mb-3">' +
        '<div class="flex justify-between mb-1">' +
            '<span class="text-sm">' + statName + '</span>' +
            '<span class="font-bold">' + displayValue + '</span>' +
        '</div>' +
        '<div class="w-full bg-gray-200 rounded h-2">' +
            '<div class="stat-bar rounded h-2" style="width:' + widthPercent + '%"></div>' +
        '</div>' +
    '</div>';
}



function getEvolutionHTML(name, image) {
    return '<div class="flex flex-col items-center cursor-pointer">' +
        '<img src="' + image + '" class="w-20 h-20">' +
        '<span class="capitalize text-sm mt-1">' + name + '</span>' +
    '</div>';
}

