import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { MESSAGES } from '../utils/validation';
import { Button } from '../components/Button';
import { FormField, fieldA11y } from '../components/FormField';
import './AuthPage.css';

interface LoginErrors {
  email?: string;
  password?: string;
  form?: string;
}

export function LoginPage() {
  const navigate = useNavigate();
  const { login, users } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<LoginErrors>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: LoginErrors = {};
    if (!email.trim()) nextErrors.email = MESSAGES.loginEmailRequired;
    if (!password) nextErrors.password = MESSAGES.loginPasswordRequired;

    if (!nextErrors.email && !nextErrors.password && !login(email, password)) {
      nextErrors.form = MESSAGES.loginFailed;
    }

    setErrors(nextErrors);
    if (nextErrors.email || nextErrors.password || nextErrors.form) return;

    const user = users.find((candidate) => candidate.email === email.trim().toLowerCase());
    showToast(user ? `Hola de nuevo, ${user.name}` : 'Sesión iniciada');
    navigate('/');
  };

  return (
    <div className="container page">
      <div className="auth">
        <h1 className="page-title">Iniciar sesión</h1>

        <form className="card form auth__form" onSubmit={handleSubmit} noValidate>
          {errors.form && (
            <p className="form-error" role="alert">
              {errors.form}
            </p>
          )}

          <FormField id="login-email" label="Correo electrónico" error={errors.email}>
            <input
              {...fieldA11y('login-email', errors.email)}
              className="field__control"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </FormField>

          <FormField id="login-password" label="Contraseña" error={errors.password}>
            <input
              {...fieldA11y('login-password', errors.password)}
              className="field__control"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </FormField>

          <Button type="submit" block>
            Entrar
          </Button>

          <p className="auth__switch">
            ¿No tienes cuenta?{' '}
            <Link to="/registro" className="link">
              Regístrate aquí
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
