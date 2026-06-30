//=============================
// Expense Tracker
//=============================

const title = document.getElementById("title");
const amount = document.getElementById("amount");
const category = document.getElementById("category");
const type = document.getElementById("type");
const addBtn = document.getElementById("addBtn");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const transactionList = document.getElementById("transactionList");

const search = document.getElementById("search");
const filterCategory = document.getElementById("filterCategory");

const themeBtn = document.getElementById("themeBtn");

let transactions =
    JSON.parse(localStorage.getItem("transactions")) || [];

let pieChart = null;
let barChart = null;

//=============================
// ذخیره اطلاعات
//=============================

function saveData() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}

//=============================
// محاسبه موجودی
//=============================

function updateSummary() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(item => {

        if (item.type === "income") {

            totalIncome += Number(item.amount);

        } else {

            totalExpense += Number(item.amount);

        }

    });

    income.innerText =
        totalIncome.toLocaleString() + " تومان";

    expense.innerText =
        totalExpense.toLocaleString() + " تومان";

    balance.innerText =
        (totalIncome - totalExpense).toLocaleString() + " تومان";

}

//=============================
// حذف
//=============================

function deleteItem(index) {

    transactions.splice(index, 1);

    saveData();

    renderList();

}

//=============================
// افزودن
//=============================

addBtn.addEventListener("click", () => {

    if (title.value === "" || amount.value === "") {

        alert("عنوان و مبلغ را وارد کنید.");

        return;

    }

    transactions.push({

        title: title.value,

        amount: Number(amount.value),

        category: category.value,

        type: type.value

    });

    title.value = "";
    amount.value = "";

    saveData();

    renderList();

});

//=============================
// جستجو و فیلتر
//=============================

search.addEventListener("keyup", renderList);

filterCategory.addEventListener("change", renderList);
//=============================
// نمایش تراکنش‌ها
//=============================

function renderList() {

    transactionList.innerHTML = "";

    let keyword = search.value.toLowerCase();

    let cat = filterCategory.value;

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((item, index) => {

        if (!item.title.toLowerCase().includes(keyword)) return;

        if (cat != "همه" && item.category != cat) return;

        if (item.type === "income") {

            totalIncome += Number(item.amount);

        } else {

            totalExpense += Number(item.amount);

        }

        const li = document.createElement("li");

        li.innerHTML = `

<div class="item-info">

<div class="item-title">

${item.title}

</div>

<div class="item-category">

${item.category}

</div>

</div>

<div>

<span class="amount ${item.type === "income" ? "income-text" : "expense-text"}">

${item.type === "income" ? "+" : "-"}

${Number(item.amount).toLocaleString()} تومان

</span>

<button
class="deleteBtn"
onclick="deleteItem(${index})">

حذف

</button>

</div>

`;

        transactionList.appendChild(li);

    });

    balance.innerText =
        (totalIncome - totalExpense).toLocaleString() + " تومان";

    income.innerText =
        totalIncome.toLocaleString() + " تومان";

    expense.innerText =
        totalExpense.toLocaleString() + " تومان";

    updateCharts();

}

//=============================
// نمودارها
//=============================

function updateCharts() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(item => {

        if (item.type === "income") {

            totalIncome += Number(item.amount);

        } else {

            totalExpense += Number(item.amount);

        }

    });

    if (pieChart) {

        pieChart.destroy();

    }

    if (barChart) {

        barChart.destroy();

    }

    pieChart = new Chart(

        document.getElementById("pieChart"),

        {

            type: "pie",

            data: {

                labels: ["درآمد", "هزینه"],

                datasets: [{

                    data: [totalIncome, totalExpense]

                }]

            },

            options: {

                responsive: true,

                maintainAspectRatio: true,

                aspectRatio: 1.4,

                plugins: {

                    legend: {

                        position: "bottom"

                    }

                }

            }

        }

    );

    barChart = new Chart(

        document.getElementById("barChart"),

        {

            type: "bar",

            data: {

                labels: ["درآمد", "هزینه"],

                datasets: [{

                    label: "مبلغ",

                    data: [totalIncome, totalExpense]

                }]

            },

            options: {

                responsive: true,

                maintainAspectRatio: true,

                aspectRatio: 1.8,

                plugins: {

                    legend: {

                        display: false

                    }

                }

            }

        }

    );

}
//=============================
// دارک مود
//=============================

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

themeBtn.innerHTML="☀️";

}else{

themeBtn.innerHTML="🌙";

}

});

//=============================
// اجرای اولیه
//=============================

updateSummary();

renderList();

//=============================
// اگر هیچ تراکنشی نبود
//=============================

if(transactions.length===0){

transactionList.innerHTML=`

<li class="empty">

هنوز هیچ تراکنشی ثبت نشده است.

</li>

`;

}

//=============================
// ذخیره خودکار
//=============================

window.addEventListener("beforeunload",()=>{

saveData();

});