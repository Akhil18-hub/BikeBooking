function toggleForm() {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const formTitle = document.getElementById('form-title');
    const toggleLink = document.getElementById('toggle-link');
    loginForm.classList.toggle('hidden');
    signupForm.classList.toggle('hidden');
    if (loginForm.classList.contains('hidden')) {
        formTitle.innerText = 'REGISTER FOR BIKEWALE';
        toggleLink.innerText = 'Already have an account? Log in';
    } else {
        formTitle.innerText = 'LOGIN TO BIKEWALE';
        toggleLink.innerText = 'SIGN UP FOR BIKEWALE';
    }
}
