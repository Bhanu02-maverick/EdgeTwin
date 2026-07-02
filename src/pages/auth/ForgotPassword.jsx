import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button.jsx';
import { authService } from '../../services/authService.js';
import { useToast } from '../../context/ToastContext.jsx';

export default function ForgotPassword() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();
  const { notify } = useToast();
  const onSubmit = async (values) => {
    await authService.forgotPassword(values);
    notify('Reset instructions sent');
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass-panel w-full max-w-md rounded-lg p-6 sm:p-8">
      <h2 className="text-2xl font-semibold text-white">Reset password</h2>
      <p className="mt-2 text-sm text-slate-400">Enter your registered email to receive recovery instructions.</p>
      <label className="mt-6 block text-sm text-slate-300">Email
        <input className="focus-ring mt-2 w-full rounded-lg border border-white/10 bg-white/[0.05] px-3 py-3 text-white" {...register('email', { required: true })} />
      </label>
      <Button className="mt-6 w-full" disabled={isSubmitting}>{isSubmitting ? 'Sending...' : 'Send Reset Link'}</Button>
      <Link className="mt-4 block text-center text-sm text-blue-200" to="/login">Back to login</Link>
    </form>
  );
}
