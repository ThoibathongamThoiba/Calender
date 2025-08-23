const monthYear = document.getElementById("monthYear");
const daysContainer = document.getElementById("days");
const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");

let today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();

const months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

function renderCalendar(month, year) {
  daysContainer.innerHTML = "";
  monthYear.textContent = `${months[month]} ${year}`;

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  // Add empty slots before first day
  for(let i = 0; i < firstDay; i++){
    const emptyDiv = document.createElement("div");
    daysContainer.appendChild(emptyDiv);
  }

  for(let day = 1; day <= totalDays; day++){
    const dayDiv = document.createElement("div");
    dayDiv.textContent = day;

    if(day === today.getDate() && month === today.getMonth() && year === today.getFullYear()){
      dayDiv.classList.add("today");
    }

    daysContainer.appendChild(dayDiv);
  }
}

prevMonthBtn.addEventListener("click", () => {
  currentMonth--;
  if(currentMonth < 0){
    currentMonth = 11;
    currentYear--;
  }
  renderCalendar(currentMonth, currentYear);
});

nextMonthBtn.addEventListener("click", () => {
  currentMonth++;
  if(currentMonth > 11){
    currentMonth = 0;
    currentYear++;
  }
  renderCalendar(currentMonth, currentYear);
});

// Initial render
renderCalendar(currentMonth, currentYear);
