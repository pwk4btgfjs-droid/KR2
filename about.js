const program = educationData.program;
const student = educationData.student;
const academicHead = educationData.academicHead;
const manager = educationData.manager;


// Образовательная программа

document.querySelector("#program").innerHTML = `
    <p class="about-label">EDUCATION</p>

    <h2>${program.name}</h2>

    <p class="about-university">
        ${program.university} / ${program.faculty}
    </p>

    <p>${program.description}</p>

    <a class="about-link"
       href="${program.website}"
       target="_blank"
       rel="noopener noreferrer">
        Сайт образовательной программы ↗
    </a>
`;


// Автор проекта

document.querySelector("#student").innerHTML = `
    <p class="about-label">THE AUTHOR</p>

    <div class="about-student-grid">

        <img class="about-photo"
             src="${student.photo}"
             alt="${student.name}">

        <div class="about-person-info">

            <h2>${student.name}</h2>

            <p>${student.role}</p>

            <a class="about-link"
               href="mailto:${student.email}">
                ${student.email}
            </a>

            <div class="about-work-links">

                <a class="button secondary"
                   href="${student.kr1}"
                   target="_blank"
                   rel="noopener noreferrer">
                    Контрольная работа 1 ↗
                </a>

                <a class="button secondary"
                   href="${student.kr2}">
                    Контрольная работа 2 ↗
                </a>

            </div>

        </div>

    </div>
`;


// Создание карточки сотрудника

function createPersonCard(person) {

    return `
        <img class="about-photo"
             src="${person.photo}"
             alt="${person.name}">

        <div class="about-person-info">

            <p class="about-label">${person.role}</p>

            <h3>${person.name}</h3>

            <a class="about-link"
               href="mailto:${person.email}">
                ${person.email}
            </a>

            <a class="about-link"
               href="${person.website}"
               target="_blank"
               rel="noopener noreferrer">
                Страница сотрудника ↗
            </a>

        </div>
    `;
}


// Академический руководитель

document.querySelector("#academic-head").innerHTML =
    createPersonCard(academicHead);


// Менеджер программы

document.querySelector("#program-manager").innerHTML =
    createPersonCard(manager);