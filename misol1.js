





let todoList = {
    tasks: [],

    addTask(task){
        this.tasks.push(task)
        console.log(`${task} qushildi`);

        
    },
    removeTask(id){
        if(id > 0 && id<= tasks.length) {
            const remove = this.tasks.splice(id, 1)
            console.log(`${remove[0]} uchirildi`);
            
        }else{
            console.log("Xato id");
            
        }
    },
    printTasks(){
        if(this.tasks.length == 0){
            console.log("Vazifalar yuq");
            
        }else {
            this.tasks.forEach((tasks, i) => {
                console.log(`${i}: ${tasks}`);
                
            })
        }
    }


}
todoList.addTask("Uy ishi")
todoList.addTask("javascript")
todoList.printTasks()
todoList.removeTask(1)
todoList.removeTask(5)