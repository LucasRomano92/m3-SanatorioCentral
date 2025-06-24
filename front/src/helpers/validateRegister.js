const validateRegister = (formData) => {
  const errors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!formData.name) {
    errors.name = "El nombre es requerido";
  } else if (formData.name.length < 3) {
    errors.name = "El nombre debe tener al menos 3 caracteres";
  }

  if (!formData.username) {
    errors.username = "El nombre de usuario es requerido";
  } else if (formData.username.length < 3) {
    errors.username = "El nombre de usuario debe tener al menos 3 caracteres";
  }

  if (!formData.nDni) {
    errors.nDni = "El DNI es requerido";
  } else if (formData.nDni.length < 7 || formData.nDni.length > 8) {
    errors.nDni = "El número de documento no es válido";
  }

  if (!formData.password) {
    errors.password = "La contraseña es requerida";
  } else if (formData.password.length < 3) {
    errors.password = "La contraseña debe tener al menos 3 caracteres";
  }

  if (!formData.email) {
    errors.email = "El email es requerido";
  } else if (!emailRegex.test(formData.email)) {
    errors.email = "El email no es válido";
  }

  if (!formData.birthdate) {
    errors.birthdate = "La fecha de nacimiento es requerida";
  }

  return errors;
};

export default validateRegister;
