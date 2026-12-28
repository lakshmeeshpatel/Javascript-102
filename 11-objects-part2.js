const regularUser = {
    email: "abc@gmail.com",
    
    fullName: {
        userName: {
            firstName: "Ravichandran",
            lastName : "Ashwin"
        }
    }
}


 


regularUser.wish = function () {
    console.log(`Happy birthday ${this.fullName.userName.firstName  + " " +   this.fullName.userName.lastName }`)
}



console.log(regularUser.wish());




