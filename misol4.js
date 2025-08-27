





function raqamliMatn(matnlar) {
    let natija = [];
    
    for (let i = 0; i < matnlar.length; i++) {
        let matn = matnlar[i]
        let raqammi = true
        
        if (matn == ""){
            continue
        };
        
        for (let j = 0; j < matn.length; j++) {
            if (matn[j] < '0' || matn[j] > '9') {
                raqammi = false
                break
            }
        }
        
        if (raqammi) {
            natija.push(matn)
        }
    }
    
    console.log(natija);
    
}

console.log(raqamliMatn(["123", "abc", "456"]))