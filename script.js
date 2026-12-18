const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.textContent = isOpen ? "Close" : "Menu";
  menuToggle.setAttribute("aria-expanded", isOpen);
});

const copyButton = document.querySelector("#copy-email");

if (copyButton) {
  const email = "adamhidiriddi@gmail.com";

  copyButton.addEventListener("click", () => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(showCopied);
    } else {
      const field = document.createElement("textarea");
      field.value = email;
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      document.body.removeChild(field);
      showCopied();
    }
  });

  function showCopied() {
    copyButton.textContent = "Copied!";
    setTimeout(() => {
      copyButton.textContent = "Copy email";
    }, 2000);
  }
}

const form = document.querySelector("#contact-form");

if (form) {
  const status = document.querySelector("#form-status");
  const name = document.querySelector("#name");
  const email = document.querySelector("#email");
  const message = document.querySelector("#message");
  const fields = [name, email, message];

  fields.forEach((field) => {
    field.addEventListener("input", () => field.classList.remove("invalid"));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const checks = [
      [name, name.value.trim() !== ""],
      [email, email.value.trim().includes("@") && email.value.trim().includes(".")],
      [message, message.value.trim().length >= 10],
    ];

    let allOk = true;
    checks.forEach(([field, ok]) => {
      field.classList.toggle("invalid", !ok);
      if (!ok) allOk = false;
    });

    if (!allOk) {
      status.textContent = "Please check the highlighted fields and try again.";
      status.className = "form-status error";
      return;
    }

    status.textContent = "Thanks, " + name.value.trim() + "! Your message looks good. This is a demo form, so nothing was sent yet.";
    status.className = "form-status success";
    form.reset();
  });
}
