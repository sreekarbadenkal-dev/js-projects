const login=()=>{
    return`
    <div class="login_container">
        <form action="">
            <div class="login_container">
                <h1>Login</h1>
            </div>
            <div class="input_container">
                <i class="fa-solid fa-message"></i>
                <input type="email">
            </div>
            <div class="input_container">
                <i class="fa-solid fa-lock"></i>
                <input type="password">
            </div>
        </form>
    </div>
    <a href="/login">Login</a>
    <a href="/register">Register</a>
    `
}

export default login;