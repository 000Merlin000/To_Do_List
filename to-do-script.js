const ajoute = document.querySelector("#ajoute")
const retire = document.querySelector("#retirer")
let tabl = localStorage.getItem("tableau") ? JSON.parse(localStorage.getItem("tableau")) : [];
let checkbox_t = localStorage.getItem("check") ? JSON.parse(localStorage.getItem("check")) : {};
let fait =  document.querySelector("#cocher")
let normal =  document.querySelector("#normal")
let à_faire = document.querySelector("#décocher")

let n = 0
for(let i = 0 ;i < tabl.length ; i+= 1){
    let newLi = document.createElement("li")
    let checkbox = document.createElement("input")
    let icon = document.createElement("img")
    let a = document.createElement("a")

    icon.src = "/to-do-list++/image/poubelle.png"
    checkbox.type = "checkbox"
    checkbox.id = i
    newLi.className = "NewLi"
    icon.className = "icon"
    newLi.innerHTML= tabl[i]
    newLi.prepend(checkbox)
    a.append(icon)
    newLi.append(a)
    document.querySelector(".here").append(newLi)
    if (checkbox_t[checkbox.id]){
        checkbox.checked = true
        }
    
    checkbox.addEventListener("change", function () {
    checkbox_t[checkbox.id] = checkbox.checked;
    checkbox.style.textDecoration = "line-through"
    localStorage.setItem("check", JSON.stringify(checkbox_t));});
    a.addEventListener("click", () => {
        newLi.remove();
        checkbox_t[nombre] = false
        tabl.splice(nombre, 1);
        localStorage.setItem("tableau", JSON.stringify(tabl))
        localStorage.setItem("check", JSON.stringify(checkbox_t));
        nombre -= 1
        })
}

let nombre = tabl.length
function m_normal() {
    normal.style.border = "2px white solid";
    à_faire.style.border = "0px";
    fait.style.border = "0px";

    for (let u = 0; u < tabl.length; u++) {
        const checkbox = document.getElementById(u);
        if (!checkbox) continue;
        const li = checkbox.parentElement;

        // Réaffiche proprement tous les <li>
        li.style.display = "flex";
    }
}
ajoute.addEventListener("click",function(){
    let newLi = document.createElement("li")
    let te = document.querySelector("#td-text")
    let checkbox = document.createElement("input")
    let a = document.createElement("a")
    let icon = document.createElement("img")

    icon.src = "image/poubelle.png"
    a.className = `icon-${nombre}`;
    icon.className = "icon"
    checkbox.type = "checkbox"
    checkbox.id = nombre
    newLi.innerHTML= te.value
    newLi.className = "NewLi"
    newLi.prepend(checkbox)
    a.append(icon)
    newLi.append(a)
    document.querySelector(".here").append(newLi)
    checkbox.addEventListener("change", function() {
        checkbox_t[checkbox.id] = checkbox.checked;
        localStorage.setItem("check",JSON.stringify(checkbox_t))
    })
    a.addEventListener("click", () => {
        newLi.remove();
        checkbox_t[nombre] = false
        tabl.splice(nombre, 1);
        localStorage.setItem("tableau", JSON.stringify(tabl))
        localStorage.setItem("check", JSON.stringify(checkbox_t));
        nombre -= 1
        })
    tabl.push(te.value);
    localStorage.setItem("tableau", JSON.stringify(tabl))
    nombre += 1 
    te.value = "";
    m_normal()
})


retire.addEventListener("click",function(){
    let supr=document.querySelector(".here li:last-child")
    if (supr){
        supr.remove()
        tabl.shift()
        localStorage.setItem("tableau", JSON.stringify(tabl))
        checkbox_t[nombre] = false
        localStorage.setItem("check", JSON.stringify(checkbox_t));
        nombre -= 1
        m_normal()
    }
})

function p(valeurCochée, cacher) {
    for (let u = 0; u < tabl.length; u++) {
        const checkbox = document.getElementById(u);
        if (!checkbox) continue;

        const li = checkbox.parentElement;
        const estCoche = checkbox.checked;

        // On affiche ou cache en jouant avec style.display
        if (estCoche === valeurCochée) {
            li.style.display = cacher ? "none" : "flex";
        } else {
            li.style.display = !cacher ? "none" : "flex";
        }
    }
}

à_faire.addEventListener("click", () => {
    à_faire.style.border =  "2px white solid"
    normal.style.border = "0px"
    fait.style.border = "0px"
    p(true, true)

})
fait.addEventListener("click", () => {
    fait.style.border =  "2px white solid"
    à_faire.style.border = "0px"
    normal.style.border = "0px"
    p(false,true)
    

})
normal.addEventListener("click", () => {
    m_normal()
})