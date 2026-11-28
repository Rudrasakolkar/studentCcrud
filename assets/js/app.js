const cl = console.log;

const stdForm = document.getElementById('stdForm');

const fnameControl = document.getElementById('fname');
const lnameControl = document.getElementById('lname');
const emailControl = document.getElementById('email');
const contactControl = document.getElementById('contact');
const ageControl = document.getElementById('age');
const genderControl = document.getElementById('Gender');
const BGroupControl = document.getElementById('BGroup');


const Student = document.getElementById('Student');

const submitbtn = document.getElementById('addstdBtn');
const button = document.getElementById('updatestdBtn');


let stdArr = [
    {
        fname: 'Rudrani ',
        lname: 'Sakolkar',
        email: 'rudra@gmail.com',
        contact: 345678909,
        age: 26,
        Gender: 'Female',
        BGroup: 'AB+',
        stdId: 123
    },
    {
        fname: 'Senahl',
        lname: 'Salunkhe',
        email: 'snehal@gmail.com',
        contact: 989767564 ,
        age: 25,
        Gender: 'Female',
        BGroup: 'B+',
        stdId: 124
    },
    {
        
    fname: 'Aastha',
    lname: 'Vilegave',
    email: 'aastha@gmail.com',
    contact: 9876543210,
    age: 25,
    Gender: 'Female',
    BGroup: 'AB+',
    stdId: 125
    
    },

    {
    fname: 'Aboli',
    lname: 'Gade',
    email: 'aastha@gmail.com',
    contact: 9086543210,
    age: 25,
    Gender: 'Female',
    BGroup: 'A+',
    stdId: 126


    }
];


function read(arr) {
    let result = "";
    arr.forEach((std, i) => {
        result += `
           <tr>
    
              <td>${i + 1}</td>
        
              <td>${std.fname}</td>
              <td>${std.lname}</td>
              <td>${std.email}</td>
              <td>${std.contact}</td>
              <td>${std.age}</td>
              <td>${std.Gender}</td>
              <td>${std.BGroup}</td>
              
              <td>
                 <button class="btn btn-sm btn-primary" data-id="${std.stdId}" onclick="onEdit(this)">
                 <i class="fa-solid fa-pen-to-square"></i>
                 </button>
              </td>
              <td>
                 <button class="btn btn-sm btn-danger" data-id="${std.stdId}" onclick="onDelete(this)">
                 <i class="fa-solid fa-trash"></i>
                 </button>
              </td>
              </tr>
              `;

               
    });

    Student.innerHTML = result;  
   
}

read(stdArr);


function onStdAdd(eve) {
    eve.preventDefault();
    let newstudent = {
        stdId: Date.now().toString(),
        fname: fnameControl.value,
        lname: lnameControl.value,
        email: emailControl.value,
        contact: contactControl.value,
        age: ageControl.value,
        Gender: genderControl.value,
        BGroup: BGroupControl.value
    }

    stdArr.push(newstudent);
    // console.log(newstudent);
    console.log(stdArr);
    // cl(stdArr[0]);
    read(stdArr);
    stdForm.reset();
}



function onEdit(ele) {
    console.log(ele)
    let Edit_ID = ele.getAttribute('data-id')
    console.log(Edit_ID)
    let Edit_OBJ = stdArr.find(t => {return t.stdId == Edit_ID;

    });
    if (!Edit_OBJ) return;

    console.log(Edit_OBJ)
       
    //patch
        fnameControl.value = Edit_OBJ.fname;
        lnameControl.value = Edit_OBJ.lname;
        emailControl.value = Edit_OBJ.email;
        contactControl.value = Edit_OBJ.contact;
        ageControl.value = Edit_OBJ.age;
        genderControl.value = Edit_OBJ.Gender;
        BGroupControl.value = Edit_OBJ.BGroup;


        stdForm.setAttribute('edit-id', Edit_ID);
        submitbtn.classList.add('d-none')
        button.classList.remove('d-none')

    // addTaskTitle.innerText = 'Update a task'
}

function onstdUpdate(){
    let update_ID = stdForm.getAttribute('edit-id');
    let updated_OBJ = {
        stdId: update_ID,
       fname: fnameControl.value,
       lname: lnameControl.value,
       email: emailControl.value,
       contact: contactControl.value,
       age: ageControl.value,
       Gender: genderControl.value,
       BGroup: BGroupControl.value,
    }
    let getIndex = stdArr.findIndex(t => {
        return t.stdId == update_ID
    })
    if (getIndex !== -1){
    stdArr[getIndex] = updated_OBJ
    read(stdArr)
    stdForm.reset()
    submitbtn.classList.remove('d-none'),
    button.classList.add('d-none')
    console.log(updated_OBJ)
    }
}



// function onDelete(ele){
//     let getConfirm = confirm('Are You Sure ?') //boolean
//     if (getConfirm) {
//         //get the id of todoObj , which we want to remove from DB
//         let DELETE_ID = ele.dataset.id
//         //find the index number of the object using findIndex hof 
//         let removeIndex = stdArr.findIndex(t => t.todoId == DELETE_ID)
//         //remove the obj from array by using splice method 
//         stdArr.splice(removeIndex, 1) //Delete API successfully
        
//         let li = document.getElementById(DELETE_ID)
//         li.remove()
//     } 
// }


function onDelete(ele) {
    let getConfirm = confirm('Are You Sure?');
    if (getConfirm) {
        let Delete_ID = ele.getAttribute('data-id');
        let getIndex = stdArr.findIndex(t => {
            return t.stdId == Delete_ID;
        });
        if (getIndex !== -1) {
            stdArr.splice(getIndex, 1);
            read(stdArr);
            console.log(stdArr);
        }
    }
}


stdForm.addEventListener('submit',onStdAdd);
button.addEventListener('click', onstdUpdate)