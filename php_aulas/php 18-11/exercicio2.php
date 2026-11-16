<?php

class Cachorro {

  function latir() {
    echo "Au au! <br>";
  }

  function andar() {
    echo "O cachorro está andando... <br>";
  }

}

$rex = new Cachorro;
$rex->latir();
$rex->andar();

$bob = new Cachorro;
$bob->latir();
$bob->andar();
