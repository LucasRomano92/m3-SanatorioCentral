const validateLogin = (formData) => {
  const errors = {};

  if (!formData.username) {
    errors.username = 'El nombre de usuario es requerido';
  } else if (formData.username.length < 3) {
    errors.username = 'Debe tener al menos 3 caracteres';
  }

  if (!formData.password) {
    errors.password = 'La contraseña es requerida';
  } else if (formData.password.length < 3) {
    errors.password = 'Debe tener al menos 3 caracteres';
  }

  return errors;
};

export default validateLogin;
