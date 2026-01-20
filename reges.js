let selectedStatus = "";

function selectStatus(el) {
    document.querySelectorAll(".status-box").forEach(box => {
        box.classList.remove("active");
    });
    el.classList.add("active");
    selectedStatus = el.innerText;
}

function submitForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;
    let mobile = document.getElementById("mobile").value;

    if (!name || !email || !pass || !mobile || !selectedStatus) {
        alert("Please fill all required fields");
        return;
    }

    alert("Profile created successfully ");
}