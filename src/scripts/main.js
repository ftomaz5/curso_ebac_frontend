// Destaca o produto quando o mouse passa por cima do botão
document.querySelectorAll('.product-button').forEach(function (botao) {
    botao.addEventListener('mouseenter', function () {
        botao.closest('.product-item').classList.add('product-item--ativo');
    });

    botao.addEventListener('mouseleave', function () {
        botao.closest('.product-item').classList.remove('product-item--ativo');
    });
});
