//js codee
const sform = document.getElementById('studrecord');
const slist = document.getElementById('studentlist');
const ediv = document.getElementById('error');
const Studentarray = [];

sform.addEventListener('submit', function(event) {
    event.preventDefault();
    const sid = document.getElementById('stdid').value;
    const sname = document.getElementById('stdname').value;
    const sage = document.getElementById('stdage').value;

    try {
        addStudent(sid, sname, sage);
        displayStudents();
        ediv.textContent = '';
    } catch (error) {
        ediv.textContent = error.message;
    }

    sform.reset(); 
});

function addStudent(sid, sname, sage) {
    if (!sid || !sname || !sage) {
        throw new Error('All fields are required');
    }
    if (isNaN(sage) || sage <= 0) {
        throw new Error('Age must be a positive number');
    }

    const studentexists = Studentarray.some(studentobject => studentobject.sid === sid);
    if (studentexists) {
        throw new Error('Student ID already exists');
    }

    const studentobject = {
        sid,
        sname,
        sage: parseInt(sage, 10)
    };

    Studentarray.push(studentobject);
}

function displayStudents() {
    slist.innerHTML = '';

    Studentarray.forEach(studentobject => {
        const li = document.createElement('li');
        li.textContent = `ID: ${studentobject.sid}, Name: ${studentobject.sname}, Age: ${studentobject.sage}`;
        slist.appendChild(li);
    });
}
