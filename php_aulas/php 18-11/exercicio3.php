<?php

class Carro {

  public $marca;
  public $cor;
  public $velocidade_maxima;

  function setVelocidadeMaxima($vel) {
    $this->velocidade_maxima = $vel;
  }

  function getVelocidadeMaxima() {
    echo "A velocidade máxima deste carro é: $this->velocidade_maxima km/h <br>";
  }

}

$bmw = new Carro;
$bmw->marca = "BMW";
$bmw->cor = "Preta";
$bmw->setVelocidadeMaxima(250);
$bmw->getVelocidadeMaxima();

$uno = new Carro;
$uno->marca = "Fiat";
$uno->cor = "Branco";
$uno->setVelocidadeMaxima(160);
$uno->getVelocidadeMaxima();
