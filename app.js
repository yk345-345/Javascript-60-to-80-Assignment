// 1. Profile Card
var student = {
    name: "Your Name",
    course: "Web Development",
    city: "Karachi"
};
console.log(student.name);
console.log(student["course"]);

// 2. greet method
student.greet = function () {
    return "Hi, I am " + this.name;
};
console.log(student.greet());

// 3. Book Constructor
function Book(title, author) {
    this.title = title;
    this.author = author;
}
var book1 = new Book("Smarter Way to Learn JavaScript", "Mark Myers");
var book2 = new Book("Clean Code", "Robert C. Martin");
console.log(book1);
console.log(book2);

// 4. Edit & Delete
book1.author = "Mark Myers Updated";
book1.pages = 300;
delete book1.pages;
console.log(book1);

// 5. Safe Check
var phone = {
    brand: "Infinix",
    ring: function () {
        return "Ring!";
    }
};
console.log("battery" in phone);
if (typeof phone.ring === "function") {
    console.log(phone.ring());
}

// 6. URL Reader
document.getElementById("urlBtn").onclick = function () {
    document.getElementById("output").innerHTML = location.href + "<br>" + location.pathname;
};

// 7. Reload / Redirect
document.getElementById("reloadBtn").onclick = function () {
    location.reload();
};
document.getElementById("exampleBtn").onclick = function () {
    location.assign("https://example.com");
};

// 8. Back Button
document.getElementById("backBtn").onclick = function () {
    history.back();
};

// 9. Popup Note
document.getElementById("noteBtn").onclick = function () {
    var popup = window.open("", "", "width=360,height=220");
    if (popup === null) {
        console.log("Popup blocked");
    } else {
        popup.document.write("<h3>Batch 24 Note</h3>");
    }
};