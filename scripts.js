const students = [
  {
    id: 1,
    name: "Tom",
    age: 18,
    city: "Bishkek",
    grades: [5, 4, 3, 5],
    hobbies: ["football", "gaming"],
    isGraduated: false,
  },
  {
    id: 2,
    name: "Anna",
    age: 20,
    city: "Osh",
    grades: [3, 2, 4, 3],
    hobbies: ["reading", "painting", "yoga"],
    isGraduated: true,
  },
  {
    id: 3,
    name: "Bob",
    age: 19,
    city: "Karakol",
    grades: [5, 5, 5, 4],
    hobbies: [],
    isGraduated: false,
  },
  {
    id: 4,
    name: "Lisa",
    age: 22,
    city: "Bishkek",
    grades: [4, 5, 5, 5],
    hobbies: ["volleyball", "travel"],
    isGraduated: true,
  },
  {
    id: 5,
    name: "John",
    age: 21,
    city: "Talas",
    grades: [2, 3, 2, 4],
    hobbies: ["movies", "football"],
    isGraduated: false,
  },
  {
    id: 6,
    name: "Mila",
    age: 23,
    city: "Osh",
    grades: [5, 4, 4, 5],
    hobbies: ["reading", "cooking"],
    isGraduated: true,
  },
  {
    id: 7,
    name: "Alex",
    age: 19,
    city: "Naryn",
    grades: [3, 3, 4, 3],
    hobbies: ["music", "football"],
    isGraduated: false,
  },
  {
    id: 8,
    name: "Kate",
    age: 20,
    city: "Bishkek",
    grades: [4, 4, 5, 5],
    hobbies: ["dance", "photography"],
    isGraduated: true,
  },
  {
    id: 9,
    name: "Nick",
    age: 18,
    city: "Talas",
    grades: [5, 5, 4, 5],
    hobbies: ["gaming", "reading"],
    isGraduated: false,
  },
  {
    id: 10,
    name: "Sara",
    age: 21,
    city: "Osh",
    grades: [4, 5, 3, 4],
    hobbies: ["travel", "yoga"],
    isGraduated: true,
  },
];

console.log(
  students.map((el) => {
    return el.name;
  })
);

console.log(
  students.filter((el) => {
    return el.age <= 19;
  })
);

const studentsIdNameGrades = students.map((student) => {
  const avg =
    student.grades.reduce((sum, grade) => sum + grade, 0) /
    student.grades.length;
  return {
    id: student.id,
    name: student.name,
    grade: avg,
  };
});

const studentMinMaxAge = students.reduce(
  (a, student) => {
    if (student.age < a.young.age) a.young = student;
    if (student.age > a.old.age) a.old = student;
    return a;
  },
  { young: students[0], old: students[0] }
);

const graduated = students.filter((student) => student.isGraduated);

const ageDiff = studentMinMaxAge.old.age - studentMinMaxAge.young.age;

console.log(
  `самый младший студент: ${studentMinMaxAge.young.name} и ему(ей) ${studentMinMaxAge.young.age} лет`
);
console.log(
  `самый старший студент: ${studentMinMaxAge.old.name} и ему(ей) ${studentMinMaxAge.old.age} лет`
);
console.log(`их разница в возрасте составляет: ${ageDiff} лет`);

const graduatedStudents = graduated.length;
console.log("успешно отучились: " + graduatedStudents + " учеников");

console.log(studentsIdNameGrades);

console.log(students.reverse());

function createStudentCard(student) {
  const card = document.createElement("div");
  card.className = "student-card";

  let statusClass;

  if (student.isGraduated === true) {
    statusClass = "status-graduated";
  } else {
    statusClass = "status-not-graduated";
  }

  const gradesHTML = student.grades
    .map((grade) => `<span class="grade-badge">${grade}</span>`)
    .join("");

  let hobbiesHTML;

  if (student.hobbies.length > 0) {
    hobbiesHTML = student.hobbies
      .map((hobby) => `<span class="hobby-tag">${hobby}</span>`)
      .join("");
  } else {
    hobbiesHTML = '<span class="no-hobbies">Нет хобби</span>';
  }

  card.innerHTML = `
    <div class="card-header">
      <div class="student-name">${student.name}</div>
      <div class="status-indicator ${statusClass}" title="${
    student.isGraduated ? "Выпускник" : "Не выпускник"
  }"></div>
    </div>
    <div class="card-info">
      <span class="info-label">Возраст:</span>
      <span class="info-value">${student.age} лет</span>
    </div>
    <div class="card-info">
      <span class="info-label">Город:</span>
      <span class="info-value">${student.city}</span>
    </div>
    <div class="card-info">
      <span class="info-label">Оценки:</span>
      <div class="grades">${gradesHTML}</div>
    </div>
    <div class="card-info">
      <span class="info-label">Хобби:</span>
      <div class="hobbies">${hobbiesHTML}</div>
    </div>
  `;

  return card;
}

function displayStudents() {
  const container = document.getElementById("studentsContainer");
  container.innerHTML = "";

  students.forEach((student) => {
    const card = createStudentCard(student);
    container.appendChild(card);
  });
}

displayStudents();

document.getElementById("searchBtn").addEventListener("click", function () {
  const input = document
    .getElementById("searchInput")
    .value.trim()
    .toLowerCase();

  let foundIndex = -1;

  for (let i = 0; i < students.length; i++) {
    if (students[i].name.toLowerCase() === input) {
      foundIndex = i;
      break;
    }
  }

  if (foundIndex !== -1) {
    alert(`Индекс найденного студента: ${foundIndex}`);
  } else {
    alert("Пользователь не найден");
  }
});
