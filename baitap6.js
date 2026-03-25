const book =[
    {ID:"B01",nameBook:"Ngoi khoc tren cay",Tacgia:"Nguyen Nhat Anh",Year:"1985" },
    {ID:"B02",nameBook:"Mat biec",Tacgia:"Nguyen Nhat Anh",Year:"1995" },
    {ID:"B03",nameBook:"Cho toi xin ve di tuoi tho",Tacgia:"Nguyen Nhat Anh",Year:"1999" },
]
book.push=({ ID:"B04",nameBook:"kinh van hoa", Tacgia:"Nguyen Nhat Anh",Year:"1978"});
console.log(book);
let arr = (prompt("Nhập từ khóa tìm kiếm"));
function searchBookByName(keyword) {
    let result = books.filter(book =>
        book.nameBook.toLowerCase().includes(keyword.toLowerCase())
    );

    if (result.length > 0) {
        console.log("Kết quả tìm kiếm:");
        result.forEach((book, index) => {
            console.log(`${index + 1}. ID: ${book.ID}, Tên: ${book.nameBook}, Tác giả: ${book.Tacgia}, Năm: ${book.Year}`);
        });
    } else {
        console.log("Không tìm thấy sách!");
    }
}
console.log(book);
let id = (prompt ("Nhập ID book cần xóa"));
 let index = book.findIndex(book => book.ID === id);

    if (index !== -1) {
        book.splice(index, 1);
        console.log("Xóa book thành công!");
    } else {
        console.log("Không tìm thấy book với ID này!");
    }
console.log(book);    