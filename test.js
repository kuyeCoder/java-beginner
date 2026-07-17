 console.log(`welcome to KuyeGadgetHub`);

var q1 = prompt(`would you like to order a phone Or a laptop`);
if (q1) q1 = q1.toLowerCase();

if (q1 == `phone`) {
  var q2 = prompt(
    `we have iphone and samsung available, which of these would you like to get`,
  );
  if (q2) q2 = q2.toLowerCase();

  if (q2 == "iphone") {
    var q3 = prompt(`would you like to buy it along with pouch and powerbank`);
    if (q3) q3 = q3.toLowerCase();

    if (q3 == `yes`) {
      console.log(`you have order an iphone and a pouch with powerbank`);
    } else {
      console.log(`you only make purchase an iphone`);
    }
  } else if (q2 == `samsung`) {
    var q4 = prompt(
      `would it like to buy it along with pouch and get a free powerbank`,
    );
    if (q4) q4 = q4.toLowerCase();

    if (q4 == `yes`) {
      console.log(
        `you have order a samsung phone and a pouch with a free powerbank`,
      );
    } else {
      console.log(`you only order a samsung phones ❤️`);
    }
  } else {
    console.log(`We don't have that phone option.`);
  }

} else if (q1 == `laptop`) {
  var q5 = prompt(`will you like to buy a NEW or UK used laptop ?`);
  if (q5) q5 = q5.toLowerCase();

  if (q5 == `new`) {
    var q6 = prompt(`will you like to buy it along with a bag ?`);
    if (q6) q6 = q6.toLowerCase();

    if (q6 == `yes`) {
      console.log(`you have order a brand new Laptop with a bag ❤️`);
    } else {
      console.log(
        `You have purchased a brand new laptop, from KuyeGadgetHub Thank You for Buying from us ❤️`,
      );
    }

  } else if (q5 == `uk`) {
    var q7 = prompt(
      `will you like to buy it along with a bag and get a free charger ?`,
    );
    if (q7) q7 = q7.toLowerCase();

    if (q7 == `yes`) {
      console.log(
        `congrats you just purchased a UK used laptop and a bag and get a free charger ❤️`,
      );
    } else {
      console.log(`Thank you for purchasing a uk used laptop from KuyeGadgetHub`);
    }

  } else {
    console.log(`We don't have that laptop option.`);
  }
} else {
  console.log(`Sorry we dont have the product available at the moment`);
}
// ...existing code..