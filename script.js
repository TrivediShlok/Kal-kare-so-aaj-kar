// const allInputs = document.querySelectorAll(".input-field");
// const allCheckBtn = document.querySelectorAll(".check-btn");
// const errorMsg = document.querySelector(".error-msg");
// const progOuter = document.querySelector(".progress-front");
// const motiveQuote = document.querySelector(".motivQuotes");

// let isAllFiled;

// const allQuotes = [
//     "Raise the bar by completing your goals!",
//     "Well begun is half done!",
//     "Just a step away, keep going!",
//     "Whoa! You just completed all the goals, time for chill :D",
// ];

// let allgoals = JSON.parse(localStorage.getItem("allgoals")) || {};

// let completedTaskCount = Object.values(allgoals).filter((task) => {
//     return task.completed;
// }).length;

// let totalTaskCount = Object.values(allgoals).length;

// progOuter.style.width = `${(completedTaskCount / totalTaskCount) * 100}%`;
// progOuter.firstElementChild.innerHTML = `${completedTaskCount}/${totalTaskCount} completed`;

// motiveQuote.innerHTML = allQuotes[completedTaskCount];

// allCheckBtn.forEach((btn) => {
//     btn.addEventListener("click", (e) => {
//         isAllFiled = [...allInputs].every((input) => {
//             return input.value;
//         });
//         if (isAllFiled) {
//             btn.parentElement.classList.toggle("completed");
//             inputId = btn.nextElementSibling.id;
//             allgoals[inputId].completed = !allgoals[inputId].completed;
//         } else {
//             errorMsg.classList.add("error-msg-display");
//         }
//         let completedTaskCount = Object.values(allgoals).filter((task) => {
//             return task.completed;
//         }).length;

//         let totalTaskCount = Object.values(allgoals).length;

//         progOuter.style.width = `${
//             (completedTaskCount / totalTaskCount) * 100
//         }%`;
//         progOuter.firstElementChild.innerHTML = `${completedTaskCount}/${totalTaskCount} completed`;

//         motiveQuote.innerHTML = allQuotes[completedTaskCount];

//         localStorage.setItem("allgoals", JSON.stringify(allgoals));
//     });
// });

// [...allInputs].forEach((input) => {
//     if (allgoals[input.id]) {
//         input.value = allgoals[input.id].name;
//     }
//     if (allgoals[input.id].completed) {
//         input.parentElement.classList.add("completed");
//     }
//     input.addEventListener("input", (e) => {
//         if (allgoals[input.id] && allgoals[input.id].completed) {
//             input.value = allgoals[input.id].name;
//         }
//         if (allgoals[input.id]) {
//             allgoals[input.id].name = input.value;
//         } else {
//             allgoals[input.id] = {
//                 name: input.value,
//                 completed: false,
//             };
//         }
//         localStorage.setItem("allgoals", JSON.stringify(allgoals));
//     });

//     input.addEventListener("focus", (e) => {
//         errorMsg.classList.remove("error-msg-display");
//     });
// });

const allInputs = document.querySelectorAll(".input-field");
const allCheckBtn = document.querySelectorAll(".check-btn");
const errorMsg = document.querySelector(".error-msg");
const progOuter = document.querySelector(".progress-front");
const motiveQuote = document.querySelector(".motivQuotes");

let allgoals = JSON.parse(localStorage.getItem("allgoals")) || {};

const allQuotes = [
    "Raise the bar by completing your goals!",
    "Well begun is half done!",
    "Just a step away, keep going!",
    "Whoa! You just completed all the goals, time for chill :D",
];

// ---------- SAFE COUNT ----------
let completedTaskCount = Object.values(allgoals).filter(
    (t) => t.completed
).length;
let totalTaskCount = Object.values(allgoals).length;

// Avoid divide by zero
let progress =
    totalTaskCount === 0 ? 0 : (completedTaskCount / totalTaskCount) * 100;

progOuter.style.width = `${progress}%`;
progOuter.firstElementChild.innerHTML = `${completedTaskCount}/${totalTaskCount} completed`;
motiveQuote.innerHTML = allQuotes[completedTaskCount] || allQuotes[0];

// ---------------- CHECK BUTTON CLICK ----------------
allCheckBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
        const input = btn.nextElementSibling;
        const inputId = input.id;

        // If not existing -> create it
        if (!allgoals[inputId]) {
            allgoals[inputId] = { name: input.value, completed: false };
        }

        // Toggle completed
        btn.parentElement.classList.toggle("completed");
        allgoals[inputId].completed = !allgoals[inputId].completed;

        // Recalculate
        completedTaskCount = Object.values(allgoals).filter(
            (t) => t.completed
        ).length;
        totalTaskCount = Object.values(allgoals).length;

        progress =
            totalTaskCount === 0
                ? 0
                : (completedTaskCount / totalTaskCount) * 100;

        progOuter.style.width = `${progress}%`;
        progOuter.firstElementChild.innerHTML = `${completedTaskCount}/${totalTaskCount} completed`;
        motiveQuote.innerHTML = allQuotes[completedTaskCount] || allQuotes[0];

        localStorage.setItem("allgoals", JSON.stringify(allgoals));
    });
});

// ---------------- INPUT TYPING ----------------
allInputs.forEach((input) => {
    const id = input.id;

    // Create entry if not exists
    if (!allgoals[id]) {
        allgoals[id] = { name: "", completed: false };
    }

    input.value = allgoals[id].name;

    if (allgoals[id].completed) {
        input.parentElement.classList.add("completed");
    }

    input.addEventListener("input", () => {
        allgoals[id].name = input.value;
        localStorage.setItem("allgoals", JSON.stringify(allgoals)); // FIXED
    });

    input.addEventListener("focus", () => {
        errorMsg.classList.remove("error-msg-display");
    });
});
