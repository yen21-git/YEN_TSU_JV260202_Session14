 const students= [
   { name: "Anh",
    age: "18",
    ID: "C126", },
   { name: "Yen",
    age: "18",
    ID: "C104", }
 ];

 students.push=({name:"Hien",age:"19",ID:"C123"});
 console.log(students);
 
 let id = (prompt ("Nhập ID sv cần xóa"));
 let index = students.findIndex(students => students.ID === id);

    if (index !== -1) {
        students.splice(index, 1);
        console.log("Xóa sinh viên thành công!");
    } else {
        console.log("Không tìm thấy sinh viên với ID này!");
    }
deleteStudent();
console.log(students);