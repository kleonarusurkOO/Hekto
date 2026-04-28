
const form = document.querySelector('.form');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const emailEl = document.querySelector('.email');
    const passwordEl = document.querySelector('.password');

    const email = emailEl.value.trim();
    const password = passwordEl.value.trim();

    const savedUser = JSON.parse(localStorage.getItem('user'));

  
    if (
        !savedUser ||
        savedUser.email !== email ||
        savedUser.password !== password
    ) {
        iziToast.error({
            title: 'Error',
            message: 'Invalid email or password',
            position: 'topRight'
        });
        return;
    }


    localStorage.setItem('currentUser', JSON.stringify(savedUser));

    iziToast.success({
        title: 'Success',
        message: 'Login successful!',
        position: 'topRight',
        timeout: 1500
    });

    setTimeout(() => {
        window.location.href = "./shopgrid.html"
    }, 1500);
});
