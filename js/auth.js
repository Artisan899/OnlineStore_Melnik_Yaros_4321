/*для страницы "Регистрация"*/ 
const physicalRadio = document.getElementById('physical');
const legalRadio = document.getElementById('legal');
const physicalFields = document.getElementById('physicalFields');
const legalFields = document.getElementById('legalFields');
const surname = document.getElementById('surname');
const name = document.getElementById('name');
const patronymic = document.getElementById('patronymic');
const ogrn = document.getElementById('ogrn');
const loginPhysical = document.getElementById('loginPhysical');
const loginLegal = document.getElementById('loginLegal');

physicalRadio.addEventListener('change', function() {
    physicalFields.style.display = 'block';
    legalFields.style.display = 'none';
    surname.required = true;
    name.required = true;
    loginPhysical.required = true;
    ogrn.required = false;
    loginLegal.required = false;
    ogrn.value = '';
    loginLegal.value = '';
});

legalRadio.addEventListener('change', function() {
    physicalFields.style.display = 'none';
    legalFields.style.display = 'block';
    surname.required = false;
    name.required = false;
    loginPhysical.required = false;
    ogrn.required = true;
    loginLegal.required = true;
    patronymic.value = '';
    loginPhysical.value = '';
});

document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const pass1 = document.getElementById('pass1').value;
    const pass2 = document.getElementById('pass2').value;
    
    if (pass1 !== pass2) {
        alert("Пароли не совпадают!");
    } else {
        window.location.href = 'home.html';
    }
});