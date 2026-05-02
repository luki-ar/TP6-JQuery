$(document).ready(function() {
    
    // 1. Inicializamos la DataTable sin el archivo de idioma remoto
    let miTabla = $('#tablaTareas').DataTable();

    // 2. Cambio de estilo dinámico (Hover en el título)
    $('#tituloPrincipal').hover(
        function() {
            $(this).css('color', '#0d6efd');
        }, function() {
            $(this).css('color', 'black');
        }
    );

    // 3. Funcionalidad del botón Agregar
    $('#btnAgregar').click(function() {
        let tarea = $('#nombreTarea').val().trim();
        let prioridad = $('#prioridadTarea').val();

        if (tarea === "") {
            $('#mensajeError').fadeIn();
            return;
        } else {
            $('#mensajeError').fadeOut();
        }

        let botonEliminar = '<button class="btn btn-danger btn-sm btn-eliminar">Eliminar</button>';

        let nuevaFila = miTabla.row.add([
            tarea,
            prioridad,
            botonEliminar
        ]).draw(false).node();

        $(nuevaFila).hide().fadeIn(1000);
        $('#nombreTarea').val('');
    });

    // 4. Eliminación de tareas
    $('#tablaTareas tbody').on('click', '.btn-eliminar', function() {
        let filaActual = $(this).closest('tr');

        filaActual.fadeOut(800, function() {
            miTabla.row(filaActual).remove().draw(false);
        });
    });

});