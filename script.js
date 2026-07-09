const input = document.getElementById("task-input")
const addBtn = document.getElementById("add-btn")
const todoList = document.getElementById("todo-list")

// Muat task dari localstorage waktu halaman dibuka
let tasks = JSON.parse(localStorage.getItem("tasks")) || []

// Fungsi render - gambar ulang semua task ke layar
function renderTasks() {
    todoList.innerHTML = ""

    tasks.forEach(function(task, index) {
        const item = document.createElement("li")
        item.classList.add("todo-item")

        item.innerHTML = `
            <span class="task-text ${task.selesai ? "selesai" : ""}"
                data-index="${index}">
                ${task.teks}
            </span>
            <button class="delete-btn" data-index="${index}">Hapus</button>
        `
        todoList.appendChild(item)
    })
}

// Fungsi simpan ke localStorage
function simpan() {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

// Fungsi tambah task
function tambahTask() {
    const teks = input.value.trim()
    
    if (teks === "") {
        alert("Tulis task dulu")
        return
    }

    // Tambah task baru ke array
    tasks.push({ teks: teks, selesai: false })

    simpan()
    renderTasks()

    input.value = ""
    input.focus()
}

// Event listener
addBtn.addEventListener("click", tambahTask)

input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") tambahTask()
})

todoList.addEventListener("click", function(e) {
    const index = e.target.dataset.index 

    //Klik tombol hapus
    if (e.target.classList.contains("delete-btn")) {
        tasks.splice(index, 1)
        simpan()
        renderTasks()
    }

    // klik teks task - centang/uncentang
    if (e.target.classList.contains("task-text")) {
        tasks[index].selesai = !tasks[index].selesai
        simpan()
        renderTasks()
    }
})

// Render pertama kali waktu halaman dibuka
renderTasks()



