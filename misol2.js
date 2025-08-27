









let Expenses = {
    water: 0,
    gaz: 0,
    elektr: 0,
    
    addExpense: function(type, amount) {
        if (amount > 0) {
            this[type] += amount;
            console.log(`${type} uchun ${amount} som qo'shildi. Jami: ${this[type]} som buldi`); 
        } else { 
            console.log(`Son musbat bolishi kerak`); 
        }
    },
    
    removeExpense: function(type, amount) {
        if (amount > 0) {
            if (this[type] >= amount) {
                this[type] -= amount;
                console.log(`${amount} som ayrildi. ${this[type]} som qoldi`);
            } else {
                console.log(`Mablag yetarli emas`); 
            }
        } else {
            console.log(`Ayrish miqdori musbat bo'lishi kerak`); 
        }
    },
    
    printMonthlyReport: function() {
        console.log(`Suv: ${this.water} som`);         
        console.log(`Gaz: ${this.gaz} som`);           
        console.log(`Elektr: ${this.elektr} som`);     

        const jami = this.water + this.gaz + this.elektr; 
        console.log(`Jami:${jami} som`);      
    }
};

Expenses.printMonthlyReport();

Expenses.addExpense('water', 150000);
Expenses.addExpense('gaz', 85000);
Expenses.addExpense('elektr', 120000);

Expenses.printMonthlyReport();

Expenses.removeExpense('water', 30000);
Expenses.removeExpense('gaz', 10000);

Expenses.printMonthlyReport();