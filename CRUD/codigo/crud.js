let datos = [{id:1,nom:"Juan",ape:"Perez"}, {id:2,nom:"Pablo",ape:"Zambrano"}]

function Leer() {
    let formulario = []
    datos.forEach (x => {
     formulario = formulario + `<li>
        ${x.id} ${x.nom} ${x.ape} <button onclick="Borrar(${x.id})">X</button> <button onclick="Update(${x.id})">Editar</button>
    </li>`
});
document.getElementById('formulario').innerHTML = formulario;
}

Leer();

function Crear() {
    let nuevoid = document.getElementById('input_id').value *1;
    let nuevonom = document.getElementById('input_nom').value;
    let nuevoape = document.getElementById('input_ape').value;

    datos.push({id:nuevoid, nom:nuevonom, ape:nuevoape})
    Leer()
    Limpiar()
}
function Limpiar() {
    document.getElementById('input_id').value = "";
    document.getElementById('input_nom').value = "";
    document.getElementById('input_ape').value = "";
}

function Borrar(idx) {
    datos = datos.filter(x=> x.id != idx);
    Leer()
}
let estadoeditar = false;

function Update(ide) {
    let editararray = []
    if (estadoeditar == false) {
    editararray = datos.filter (x => x.id == ide)[0]
    document.getElementById('input_id').value = editararray.id;
    document.getElementById('input_nom').value = editararray.nom;
    document.getElementById('input_ape').value = editararray.ape;
    document.getElementById('btnact').style.display = "block";
    document.getElementById('btncre').style.display = "none";
    estadoeditar = true;
    } else {
    editararray.id = document.getElementById('input_id').value *1;
    editararray.nom = document.getElementById('input_nom').value;
    editararray.ape = document.getElementById('input_ape').value;    
        datos.filter(y=> y.id == editararray.id).map(z=> {
           z.id = editararray.id
           z.nom = editararray.nom
           z.ape = editararray.ape
        })
        Limpiar()
        Leer()
    document.getElementById('btnact').style.display = "none";
    document.getElementById('btncre').style.display = "block";
        estadoeditar = false;
    }
}
