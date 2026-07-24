console.log(`welcome to kuyeGadgetHub Official Website`);
console.log(`new here ? please sign up`);

var username = prompt(`please enter your username`);
username = username.toLowerCase();
var password = prompt(`please enter your password`);
password = password.toLowerCase();

console.log(`welcome your account has been successfully created`);

console.log(`please enter your login information`);

var tryuser = prompt(`Username:  `);
var trypass = prompt(`Password:  `);

while (username != tryuser && password != trypass) {
  console.log(`username or password is not found, please try again`);
  var tryuser = prompt(`re-enter your username`);
  var trypass = prompt(`re-enter your password`);
}

console.log(`Congrats you have successfully Login to your account`);

var balance = 0;

var q1 = prompt(`hi will you like to top up account balance now ?`);
q1 = q1.toLowerCase();

if (q1 == `yes`) {
  var q2 = prompt(`how much will you like to top up ?`);
  var balance = balance + Number(q2);

  console.log(`your new account balance is ` + balance + ` dollars`);
} else {
  console.log(`explore through the app`);
}

var q3 = prompt(`will you like to buy Phone Or Laptop ?`);
q3 = q3.toLowerCase();

if (q3 == `laptop`) {
  console.log(`please choose the laptop you want to buy`);

  var laptype = [`Dell`, `HP`, `microsoft`, `macbook`];

  var price = [80, 90, 100, 150];

  console.log(`choice 1: ` + laptype[0] + ` ` + price[0] + ` dollars`);
  console.log(`choice 2: ` + laptype[1] + ` ` + price[1] + ` dollars`);
  console.log(`choice 3: ` + laptype[2] + ` ` + price[2] + ` dollars`);
  console.log(`choice 4: ` + laptype[3] + ` ` + price[3] + ` dollars`);

  var q4 = prompt(`place your choice`);
  q4 = q4.toLowerCase();

  if (q4 == `choice 1`) {
    console.log(`Thanks you have order a ` + laptype[0]);
    console.log(`your total order cost ` + price[0]` dollars`);
    balance = balance - price[0];
    console.log(
      `you now have a total of ` + balance + `dollars left on your account`,
      );
      
  } else if (q4 == `choice 2`) {
    console.log(`Thanks you have order a ` + laptype[1]);
    console.log(`your total order cost ` + price[1]` dollars`);
    balance = balance - price[1];
    console.log(
      `you now have a total of ` + balance + `dollars left on your account`,
    );
  } else if (q4 == `choice 3`) {
    console.log(`Thanks you have order a ` + laptype[2]);
    console.log(`your total order cost ` + price[2]` dollars`);
    balance = balance - price[2];
    console.log(
      `you now have a total of ` + balance + `dollars left on your account`,
    );
  } else if (q4 == `choice 4`) {
    console.log(`Thanks you have order a ` + laptype[3]);
    console.log(`your total order cost ` + price[3]` dollars`);
    balance = balance - price[3];
    console.log(
      `you now have a total of ` + balance + `dollars left on your account`,
    );
  }
} else if (q3 == `phone`) {
  console.log(`please select the type of phone you want to buy`);

  var phonetype = [`iPhone`, `Samsung`, `infinix`, `Techno`];
  var phoprice = [200, 150, 100, 110];

  console.log(`1st choice: ` + phonetype[0] + ` ` + price[0] + ` dollars`);
  console.log(`2nd choice: ` + phonetype[1] + ` ` + price[1] + ` dollars`);
  console.log(`3rd choice: ` + phonetype[2] + ` ` + price[2] + ` dollars`);
  console.log(`4th choice: ` + phonetype[3] + ` ` + price[3] + ` dollars`);

  var q5 = prompt(`place your choice`);
  q5 = q5.toLowerCase();

  if (q5 == `1st choice`) {
    console.log(`Thanks you have order a ` + phonetype[0]);
    console.log(`your total order cost ` + phoprice[0]` dollars`);
    balance = balance - phoprice[0];
    console.log(
      `you now have a total of ` + balance + `dollars left on your account`,
    );
  } else if (q4 == `2nd choice`) {
    console.log(`Thanks you have order a ` + phonetype[1]);
    console.log(`your total order cost ` + phoprice[1]` dollars`);
    balance = balance - phoprice[1];
    console.log(
      `you now have a total of ` + balance + `dollars left on your account`,
    );
  } else if (q4 == `choice 3`) {
    console.log(`Thanks you have order a ` + phonetype[2]);
    console.log(`your total order cost ` + phoprice[2]` dollars`);
    balance = balance - phoprice[2];
    console.log(
      `you now have a total of ` + balance + `dollars left on your account`,
    );
  } else if (q4 == `choice 4`) {
    console.log(`Thanks you have order a ` + phonetype[3]);
    console.log(`your total order cost ` + phoprice[3]` dollars`);
    balance = balance - phoprice[3];
    console.log(
      `you now have a total of ` + balance + `dollars left on your account`,
    );
  }
} else {
  console.log(`we love to see you soon`);
}
