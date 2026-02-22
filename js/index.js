document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.querySelector('form');
    const usernameInput = document.querySelector('input[type="text"]');
    const passwordInput = document.querySelector('input[type="password"]');

    loginForm.addEventListener('submit', (e) => {
        // Ngăn chặn trình duyệt tải lại trang mặc định
        e.preventDefault();

        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        // Kiểm tra cơ bản
        if (username === "" || password === "") {
            alert("Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu!");
            return;
        }

        // Một chút "trứng phục sinh" (Easter Egg) cho fan Kamen Rider W
        if (username.toLowerCase() === "shotaro" && password === "philip") {
            alert("Cyclone! Joker! Henshin! Đang chuyển hướng đến trang chủ...");
            window.location.href = "index.html";
        } else {
            // Giả lập đăng nhập thành công cho các tài khoản khác
            console.log("Đăng nhập với:", username);
            alert("Đăng nhập thành công! Chào mừng bạn đến với thế giới Kamen Rider.");
            window.location.href = "index.html";


            
        }
    });
});