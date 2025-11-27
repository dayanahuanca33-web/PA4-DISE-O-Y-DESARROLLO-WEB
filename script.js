$(document).ready(function () {

    // ----- CAMBIO DEL BANNER -----
    let indice = 0;
    const imagenes = $(".banner-img");
    const total = imagenes.length;

    // Muestra la primera imagen
    imagenes.hide();
    imagenes.eq(0).show();

    function cambiarBanner() {
        // Oculta la imagen actual
        imagenes.eq(indice).fadeOut(1000);

        // Pasa a la siguiente imagen
        indice = (indice + 1) % total;

        // Muestra la nueva imagen
        imagenes.eq(indice).fadeIn(1000);
    }

    // Cambia cada 3 segundos
    setInterval(cambiarBanner, 3000);


    // ----- FORMULARIO -----
    $("#formRegistro").on("submit", function (e) {
        e.preventDefault();

        let nombre = $("#nombre").val().trim();
        let email = $("#email").val().trim();

        // Verifica que los campos no estén vacíos
        if (nombre === "" || email === "") {
            alert("Por favor ingresa nombre y correo.");
            return;
        }

        // Mensaje de confirmación
        alert("¡Registro exitoso!\nGracias por unirte, " + nombre);
        this.reset();
    });

});
