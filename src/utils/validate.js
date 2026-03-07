export const validateFormInputs = (name, email, password, isToggle) => {
    const isName = name ? /^[A-Za-z]+(?: [A-Za-z]+)*$/.test(name) : true;
    const isEmail = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email);
    const isPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);

    if (isToggle) {
        if (!isName) return "Enter a valid Name";
    }

    if (!isEmail) return "Enter a valid Email";
    if (!isPassword) return "Enter a valid Password";

    return null;
};