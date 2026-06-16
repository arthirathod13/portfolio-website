// CONTACT FORM VALIDATION

document.addEventListener("DOMContentLoaded", function(){

    const form = document.getElementById("contactForm");

    if(form){

        form.addEventListener("submit", function(event){

            event.preventDefault();

            const name =
                document.getElementById("name").value;

            const email =
                document.getElementById("email").value;

            const message =
                document.getElementById("message").value;

            const formMessage =
                document.getElementById("formMessage");

            // VALIDATION

            if(
                name === "" ||
                email === "" ||
                message === ""
            ){

                formMessage.innerText =
                    "Please fill all fields";

                formMessage.style.color = "red";

            }
            else{

                formMessage.innerText =
                    "Message Sent Successfully";

                formMessage.style.color = "green";

                form.reset();
            }

        });

    }

});