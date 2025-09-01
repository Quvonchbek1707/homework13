class TodoList {
  constructor() {
    this.tasks = [];
  }

  addTask(task) {
    this.tasks.push(task);
    console.log(`Task qo'shildi: ${task}`);
  }

  removeTask(index) {
    if (index >= 0 && index < this.tasks.length) {
      console.log(`Task o'chirildi: ${this.tasks[index]}`);
      this.tasks.splice(index, 1);
    } else {
      console.log("Bunday index mavjud emas!");
    }
  }

  displayTasks() {
    console.log("=== Vazifalar ro'yxati ===");
    this.tasks.forEach((task, i) => {
      console.log(`${i}: ${task}`);
    });
  }
}

const myTodoList = new TodoList();
myTodoList.addTask("Breakfast at 8:00 AM");
myTodoList.addTask("Meeting at 12:00 PM");
myTodoList.displayTasks();
myTodoList.removeTask(0);
myTodoList.displayTasks();
myTodoList.removeTask(5); // Noto'g'ri index