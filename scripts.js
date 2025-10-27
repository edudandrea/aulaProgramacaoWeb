// scripts.js
document.addEventListener('DOMContentLoaded', function(){
// Atualiza ano rodapé
const y = new Date().getFullYear();
const el = document.getElementById('year');
if(el) el.textContent = y;
const el2 = document.getElementById('year2');
if(el2) el2.textContent = y;


// Máscara simples para CPF, Telefone e CEP
function maskInput(el, maskFn){
el.addEventListener('input', function(e){
const pos = el.selectionStart;
el.value = maskFn(el.value);
el.setSelectionRange(pos,pos);
});
}


const cpfEl = document.getElementById('cpf');
if(cpfEl){
maskInput(cpfEl, function(v){
v = v.replace(/\D/g,'');
v = v.replace(/(\d{3})(\d)/, '$1.$2');
v = v.replace(/(\d{3})(\d)/, '$1.$2');
v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
return v.slice(0,14);
});
}


const telEl = document.getElementById('telefone');
if(telEl){
maskInput(telEl, function(v){
v = v.replace(/\D/g,'');
if(v.length > 10){
v = v.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
} else {
v = v.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
}
return v.slice(0,15);
});
}


const cepEl = document.getElementById('cep');
if(cepEl){
maskInput(cepEl, function(v){
v = v.replace(/\D/g,'');
v = v.replace(/(\d{5})(\d)/, '$1-$2');
return v.slice(0,9);
});
}


});