let books = ["Toán", "Văn", "Anh"];
let extra = ["Truyện", "Kỹ năng"];

let count = 0;
while (count < 3) {
    let u = prompt("Nhập tài khoản:");
    let p = prompt("Nhập mật khẩu:");

    if (u === "admin" && p === "12345") {
        alert("Đăng nhập OK");
        break;
    } else {
        count++;
        alert("Sai, còn " + (3 - count) + " lần");
    }
}

if (count === 3) {
    alert("Bị khóa");
} else {
    let c;
    do {
        c = Number(prompt(
`1. Thêm sách
2. Xem sách
3. Tìm sách
4. Sửa tên sách
5. Đảo sách
6. Gộp kho
7. Thoát`
        ));

        if (c === 1) {
            let s = prompt("Nhập sách (cách nhau ,)");
            let arr = s.split(",");
            books = books.concat(arr);
            alert("Đã thêm");
        }

        if (c === 2) {
            for (let i = 0; i < books.length; i++) {
                console.log(books[i]);
            }
        }

        if (c === 3) {
            let f = prompt("Nhập tên sách");
            if (books.includes(f)) {
                alert("Có sách");
            } else {
                alert("Không có");
            }
        }

        if (c === 4) {
            let old = prompt("Tên cũ");
            let i = books.indexOf(old);
            if (i !== -1) {
                books[i] = prompt("Tên mới");
                alert("Đã sửa");
            } else {
                alert("Không tìm thấy");
            }
        }

        if (c === 5) {
            books.reverse();
            console.log(books);
        }

        if (c === 6) {
            books = books.concat(extra);
            alert("Đã gộp");
        }

    } while (c !== 7);
}
