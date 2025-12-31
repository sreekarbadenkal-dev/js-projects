const register=()=>{
    return`
    <div id="root">
    <div class="form_container">
        <form action="">
            <div class="title_container">
                <h1>Registration</h1>
            </div>
            <div class="input_container">
                <i class="fa-solid fa-file-signature"></i>
                <input type="text" name="name" placeholder="Enter name">
            </div>
            <div class="input_container">
                <i class="fa-solid fa-message"></i>
                <input type="email" name="email" placeholder="Enter Email">
            </div>
            <div class="input_container">
                <i class="fa-solid fa-lock"></i>
                <input type="password" name="password"
                placeholder="Enter Password">
            </div>
            <div class="input_container">
                <i class="fa-solid fa-lock"></i>
                <input type="password" name="confirm_password" placeholder="Confirm Password">
            </div>
            <div class="submit_container">
                <button>Submit</button>
            </div>
        </form>        
    </div>
    </div>
    <a href="/login">Login</a>
    <a href="/register">Register</a>
    `
}

export default register;