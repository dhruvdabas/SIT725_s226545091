const escapeHtml = (value) => {
    return $('<div>').text(value === undefined || value === null ? '' : String(value)).html();
}

const addPlantToApp = (plant) => {
    $.ajax({
        url: '/api/plants',
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(plant),
        success: (result) => {
            M.toast({ html: result.message });
            $('#plantForm')[0].reset();
            M.updateTextFields();
            M.Modal.getInstance(document.getElementById('modal1')).close();
            getPlants();
        },
        error: (xhr) => {
            const message = xhr.responseJSON ? xhr.responseJSON.message : 'Could not add the plant';
            M.toast({ html: 'Error: ' + escapeHtml(message) });
        }
    })
}

const submitForm = () => {
    let formData = {};
    formData.name = $('#name').val().trim();
    formData.scientificName = $('#scientificName').val().trim();
    formData.light = $('#light').val().trim();
    formData.waterEveryDays = Number($('#waterEveryDays').val());
    formData.careLevel = $('#careLevel').val();
    formData.petSafe = $('#petSafe').is(':checked');
    formData.image = $('#image').val().trim();
    formData.careTip = $('#careTip').val().trim();

    console.log("Form Data Submitted: ", formData);
    addPlantToApp(formData);
}

const addCards = (items) => {
    $("#card-section").empty();
    items.forEach(item => {
        const petBadge = item.petSafe
            ? '<span class="new badge green" data-badge-caption="">Pet safe</span>'
            : '<span class="new badge red" data-badge-caption="">Not pet safe</span>';
        let itemToAppend = '<div class="col s12 m6 l4 center-align">' +
            '<div class="card medium"><div class="card-image waves-effect waves-block waves-light"><img class="activator" src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.name) + '">' +
            '</div><div class="card-content">' +
            '<span class="card-title activator grey-text text-darken-4">' + escapeHtml(item.name) + '<i class="material-icons right">more_vert</i></span>' +
            '<p class="scientific-name">' + escapeHtml(item.scientificName) + '</p>' +
            '<p class="care-level">Care: ' + escapeHtml(item.careLevel) + '</p></div>' +
            '<div class="card-reveal">' +
            '<span class="card-title grey-text text-darken-4">' + escapeHtml(item.name) + '<i class="material-icons right">close</i></span>' +
            '<p><i class="material-icons tiny">wb_sunny</i> ' + escapeHtml(item.light) + '</p>' +
            '<p><i class="material-icons tiny">opacity</i> Water every ' + escapeHtml(item.waterEveryDays) + ' days</p>' +
            '<p>' + petBadge + '</p><br>' +
            '<p class="card-text">' + escapeHtml(item.careTip) + '</p>' +
            '</div></div></div>';
        $("#card-section").append(itemToAppend)
    });
    $('#plant-count').text(items.length + ' plants loaded from MongoDB');
}

const getPlants = () => {
    $.get('/api/plants', (response) => {
        if (response.statusCode === 200) {
            addCards(response.data);
        }
        else {
            console.log(response)
        }
    })
}

$(document).ready(function () {
    $('.materialboxed').materialbox();
    $('#formSubmit').click(() => {
        submitForm();
    })
    getPlants();
    $('.modal').modal();
    $('select').formSelect();
});
