import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiLogIn } from 'react-icons/fi';
import Button from '../../components/common/Button.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

export default function Login() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ defaultValues: { email: 'demo@edgetwin.ai', password: 'demo1234' } });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const onSubmit = async (values) => {
    setError('');
    try {
      await login(values);
      navigate(location.state?.from?.pathname || '/', { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to sign in');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass-panel w-full max-w-md rounded-lg p-6 sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">Secure access</p>
      <h2 className="mt-3 text-2xl font-semibold text-white">Sign in to EdgeTwin</h2>
      <div className="mt-6 space-y-4">
        <label className="block text-sm text-slate-300">Email
          <input className="focus-ring mt-2 w-full rounded-lg border border-white/10 bg-white/[0.05] px-3 py-3 text-white" {...register('email', { required: 'Email is required' })} />
        </label>
        {errors.email && <p className="text-sm text-red-300">{errors.email.message}</p>}
        <label className="block text-sm text-slate-300">Password
          <input type="password" className="focus-ring mt-2 w-full rounded-lg border border-white/10 bg-white/[0.05] px-3 py-3 text-white" {...register('password', { required: 'Password is required' })} />
        </label>
        {errors.password && <p className="text-sm text-red-300">{errors.password.message}</p>}
      </div>
      {error && <p className="mt-4 rounded-lg bg-red-500/10 p-3 text-sm text-red-200">{error}</p>}
      <Button className="mt-6 w-full" icon={FiLogIn} disabled={isSubmitting}>{isSubmitting ? 'Signing in...' : 'Sign In'}</Button>
      <Link className="mt-4 block text-center text-sm text-blue-200 hover:text-blue-100" to="/forgot-password">Forgot password?</Link>
    </form>
  );
}
