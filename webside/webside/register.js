const form = document.querySelector(".form");
const emailEl = document.querySelector(".email");
const nicknameEl = document.querySelector(".name")
const passwordEl = document.querySelector(".password");

form.addEventListener('submit', (e) => {
  e.preventDefault();

 
  if(!emailEl.value || !nicknameEl.value || !passwordEl.value){
    iziToast.error({
    title: 'Error',
    message: 'Malumot kiriting',
     position: 'topRight',
});

return
  }
  if (nicknameEl.value.length < 3) {
        iziToast.error({
            title: 'Error',
            message: 'Nickname must be at least 3 characters',
             position: 'topRight',
         
        });
        return;
    }

 if (!(emailEl.value.includes("@") && emailEl.value.includes("."))) {
    iziToast.error({
      title: 'Error',
      message: 'Bunday gmail mavjud emas',
       position: 'topRight',
    });
    return;
  }
    iziToast.success({
        title: 'Success',
        message: 'Redirecting...',
        position: 'topRight',
        timeout: 1500
    });

    const user = {
    name: nicknameEl.value,
    email: emailEl.value,
    password: passwordEl.value
};


localStorage.setItem('user', JSON.stringify(user));
  
    setTimeout(() => {
        window.location.href = "/webside/webside/LogIn.html";
    }, 1500);

});


  