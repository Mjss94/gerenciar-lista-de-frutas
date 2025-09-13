const gerenciarListaDeFrutas = [
    {
        nome: 'Maca verde',
        quantidade: '2',
    },
    {
        nome: 'Banana prata',
        quantidade: '10',
    },
    {
        nome: 'Goiaba',
        quantidade: '4',
    },
    {
        nome: 'Abacaxi',
        quantidade: '5',
    },
    {
        nome: 'Morango',
        quantidade: '9',
    },
];

function mostrarFrutas() {
    gerenciarListaDeFrutas.forEach(function(fruta) {
        console.log(fruta.nome, fruta.quantidade);
    });
}

module.exports = { mostrarFrutas }; 