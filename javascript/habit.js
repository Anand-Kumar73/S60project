   document.addEventListener("DOMContentLoaded", () => {
    let habits = JSON.parse(localStorage.getItem('dlm_habits')) || [];    
    const habitInput = document.getElementById("habit-input");
    const addHabitBtn = document.getElementById("add-habit-btn");
    const habitsList = document.getElementById("habits-list");
    function saveData() {
        localStorage.setItem('dlm_habits', JSON.stringify(habits));
    }
    function renderHabits() {
        habitsList.innerHTML = "";
        habits.forEach((habit, index) => {
            const li = document.createElement("li");
            li.className = list-item ${habit.completed ? 'completed' : ''};
            
            li.innerHTML = 
                <div class="item-left">
                    <input type="checkbox" ${habit.completed ? "checked" : ""} data-index="${index}">
                    <span>${habit.title}</span>
                </div>
                <button class="danger" data-index="${index}">Delete</button>
            ;
            habitsList.appendChild(li);
        });
    }
    renderHabits();
    addHabitBtn.addEventListener("click", () => {
        const title = habitInput.value.trim();
        if (title) {
            habits.push({ title, completed: false });
            saveData();
            habitInput.value = "";
            renderHabits();
        }
    });
    habitsList.addEventListener("click", (e) => {
        const index = e.target.getAttribute("data-index");
        if (index === null) return;
        if (e.target.tagName === "INPUT") {
            habits[index].completed = e.target.checked;
        } else if (e.target.tagName === "BUTTON") {
            habits.splice(index, 1);
        }
        saveData();
        renderHabits();
    });
}); 
