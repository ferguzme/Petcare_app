import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateRegister, type RegisterErrors, type RegisterValues } from '../utils/validation';
import { Button } from '../components/Button';
import { FormField, fieldA11y } from '../components/FormField';
import type { UserRole } from '../types';
import './AuthPage.css';

const INITIAL_VALUES: RegisterValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  role: 'propietario',
};

export function RegisterPage() {
  const navigate = useNavigate();
  const { register, isEmailTaken } = useAuth();
  const { showToast } = useToast();
  const [values, setValues] = useState<RegisterValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<RegisterErrors>({});

  const update = <K extends keyof RegisterValues>(key: K, value: RegisterValues[K]) => {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateRegister(values, isEmailTaken);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !values.role) return;

    register({ name: values.name, email: values.email, password: values.password, role: values.role });
    showToast('Registro exitoso. Bienvenido a PetCare');
    navigate('/');
  };

  return (
    <div className="container page">
      <div className="auth">
        <h1 className="page-title">Crear cuenta</h1>

        <form className="card form auth__form" onSubmit={handleSubmit} noValidate>
          <FormField id="register-name" label="Nombre completo" error={errors.name}>
            <input
              {...fieldA11y('register-name', errors.name)}
              className="field__control"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(event) => update('name', event.target.value)}
            />
          </FormField>

          <FormField id="register-email" label="Correo electrónico" error={errors.email}>
            <input
              {...fieldA11y('register-email', errors.email)}
              className="field__control"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => update('email', event.target.value)}
            />
          </FormField>

          <FormField id="register-password" label="Contraseña" error={errors.password}>
            <input
              {...fieldA11y('register-password', errors.password)}
              aria-describedby={errors.password ? 'register-password-error' : 'register-password-hint'}
              className="field__control"
              type="password"
              autoComplete="new-password"
              value={values.password}
              onChange={(event) => update('password', event.target.value)}
            />
            {!errors.password && (
              <p id="register-password-hint" className="auth__hint">
                Mínimo 8 caracteres, con al menos una letra y un número.
              </p>
            )}
          </FormField>

          <FormField id="register-confirm" label="Confirmar contraseña" error={errors.confirmPassword}>
            <input
              {...fieldA11y('register-confirm', errors.confirmPassword)}
              className="field__control"
              type="password"
              autoComplete="new-password"
              value={values.confirmPassword}
              onChange={(event) => update('confirmPassword', event.target.value)}
            />
          </FormField>

          <FormField id="register-role" label="Tipo de usuario" error={errors.role}>
            <select
              {...fieldA11y('register-role', errors.role)}
              className="field__control"
              value={values.role}
              onChange={(event) => update('role', event.target.value as UserRole)}
            >
              <option value="propietario">Dueño de mascota</option>
              <option value="proveedor">Proveedor de servicios</option>
            </select>
          </FormField>

          <Button type="submit" block>
            Registrarse
          </Button>

          <p className="auth__switch">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="link">
              Inicia sesión
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
