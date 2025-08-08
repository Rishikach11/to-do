const CLIENT_ID = '688736920286-ricr9ec8p7d058gjdag4a455d52cvltf.apps.googleusercontent.com';
const API_KEY = 'YOUR_API_KEY';
const DISCOVERY_DOCS = ["https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest"];
const SCOPES = "https://www.googleapis.com/auth/calendar.events";

function gapiLoad() {
    gapi.load('client:auth2', initClient);
}

function initClient() {
    gapi.client.init({
        apiKey: API_KEY,
        clientId: CLIENT_ID,
        discoveryDocs: DISCOVERY_DOCS,
        scope: SCOPES
    }).then(() => {
        // Prompt user to sign in
        gapi.auth2.getAuthInstance().signIn();
    });
}

const tasks = []; // Array to store all task objects

function convertTo24Hour(timeStr) {
  // Converts "3 PM" or "10:30 am" → number (e.g. 930, 1530)
  let [time, modifier] = timeStr.split(/(am|pm)/); // Split time string into time part and am/pm
  let [hours, minutes] = time.split(':'); // Split time into hours and minutes

  hours = parseInt(hours.trim()); // Convert hours to integer, remove whitespace
  minutes = parseInt(minutes || '0'); // Convert minutes to integer, default to 0 if not provided

  if (modifier === 'pm' && hours !== 12) hours += 12; // Add 12 to PM hours (except 12 PM)
  if (modifier === 'am' && hours === 12) hours = 0; // Convert 12 AM to 0 hours

  return hours * 100 + minutes; // Return time as number for easy sorting (e.g., 15:30 → 1530)
}

function renderTasks() {
  const taskList = document.querySelector('.task-list'); // Get the task list container element
  taskList.innerHTML = ''; // Clear existing tasks from display

  tasks.forEach(task => { // Loop through each task in the array
    const taskCard = document.createElement('div'); // Create a new div element for task
    taskCard.className = 'task'; // Add CSS class 'task' to the div
    taskCard.innerHTML = ` // Set the HTML content of the task card
      <h3>${task.time} - ${task.title}</h3> 
      <p>${task.desc}</p>
    `;
    taskList.appendChild(taskCard); // Add the task card to the task list container
  });
}

// Open the modal when Add Task button is clicked
document.querySelector('.add-task-btn').addEventListener('click', () => { // Find add task button and add click listener
  document.getElementById('modal').style.display = 'flex'; // Show the modal by setting display to flex
});

// Close modal
function closeModal() {
  document.getElementById('modal').style.display = 'none'; // Hide the modal by setting display to none
}

// Add task card to the list
function addTask() {
  const title = document.getElementById('taskTitle').value.trim(); // Get task title from input, remove whitespace
  const time = document.getElementById('taskTime').value.trim(); // Get task time from input, remove whitespace
  const desc = document.getElementById('taskDesc').value.trim(); // Get task description from input, remove whitespace

  if (title === '' || time === '') return; // Exit if title or time is empty

  const taskList = document.querySelector('.task-list'); // Get the task list container element

  // Convert time like "3 PM" to 24-hour for sorting
  const sortTime = convertTo24Hour(time.toLowerCase()); // Convert time to sortable number format

  // Create task object
  const task = { // Create new task object with all properties
    title,
    time,
    desc,
    sortTime
  };

  tasks.push(task); // Add new task to the tasks array
  tasks.sort((a, b) => a.sortTime - b.sortTime); // Sort tasks by time in ascending order

  renderTasks(); // Re-render all tasks to display updated list
  closeModal(); // Close the modal after adding task

  // Clear modal fields
  document.getElementById('taskTitle').value = ''; // Clear title input field
  document.getElementById('taskTime').value = ''; // Clear time input field
  document.getElementById('taskDesc').value = ''; // Clear description input field
}

