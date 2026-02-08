const botaoPlayPause =
	document.getElementById('play-pause');
const audioCapitulo = document.getElementById(
	'audio-capitulo'
);
const botaoAvancar =
	document.getElementById('proximo');
const botaoVoltar =
  document.getElementById('anterior');
const nomeCapitulo = document.getElementById('capitulo')

const numeroCapitulos = 10;

let isPlaying = false;
let capituloAtual = 1;

function playPauseDecider() {
	if (isPlaying) {
		botaoPlayPause.classList.remove(
			'bi-pause-circle'
		);
		botaoPlayPause.classList.add(
			'bi-play-circle'
		);
		pausarFaixa();
		isPlaying = false;
	} else {
		isPlaying = true;
		tocarFaixa();

		botaoPlayPause.classList.remove(
			'bi-play-circle'
		);
		botaoPlayPause.classList.add(
			'bi-pause-circle'
		);
	}
}

function tocarFaixa() {
	audioCapitulo.play();
}

function pausarFaixa() {
	audioCapitulo.pause();
}

function proximaFaixa() {
	if (capituloAtual === numeroCapitulos) {
		capituloAtual = 1;
	} else {
		capituloAtual += 1;
	}
	audioCapitulo.src =
		'./books/dom-casmurro/' +
		capituloAtual +
		'.mp3';
	isPlaying = true;
  tocarFaixa();
  trocarNomeFaixa()
}
function faixaAnterior() {
	if (capituloAtual === numeroCapitulos) {
		capituloAtual = 1;
	} else {
		capituloAtual -= 1;
	}
	audioCapitulo.src =
		'./books/dom-casmurro/' +
		capituloAtual +
		'.mp3';
	isPlaying = true;
  tocarFaixa();
  trocarNomeFaixa()
}


function trocarNomeFaixa() {
  nomeCapitulo.innerHTML = 'Capitulo' + capituloAtual

}

botaoPlayPause.addEventListener(
	'click',
	playPauseDecider
);

botaoAvancar.addEventListener(
	'click',
	proximaFaixa
);
botaoVoltar.addEventListener(
	'click',
	faixaAnterior
);


