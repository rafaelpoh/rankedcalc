# Calculadora de Partidas Rankeadas

Este projeto é uma calculadora de partidas rankeadas, desenvolvida como parte do bootcamp "Blip - Lógica de Programação" da DIO (Digital Innovation One).

## Descrição

A aplicação calcula o saldo de vitórias de um jogador e determina o seu nível de ranking com base na quantidade de vitórias.

### Funcionalidades

- Insira a quantidade de vitórias e derrotas em um formulário.
- O sistema calcula o saldo (vitórias - derrotas).
- Com base no número de vitórias, o nível do jogador é determinado segundo as seguintes regras:
    - Vitórias < 10: **Ferro**
    - 11 <= Vitórias <= 20: **Bronze**
    - 21 <= Vitórias <= 50: **Prata**
    - 51 <= Vitórias <= 80: **Ouro**
    - 81 <= Vitórias <= 90: **Diamante**
    - 91 <= Vitórias <= 100: **Lendário**
    - Vitórias >= 101: **Imortal**
- O resultado é exibido na página com a mensagem: "O Herói tem de saldo de **{saldoVitorias}** está no nível de **{nivel}**".
- A página possui um estilo gamer com um fundo de pixel art, onde uma nave espacial segue o cursor do mouse.

## Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript (vanilla)
