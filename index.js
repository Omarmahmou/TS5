class UserManager {
    constructor(listElement) {
        this.listElement = listElement;
        this.users = [];
    }
    fetchUsers() {
        return fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => {
            this.users = data;
            return data;
        });
    }
    getAllUsers() {
        return this.users;
    }
    renderUser() {
        this.listElement.innerHTML = "";
        this.users.forEach((user) => {
            const liElement = document.createElement("li");
            liElement.innerHTML = `
      ${user.name} - ${user.email}
      <button delete-id="${user.id}">Delete</button>`;
            this.listElement.appendChild(liElement);
        });
        this.onDelete();
    }
    deleteUser(id) {
        this.users = this.users.filter((u) => u.id !== id);
        this.renderUser();
    }
    deleteAll() {
        this.users = [];
        this.renderUser();
    }
    onDelete() {
        const buttons = this.listElement.querySelectorAll("button[delete-id]");
        buttons.forEach((btn) => {
            btn.addEventListener("click", () => {
                const id = Number(btn.getAttribute("delete-id"));
                this.deleteUser(id);
            });
        });
    }
}
const list = document.getElementById("usersList");
const fetchBtn = document.getElementById("fetchBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const timerElement = document.getElementById("timer");
const manager = new UserManager(list);
let count = 5;
let interval = setInterval(() => {
    timerElement.innerHTML = count.toString();
    count--;
    if (count < 0) {
        clearInterval(interval);
        manager.fetchUsers().then(() => {
            manager.renderUser();
        });
    }
}, 1000);
fetchBtn.addEventListener("click", () => {
    manager.fetchUsers().then(() => {
        manager.renderUser();
    });
});
deleteAllBtn.addEventListener("click", () => {
    manager.deleteAll();
});
export {};
//# sourceMappingURL=index.js.map