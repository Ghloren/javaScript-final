document.addEventListener("DOMContentLoaded", function () {
  // Элементы DOM
  const form = document.getElementById("feedback-form");
  const modal = document.getElementById("result-modal");
  const closeBtn = modal?.querySelector(".close");
  const modalMessage = document.getElementById("modal-message");

  // Проверка элементов
  if (!form || !modal || !closeBtn || !modalMessage) {
    console.error("Не найдены необходимые элементы DOM");
    return;
  }

  // Инициализация валидации
  const validator = new JustValidate("#feedback-form", {
    errorFieldCssClass: "is-invalid",
    errorLabelCssClass: "error-label",
    errorLabelStyle: {
      color: "#f00",
      fontSize: "14px",
      marginTop: "5px",
    },
    focusInvalidField: true,
    validateBeforeSubmitting: true,
  });

  // Правила валидации
  validator
    .addField("#name", [
      { rule: "required", errorMessage: "Поле обязательно для заполнения" },
      {
        rule: "minLength",
        value: 3,
        errorMessage: "Минимальная длина 3 символа",
      },
      {
        rule: "maxLength",
        value: 20,
        errorMessage: "Максимальная длина 20 символов",
      },
    ])
    .addField("#email", [
      { rule: "required", errorMessage: "Поле обязательно для заполнения" },
      { rule: "email", errorMessage: "Введите корректный email" },
    ])
    .addField("#agree", [
      { rule: "required", errorMessage: "Необходимо ваше согласие" },
    ]);

  // Обработка отправки формы
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!validator.isValid) {
      showModal("❌ Пожалуйста, исправьте ошибки в форме", "error");
      return;
    }

    const formData = {
      name: form.elements.name.value,
      email: form.elements.email.value,
      agree: form.elements.agree.checked,
    };

    try {
      const response = await fetch("https://httpbin.org/post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Ошибка сервера: ${response.status}`);
      }

      showModal("✅ Заявка успешно отправлена!", "success");
      form.reset();
    } catch (error) {
      console.error("Ошибка:", error);
      showModal(`❌ Ошибка отправки: ${error.message}`, "error");
    }
  });

  // Управление модальным окном
  function showModal(message, type) {
    modalMessage.textContent = message;
    modalMessage.className = type;
    modal.style.display = "block";
    document.body.style.overflow = "hidden"; // Блокируем скролл
  }

  function hideModal() {
    modal.style.display = "none";
    document.body.style.overflow = ""; // Восстанавливаем скролл
  }

  // Обработчики событий
  closeBtn.addEventListener("click", hideModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) hideModal();
  });

  // Закрытие по ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.style.display === "block") {
      hideModal();
    }
  });
});
