// Classe abstrata: Bateria
function Bateria(marca, amperagem, preco) {
    if (this.constructor === Bateria) {
        throw new Error('Bateria é uma abstração e não pode ser instanciada diretamente.');
    }

    this.marca = marca;
    this.amperagem = amperagem;
    let _preco = preco;

    this.getPreco = function () {
        return _preco;
    };

    this.setPreco = function (novoPreco) {
        if (typeof novoPreco === 'number' && novoPreco > 0) {
            _preco = novoPreco;
        }
    };

    this.aplicarDesconto = function (percentual) {
        _preco = _preco - (_preco * percentual) / 100;
    };
}

Bateria.prototype.descricao = function () {
    return `${this.marca} ${this.amperagem}Ah - R$ ${this.getPreco().toFixed(2)}`;
};

// Classe herdeira 1: BateriaAutomotiva
function BateriaAutomotiva(marca, amperagem, preco, tipoVeiculo) {
    Bateria.call(this, marca, amperagem, preco);
    this.tipoVeiculo = tipoVeiculo;
}

BateriaAutomotiva.prototype = Object.create(Bateria.prototype);
BateriaAutomotiva.prototype.constructor = BateriaAutomotiva;

BateriaAutomotiva.prototype.descricao = function () {
    return `[Automotiva] ${Bateria.prototype.descricao.call(this)} - para ${this.tipoVeiculo}`;
};

// Classe herdeira 2: BateriaMoto
function BateriaMoto(marca, amperagem, preco, cilindrada) {
    Bateria.call(this, marca, amperagem, preco);
    this.cilindrada = cilindrada;
}

BateriaMoto.prototype = Object.create(Bateria.prototype);
BateriaMoto.prototype.constructor = BateriaMoto;

BateriaMoto.prototype.descricao = function () {
    return `[Moto] ${Bateria.prototype.descricao.call(this)} - motos até ${this.cilindrada}cc`;
};

// Instâncias
const bateriaCarro = new BateriaAutomotiva('Moura', 60, 520, 'carros de passeio');
const bateriaCaminhonete = new BateriaAutomotiva('Heliar', 90, 780, 'caminhonetes');
const bateriaMoto = new BateriaMoto('Route', 5, 210, 160);

bateriaCaminhonete.aplicarDesconto(10);
bateriaMoto.setPreco(199.9);

console.log(bateriaCarro.descricao());
console.log(bateriaCaminhonete.descricao());
console.log(bateriaMoto.descricao());

console.log(bateriaCarro instanceof Bateria);
console.log(bateriaMoto instanceof BateriaMoto);

try {
    new Bateria('Genérica', 45, 300);
} catch (erro) {
    console.log(erro.message);
}
