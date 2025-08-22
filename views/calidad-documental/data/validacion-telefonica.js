var dataSet = [
    ['30-01-2024 14:31:17 PM', '192', 'Reingreso calidad documental 1', 'SOFTWARE ULTIMATE 1', 'Alexander Sanz Sanz', 'Joel n Test Santos Santos', 'Citibanamez canal directo auto', 'Regimen', 'Alejandro Administrador', 'Prioridad', ],
    ['03-01-2024 14:31:17 PM', '193', 'Enviado calidad documental 2', 'SOFTWARE ULTIMATE 2', 'Alexander Sanz Sanz', 'Joel n Test Santos Santos', 'Citibanamez canal directo auto', 'Regimen', 'Alejandro Administrador', 'Reingreso', ],
    ['04-01-2024 14:31:17 PM', '194', 'Enviado calidad documental 3', 'SOFTWARE ULTIMATE 3', 'Alexander Sanz Sanz', 'Joel n Test Santos Santos', 'Citibanamez canal directo auto', 'Regimen', 'Alejandro Administrador', 'Normal', ],
    ['12-01-2024 14:31:17 PM', '195', 'Enviado calidad documental 4', 'SOFTWARE ULTIMATE 4', 'Alexander Sanz Sanz', 'Joel n Test Santos Santos', 'Citibanamez canal directo auto', 'Regimen', 'Alejandro Administrador', '', ],
    

    
];
// Crear inputs en cada encabezado
$('#validacionTelefonica thead tr')
.clone(true)
.addClass('filters')
.appendTo('#validacionTelefonica thead');

var table = new DataTable('#validacionTelefonica', {
data: dataSet,
columns: [
    { title: 'Fecha cambio de estatus' },
    { title: 'Pedido' },
    { title: 'Estatus' }, 
    { title: 'Bróker' },
    { title: 'Ejecutivo' },
    { title: 'Acreditado' },
    { title: 'Banco' },
    { title: 'Regimen' },
    { title: 'Analista' },
    { title: 'Estado' }
],
responsive: true,       // Activa responsive
scrollX: true,   
orderCellsTop: true,
fixedHeader: true,
createdRow: function(row, data) {
    if (data[9] === 'Prioridad') {
        $(row).addClass('prioridad-alta');
    } else if (data[9] === 'Reingreso') {
        $(row).addClass('reingreso');
    }
},
// initComplete: function () {
//     var api = this.api();

//     // Crear fila de filtros
//     $(api.table().header()).after('<tr class="filters"></tr>');

//     api.columns().every(function (colIdx) {
//         var cell = $('<th></th>').appendTo($(api.table().header()).next());

//         // No agregar input para la primera columna (índice 0)
//         if (colIdx === 0) return;

//         var title = this.header().textContent;
//         $('<input type="text" placeholder="Filtrar ' + title + '" />')
//             .appendTo(cell)
//             .on('keyup change', function () {
//                 api.column(colIdx).search(this.value).draw();
//             });
//     });
// }
});

// Botones de filtrado rápido
$('.btnPrioridad').on('click', function () {
table.column(9).search('Prioridad').draw();
});
$('.btnReingreso').on('click', function () {
table.column(9).search('Reingreso').draw();
});
$('.btnTodos').on('click', function () {
table.column(9).search('').draw();
});
