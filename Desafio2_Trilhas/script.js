(() => {
    "use strict";

    const form = document.getElementById("registration-form");

    if (!form) {
        return;
    }

    const status = document.getElementById("form-status");
    const validatedFields = ["nascimento", "cpf", "email", "telefone"];

    const errorMessages = {
        nascimento: {
            required: "Informe sua data de nascimento.",
            invalid: "Digite uma data de nascimento válida.",
            future: "A data de nascimento não pode estar no futuro."
        },
        cpf: {
            required: "Informe seu CPF.",
            invalid: "Confira os números: o CPF informado não é válido."
        },
        email: {
            required: "Informe seu endereço de e-mail.",
            invalid: "Digite um e-mail válido. Ex.: nome@dominio.com."
        },
        telefone: {
            required: "Informe seu telefone com DDD.",
            invalid: "Digite um telefone válido com DDD (10 ou 11 números)."
        }
    };

    const getField = (id) => document.getElementById(id);
    const getDigits = (value) => value.replace(/\D/g, "");

    function setError(fieldId, message) {
        const field = getField(fieldId);
        const error = getField(`erro-${fieldId}`);

        field.classList.add("is-invalid");
        field.setAttribute("aria-invalid", "true");
        error.textContent = message;
    }

    function clearError(fieldId) {
        const field = getField(fieldId);
        const error = getField(`erro-${fieldId}`);

        field.classList.remove("is-invalid");
        field.setAttribute("aria-invalid", "false");
        error.textContent = "";
    }

    function clearStatus() {
        status.textContent = "";
        status.classList.remove("is-success");
    }

    function formatCPF(value) {
        const digits = getDigits(value).slice(0, 11);

        return digits
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    }

    function formatPhone(value) {
        const digits = getDigits(value).slice(0, 11);

        if (digits.length <= 2) {
            return digits;
        }

        const areaCode = digits.slice(0, 2);
        const number = digits.slice(2);

        if (digits.length <= 10) {
            if (number.length <= 4) {
                return `(${areaCode}) ${number}`;
            }

            return `(${areaCode}) ${number.slice(0, 4)}-${number.slice(4)}`;
        }

        if (number.length <= 5) {
            return `(${areaCode}) ${number}`;
        }

        return `(${areaCode}) ${number.slice(0, 5)}-${number.slice(5)}`;
    }

    function isValidCPF(value) {
        const cpf = getDigits(value);

        if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
            return false;
        }

        const calculateDigit = (base, initialWeight) => {
            let sum = 0;

            for (let index = 0; index < base.length; index += 1) {
                sum += Number(base[index]) * (initialWeight - index);
            }

            const remainder = (sum * 10) % 11;
            return remainder === 10 ? 0 : remainder;
        };

        const firstDigit = calculateDigit(cpf.slice(0, 9), 10);

        if (firstDigit !== Number(cpf[9])) {
            return false;
        }

        const secondDigit = calculateDigit(cpf.slice(0, 10), 11);
        return secondDigit === Number(cpf[10]);
    }

    function isValidEmail(value) {
        const email = value.trim();

        if (email.length > 254 || email.includes("..")) {
            return false;
        }

        const parts = email.split("@");

        if (parts.length !== 2 || parts[0].length > 64) {
            return false;
        }

        const emailPattern = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i;

        return emailPattern.test(email);
    }

    function parseLocalDate(value) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
            return null;
        }

        const [year, month, day] = value.split("-").map(Number);
        const date = new Date(0);
        date.setHours(0, 0, 0, 0);
        date.setFullYear(year, month - 1, day);

        const isRealDate =
            date.getFullYear() === year &&
            date.getMonth() === month - 1 &&
            date.getDate() === day;

        return isRealDate ? date : null;
    }

    function isValidBirthDate(value) {
        const birthDate = parseLocalDate(value);

        if (!birthDate) {
            return { valid: false, reason: "invalid" };
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        birthDate.setHours(0, 0, 0, 0);

        if (birthDate > today) {
            return { valid: false, reason: "future" };
        }

        return { valid: true, reason: "" };
    }

    const validators = {
        nascimento(value) {
            if (!value) {
                return errorMessages.nascimento.required;
            }

            const result = isValidBirthDate(value);

            if (!result.valid) {
                return errorMessages.nascimento[result.reason];
            }

            return "";
        },

        cpf(value) {
            if (!value.trim()) {
                return errorMessages.cpf.required;
            }

            return isValidCPF(value) ? "" : errorMessages.cpf.invalid;
        },

        email(value) {
            if (!value.trim()) {
                return errorMessages.email.required;
            }

            return isValidEmail(value) ? "" : errorMessages.email.invalid;
        },

        telefone(value) {
            if (!value.trim()) {
                return errorMessages.telefone.required;
            }

            const digits = getDigits(value);
            const validLength = digits.length === 10 || digits.length === 11;

            return validLength ? "" : errorMessages.telefone.invalid;
        }
    };

    function validateField(fieldId) {
        const field = getField(fieldId);
        const message = validators[fieldId](field.value);

        if (message) {
            setError(fieldId, message);
            return false;
        }

        clearError(fieldId);
        return true;
    }

    function setDateLimit() {
        const dateInput = getField("nascimento");
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");

        dateInput.max = `${year}-${month}-${day}`;
    }

    setDateLimit();

    // Qualquer edição no formulário remove uma mensagem de resultado anterior.
    form.addEventListener("input", clearStatus);
    form.addEventListener("change", clearStatus);

    // Máscaras de CPF e telefone: facilitam a digitação sem substituir a validação.
    getField("cpf").addEventListener("input", (event) => {
        const field = event.currentTarget;
        field.value = formatCPF(field.value);

        if (field.classList.contains("is-invalid")) {
            validateField("cpf");
        }

        clearStatus();
    });

    getField("telefone").addEventListener("input", (event) => {
        const field = event.currentTarget;
        field.value = formatPhone(field.value);

        if (field.classList.contains("is-invalid")) {
            validateField("telefone");
        }

        clearStatus();
    });

    // Valida o campo ao sair dele e atualiza o erro enquanto a pessoa corrige.
    validatedFields.forEach((fieldId) => {
        const field = getField(fieldId);

        field.addEventListener("blur", () => {
            validateField(fieldId);
        });

        if (fieldId !== "cpf" && fieldId !== "telefone") {
            field.addEventListener("input", () => {
                if (field.classList.contains("is-invalid")) {
                    validateField(fieldId);
                }

                clearStatus();
            });
        }

        field.addEventListener("change", () => {
            if (field.classList.contains("is-invalid")) {
                validateField(fieldId);
            }

            clearStatus();
        });
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        clearStatus();

        const results = validatedFields.map((fieldId) => ({
            fieldId,
            valid: validateField(fieldId)
        }));

        const firstInvalid = results.find((result) => !result.valid);

        if (firstInvalid) {
            const firstField = getField(firstInvalid.fieldId);
            firstField.focus();
            firstField.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                block: "center"
            });

            status.textContent = "Revise os campos destacados antes de continuar.";
            return;
        }

        status.classList.add("is-success");
        status.textContent = "Validação concluída! Os quatro campos foram conferidos. Esta demonstração não envia dados para um servidor.";
    });

    form.addEventListener("reset", () => {
        validatedFields.forEach(clearError);
        clearStatus();
    });
})();
