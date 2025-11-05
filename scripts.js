$(document).ready(function() {
    // Ouvrir la lightbox 
    $('.gallery img').on('click', function() {
        var fullImgSrc = $(this).attr('data-full'); // Récupère l'URL complète de l'image
        var title = $(this).attr('alt'); // Récupère le titre de l'image
        $('#lightbox-img').attr('src', fullImgSrc); // Met à jour l'image dans la lightbox
        $('#caption').text(title); // Met à jour le titre dans la lightbox
        $('#lightbox').css('display', 'block'); // Affiche la lightbox
    });

    // Fermer la lightbox en cliquant sur l'image dans la lightbox
    $('#lightbox-img').on('click', function() {
        $('#lightbox').css('display', 'none'); // Cache la lightbox
    });

    // Fermer la lightbox en cliquant en dehors de l'image
    $('#lightbox').on('click', function(event) {
        if ($(event.target).is('#lightbox') &&!$(event.target).is('#lightbox-img')) {
            $('#lightbox').css('display', 'none'); // Cache la lightbox si on clique en dehors de l'image et non sur l'image elle-même
        }
    });
});
