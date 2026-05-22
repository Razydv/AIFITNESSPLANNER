// FORM
const registerForm =
  document.getElementById("registerForm");

const message =
  document.getElementById("message");

/* =========================================
   REGISTER USER
========================================= */
registerForm.addEventListener(
  "submit",
  async (e) => {

    e.preventDefault();

    // GET VALUES
    const name =
      document.getElementById("name").value;

    const username =
      document.getElementById("username").value;

    const email =
      document.getElementById("email").value;

    const password =
      document.getElementById("password").value;

    try {

      // API CALL
      const response = await fetch(
        "http://localhost:5000/register",
        {

          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({

            name,

            username,

            email,

            password,

          }),

        }
      );

      const data =
        await response.json();

      console.log(data);

      // SUCCESS
      if (data.success) {

        message.innerText =
          "Registration Successful";

        // SAVE EMAIL
        localStorage.setItem(
          "userEmail",
          email
        );

        // REDIRECT
        setTimeout(() => {

          window.location.href =
            "index.html";

        }, 1500);

      }

      // ERROR
      else {

        message.innerText =
          data.message;
      }

    } catch (error) {

      console.log(error);

      message.innerText =
        "Server Error";
    }
  }
);