console.log(`welcome to KuyeGadgetHub Official website`)
user = prompt(`please create a username`)


var pass = prompt(`please create a password`)
pass = pass.toLowerCase()


console.log(`you have sucessfully signup to KuyegadgetHub company`)


passtry = prompt(`please enter your password`)

while (passtry != pass) {
     passtry = prompt( `username or password is not found, please try again`)
}

console.log(`sucessfully sign in`)