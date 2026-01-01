
let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

let mood = 'create';

let tmp;



// get total 
function getTotal() {
    if (price.value != '') {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = '#040';
    } else {
        total.innerHTML = '';
        total.style.background = '#a00d02';
    }

}





// create product

let datepro;
if (localStorage.product != null) {
    datepro = JSON.parse(localStorage.product);
} else {
    datepro = [];
}
/*
تم انشاء مصفوفة ليتم تخزين فيها الابوجكت للرجوع اليها وقت  الحاجة ولو ما أنشأت مصفوفة 
واكتفيت ب الاوبجكت راح يعمل منتج جديد بس ما راح يحتفظ فيه بمجرد ما أدخل واحد تاني راح يمسح القديم
*/
submit.onclick = function () {
    let newpro = { //هاد اوبجكت فيه خصائص كل عنصر جديد
        title: title.value.toLowerCase(),
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value.toLowerCase(),
    }
if(title.value != '' && price.value != '' &&category.value != '' && newpro.count <100){
    //count هنا بيتم انشاء منتج جديد من خلال العدد
    if (mood === 'create') {

        if (newpro.count > 1) {
            for (let i = 0; i < newpro.count; i++) {
                datepro.push(newpro);
            }
        } else {
            datepro.push(newpro);
        }


    } else {// هون لما المود يكون تحديث
        // هون لازم نمرر i  رقم الاندكس ولكن العنصر مش مرئي لهاد الفنيكشن لهيك بنعمل متغير وهمي لنخزن فيه الاندكسويكون global  مرئي لكل البرنامج
        datepro[tmp] = newpro;
        mood = 'create';
        submit.innerHTML = 'Create';
        count.style.display = 'block';
    }
     cleardata();
}



    // save localstorage
    localStorage.setItem('product', JSON.stringify(datepro));//عشان يحتفظ بالبيانات لما نعمل ريلود reload اعادة تحميل لصفحة 

    //cleardata();
    showdata(); Z   ''
}




//clear inputs

function cleardata() {
    title.value = ' ';
    price.value = ' ';
    taxes.value = ' ';
    ads.value = ' ';
    discount.value = ' ';
    total.innerHTML = ' ';
    count.value = ' ';
    category.value = ' ';
}




// read

function showdata() {

    getTotal();
    let table = ' ';
    for (let i = 0; i < datepro.length; i++) {

        table += `
     <tr>
    <td>${[i+1]}</td>
     <td>${datepro[i].title}</td>
     <td>${datepro[i].price}</td>
     <td>${datepro[i].taxes}</td>
     <td>${datepro[i].ads}</td>
      <td>${datepro[i].discount}</td>
       <td>${datepro[i].total}</td>
       <td>${datepro[i].category}</td>
        <td><button onclick=updatedata(${i}) id = "update">update</button></td>
        <td><button onclick=deletedata(${i}) id="delete">delete</button></td> </tr>ّ
        `;
 

    }
    document.getElementById('tbody').innerHTML = table;
    let btndelete = document.getElementById('deleteall');
    if (datepro.length > 0) {
        btndelete.innerHTML = `<button onclick="deleteall()"> Delete All (${datepro.length}) </button>`;

    } else {
        btndelete.innerHTML = '';

    }

}
showdata();

// delete

function deletedata(i) {
    datepro.splice(i, 1); //يمسح فقط من المصفوفة
    localStorage.product = JSON.stringify(datepro);
    showdata();
}

//delete all

function deleteall() {
    localStorage.clear;
    datepro.splice(0);
    showdata();
}


// update

function updatedata(i) {
    title.value = datepro[i].title;
    price.value = datepro[i].price;
    taxes.value = datepro[i].taxes;
    ads.value = datepro[i].ads;
    discount.value = datepro[i].discount;
    getTotal();
    count.style.display = 'none';
    category.value = datepro[i].category;
    submit.innerHTML = 'Update';
    mood = 'update';
    tmp = i;
    scroll = ({
        top: 0,
        behavior: 'smooth',
    })

}





// search
let searchmood = 'title';

function getsearch(id) {

    let search = document.getElementById('search');
    if (id == 'searchtitle') {
        searchmood = 'title';
    } else {
        searchmood = 'category';

    }
     search.Placeholder = 'Search By '+ searchmood;
    search.focus()
search.value = '';
}









function searchdata(value) {

    let table = '';

    
        for (let i = 0; i < datepro.length; i++) {
    if (searchmood == 'title') {

            if (datepro[i].title.includes(value.toLowerCase())) {

                table += `
     <tr>
    <td>${[i]}</td>
     <td>${datepro[i].title}</td>
     <td>${datepro[i].price}</td>
     <td>${datepro[i].taxes}</td>
     <td>${datepro[i].ads}</td>
      <td>${datepro[i].discount}</td>
       <td>${datepro[i].total}</td>
       <td>${datepro[i].category}</td>
        <td><button onclick=updatedata(${i}) id = "update">update</button></td>
        <td><button onclick=deletedata(${i}) id="delete">delete</button></td> </tr>ّ`;

            
        }
    }


    else {

       
            if (datepro[i].category.includes(value.toLowerCase())) {

                table += `
     <tr>
    <td>${[i]}</td>
     <td>${datepro[i].title}</td>
     <td>${datepro[i].price}</td>
     <td>${datepro[i].taxes}</td>
     <td>${datepro[i].ads}</td>
      <td>${datepro[i].discount}</td>
       <td>${datepro[i].total}</td>
       <td>${datepro[i].category}</td>
        <td><button onclick=updatedata(${i}) id = "update">update</button></td>
        <td><button onclick=deletedata(${i}) id="delete">delete</button></td> </tr>ّ;`


           
        }
}
        }
document.getElementById('tbody').innerHTML = table;

}