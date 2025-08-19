// When the page DOM is fully loaded, run the function we give here
document.addEventListener("DOMContentLoaded", function () { // start DOMContentLoaded listener
    getTaskFromLocalStorage(); // call the function that reads tasks from localStorage and shows them
    setFooterDate(); // call the function that sets today's date in the footer
}); // end DOMContentLoaded listener


// Get the input element where the user types a new task
const inputEl = document.getElementById("todoInput"); // reference to the text input

// Get the Add button element so we can react when the user clicks it
const addBtn = document.getElementById("addButton"); // reference to the add button

// Get the <ul> element that will hold all the task <li> items
const todoListEl = document.getElementById("todoList"); // reference to the task list container





// Add a click listener to the Add button so we can add a task when user clicks
addBtn.addEventListener("click", function () { // start add button click handler
    const value = inputEl.value.trim(); // read value from input and remove spaces at ends

    // If the input is empty (nothing typed), tell the user and stop
    if (!value) { // check for empty string
        alert("Please enter a task."); // show a small alert to the user
        return; // stop running this click handler
    } // end if empty

    addTaskToDOM(value, false); // create and show a new list item for this task (false = not completed)
    saveTaskToLocalStorage(value, false); // save the new task to localStorage (persist it)
    inputEl.value = ""; // clear the input box so user can type next task
}); // end add button click handler

// Function: create a task <li> element and add it to the page
function addTaskToDOM(taskText, completed = false) { // start addTaskToDOM function, completed defaults to false
    const li = document.createElement("li"); // create a new <li> element for this task

    // Create the check icon element (this will be either blank circle or filled circle)
    const checkIcon = document.createElement("i"); // create <i> for icon

    // If task is marked completed, show filled circle and add completed style
    if (completed) { // start if completed
        checkIcon.className = "bi bi-check-circle-fill check-icon"; // set icon class to filled circle
        li.classList.add("completed"); // add a CSS class to visually mark this item completed
    } else { // otherwise, show blank circle icon
        checkIcon.className = "bi bi-circle check-icon"; // set icon class to blank circle
    } // end if/else for completed

    // Create the span that will hold the task text
    const taskSpan = document.createElement("span"); // create <span> for text
    taskSpan.textContent = taskText; // put the actual task text inside the span

    // Create the delete (trash) icon element
    const deleteIcon = document.createElement("i"); // create <i> for delete icon
    deleteIcon.className = "bi bi-trash-fill delete-icon"; // set classes so it looks like a trash icon

    // When the check icon is clicked, toggle completed state and the icon style
    checkIcon.addEventListener("click", function () { // start click handler for check icon
        li.classList.toggle("completed"); // add or remove the 'completed' class on the <li>

        // If the <li> now has 'completed', switch icon to filled circle; else switch back to blank
        if (li.classList.contains("completed")) { // check completed state
            checkIcon.className = "bi bi-check-circle-fill check-icon"; // set filled icon
        } else { // if not completed
            checkIcon.className = "bi bi-circle check-icon"; // set blank icon
        } // end if/else for icon change

        updateLocalStorage(); // after toggling, save the current list state to localStorage
    }); // end click handler for check icon

    // When the delete icon is clicked, remove the task and update storage
    deleteIcon.addEventListener("click", function () { // start click handler for delete icon
        li.remove(); // remove this <li> from the DOM
        updateLocalStorage(); // save the new list (without this task) to localStorage
    }); // end click handler for delete icon

    // Put the check icon, text, and delete icon into the <li> in that order
    li.appendChild(checkIcon); // add check icon to the list item
    li.appendChild(taskSpan); // add the text span to the list item
    li.appendChild(deleteIcon); // add delete icon to the list item

    // Add the finished <li> into the visible <ul> so user can see it
    todoListEl.appendChild(li); // append the <li> to the task list
} // end addTaskToDOM function

// Function: save a single task to localStorage (keeps existing tasks and appends new one)
function saveTaskToLocalStorage(text, completed) { // start saveTaskToLocalStorage
    // Read current tasks from localStorage; if none, use an empty array
    const tasks = JSON.parse(localStorage.getItem("tasks")) || []; // parse JSON or fallback to []

    // Add the new task object at the end of the tasks array
    tasks.push({ text: text, completed: completed }); // push new object {text, completed}

    // Convert the tasks array back to JSON string and save to localStorage
    localStorage.setItem("tasks", JSON.stringify(tasks)); // overwrite 'tasks' key with updated JSON
} // end saveTaskToLocalStorage function

// Function: load tasks from localStorage and add them to the page
function getTaskFromLocalStorage() { // start getTaskFromLocalStorage
    // Read saved tasks from localStorage; if nothing saved, get an empty array
    const tasks = JSON.parse(localStorage.getItem("tasks")) || []; // parse or fallback

    // For each saved task object, call addTaskToDOM to show it on the page
    tasks.forEach(function (task) { // start forEach loop over saved tasks
        addTaskToDOM(task.text, task.completed); // add each task with its saved completed state
    }); // end forEach loop
} // end getTaskFromLocalStorage function

// Function: rebuild the tasks array from current DOM and save to localStorage
function updateLocalStorage() { // start updateLocalStorage
    // Select all current <li> items inside the #todoList
    const listItems = document.querySelectorAll("#todoList li"); // get NodeList of current tasks

    const tasks = []; // create an empty array to collect task objects

    // Loop over each <li> and extract text and completed state
    listItems.forEach(function (li) { // start loop over list items
        const text = li.querySelector("span").textContent; // find the text inside the <span>
        const completed = li.classList.contains("completed"); // true if it has the 'completed' class

        // Push an object for this task into the tasks array
        tasks.push({ text: text, completed: completed }); // add {text, completed}
    }); // end loop over list items

    // Save the rebuilt tasks array back to localStorage as JSON string
    localStorage.setItem("tasks", JSON.stringify(tasks)); // update localStorage with current list
} // end updateLocalStorage function

// Function: set today's date string inside footerText element (format: 10 Aug 2025)
function setFooterDate() { // start setFooterDate
    const footerText = document.getElementById("footerText"); // find footer element by id

    // If the footer element does not exist, stop to avoid errors
    if (!footerText) { // check element presence
        return; // stop if no footer element found
    } // end if no footer

    const today = new Date(); // create a Date object for the current date and time
    const day = today.getDate(); // get day of month (1-31)
    // short month names array so we can convert month index to "Jan, Feb, ..." style
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const month = monthNames[today.getMonth()]; // get month name from month index (0-11)
    const year = today.getFullYear(); // get full 4-digit year (e.g., 2025)

    const formattedDate = `${day} ${month} ${year}`; // assemble string like "10 Aug 2025"

    // Put the formatted date and app credit into the footer element's text
    footerText.textContent = `© ${formattedDate} My To-Do App | Developed by Sandeep Yadav`; // set footer text
} // end setFooterDate function
