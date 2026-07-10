function food(food) {
    console.log(`i love to eat ` + food)
};

food(`pizza`)

function order(pizza, sauce) {

    console.log(`a pizza cost 8 Naira And sauce is 2 Naira`)

    var pizcal = pizza * 8
    var saucal = sauce * 2 

    console.log(`i will like to order ` + pizza + ` pizza`)
    console.log(`with ` + sauce + ` sauce`)
    console.log(`your total bill is ` + ( pizcal + saucal ) +` Naira` )

};

order(10,5)