import { LocalStorage } from "node-localstorage";
var localStorage = new LocalStorage("./scratch");


export function isloginned(req,res,next){
    const usertocken=localStorage.getItem('User');
    console.log(usertocken,'middlewaree')
    if(usertocken){
        next()
    }
    else{
        res.redirect('/login')
    }
}