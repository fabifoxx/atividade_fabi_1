let valor_do_produto =  Number(prompt("Informe o valor do produto"))
let desconto = valor_do_produto * 10 / 100
let parcelado = valor_do_produto / 3
let a_vista = valor_do_produto - desconto
alert("valor do produto " + valor_do_produto + " Opções de pagamento " + a_vista + " Ou " + parcelado)
