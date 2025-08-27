




function harfSoni(str){
    let natija = {
        harflar: 0,
        raqamlar: 0
    }

    for(let i=0; i< str.length; i++){
        let belgi = str[i]

        if((belgi >= "a" && belgi <= "z") ||(belgi >= "A" && belgi <= "Z")){
            natija.harflar++
        }
        if(belgi >= "0" && belgi <= "9"){
            natija.raqamlar++
        }

    }
    console.log(natija);
    
}

let str = "Hello world12"
harfSoni(str)