class Student {
    #grade1;
    #grade2;
    #grade3;
    #attendance;
    constructor(name, grade1, grade2, grade3, attendance){
        this.name = name;
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }
    set grade1(value) {
         if(
            value ==="" || value < 0 || value > 100) {
                throw new Error ("الدرجة لازم تكون بين 0 و100");
            }
            this.#grade1 = Number (value);
        }
        
        set grade2(value) {
            if(
               value ==="" || value < 0 || value > 100) {
                   throw new Error ("الدرجة لازم تكون بين 0 و100");
               }
               this.#grade2 = Number (value);
           }

           set grade3(value) {
            if(
               value ==="" || value < 0 || value > 100) {
                   throw new Error ("الدرجة لازم تكون بين 0 و100");
               }
               this.#grade3 = Number (value);
           }

           set attendance(value) {
            if(
               value ==="" || value < 0 || value > 100) {
                   throw new Error ("نسبه الحضور لازم تكون بين 0و100");
               }
               this.#attendance = Number (value);
           }

           get grade1() {
            return this.#grade1;
           }

           get grade2() {
            return this.#grade2;
           }

           get grade3() {
            return this.#grade3;
           }

           get attendance() {
            return this.#attendance;
           }
        

           getAverage () {
            return (this.grade1 + this.grade2+ this.grade3)/3;
           }
}

let studentsList = [];
const nameInput= document.getElementById("studentName");
const grade1Input= document.getElementById("grade1");
const grade2Input= document.getElementById("grade2");
const grade3Input= document.getElementById("grade3");
const attendanceInput= document.getElementById("attendance");
const addBtn = document.getElementById("addBtn");
const committeeBtn = document.getElementById("committeeBtn");
const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");
const committeeBox =document.getElementById("committeeBox")

addBtn.onclick =function() {
    try {
        const student= new Student(nameInput.value, grade1Input.value, grade2Input.value , grade3Input.value, attendanceInput.value);
        studentsList.push(student);
        studentsBox.innerHTML += `<p> ${student.name} </p>`;
        nameInput.value ="";
        grade1Input.value ="";
        grade2Input.value ="";
        grade3Input.value ="";
        attendanceInput.value ="";
        errorBox.classList.add("d-none");
    } catch (error) {
        errorBox.textContent= error.message;
        errorBox.classList.remove("d-none");
    }
};

committeeBtn.onclick = function () {
    const struggling = studentsList.filter(s =>
        s.getAverage() >= 40 && s.getAverage() <= 49
    );

    const adjustedstudent = struggling.map(s => ({
        name: s.name,
        average: s.getAverage() + 5
    }));

    const total = adjustedstudent.reduce((sum, s) => {
        return sum + s.average;
    }, 0);

    let finalAverage = 0;

    let result = `
        <h3>تقرير لجنة الرأفة</h3>
        <p>عدد الطلاب المتعثرين: ${adjustedstudent.length}</p>
    `;

    if (adjustedstudent.length > 0) {
        finalAverage = total / adjustedstudent.length;

        adjustedstudent.forEach(s => {
            result += `<p>${s.name} - ${s.average}</p>`;
        });

        result += `<h4>المتوسط العام بعد الرأفة: ${finalAverage}</h4>`;
    } else {
        result += `<p>لا يوجد طلاب مستحقون للرأفة</p>`;
    }

    reportBox.innerHTML = result;
};





