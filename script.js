let addbtn = document.querySelector(".addnote");
let dialog = document.querySelector("#notedialog");
let cancel = document.querySelector("#cancel");
let Form = document.querySelector(".noteform");
addbtn.addEventListener("click", function(){
    dialog.showModal();
});
cancel.addEventListener("click", function(){
    dialog.close();
});
Form.addEventListener("submit", function (event) {
    event.preventDefault();

    let title = document.createElement("h3");
    title.textContent = document.querySelector("#title").value;

    let descri = document.createElement("p");
    descri.textContent = document.querySelector("#summary").value;

    let Detail = document.createElement("details");

    let summary = document.createElement("summary");
    summary.textContent = "Read more";

    let para = document.createElement("p");
    para.textContent = document.querySelector("#detail").value;
    Detail.append(summary, para);    // both go inside details

    let buttons = document.createElement("div");
    buttons.classList.add("buttons");

    let donebtn = document.createElement("button");
    donebtn.textContent = "✅ Done";
    donebtn.classList.add("done");

    let editbtn = document.createElement("button");
    editbtn.textContent = "✏️ Edit";
    editbtn.classList.add("edit");

    let Deletebtn = document.createElement("button");
    Deletebtn.textContent = "🗑️ Delete";
    Deletebtn.classList.add("delete");

    let note = document.createElement("div");
    buttons.append(donebtn, editbtn, Deletebtn);

    let DueDate = document.createElement("p")
    DueDate.classList.add("duedate");
    DueDate.textContent = document.querySelector("#date").value;
    note.classList.add("box");      // your existing .box CSS applies

    note.append(title,descri,Detail,DueDate,buttons);
    let board = document.querySelector(".board");
    board.append(note);

    event.target.reset();
    document.querySelector("dialog").close();
});