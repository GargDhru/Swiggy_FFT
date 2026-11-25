import { zodResolver } from '@hookform/resolvers/zod';
import { GraduationCap, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { useApp } from '../../context/AppContext';
import { DEMO_CAMPUSES } from '../../data/mockData';
import { Modal } from '../ui/Modal';

const signInSchema = z.object({
  email: z.string().email('Enter a valid student email'),
  password: z.string().min(4, 'Password must be at least 4 characters'),
});

const signUpSchema = z.object({
  name: z.string().min(2, 'Enter your full name'),
  email: z.string().email('Enter a valid college email'),
  campusId: z.string().min(1, 'Select your campus'),
  hostelOrBlock: z.string().min(2, 'Enter your hostel or academic block'),
});

type SignInValues = z.infer<typeof signInSchema>;
type SignUpValues = z.infer<typeof signUpSchema>;

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'signin' | 'signup';
  onClose: () => void;
}

export function AuthModal({ isOpen, initialMode = 'signin', onClose }: AuthModalProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const { loginAsDemoStudent, signInWithEmail, signUpWithEmail } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const signInForm = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '' },
  });

  const signUpForm = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: '',
      email: '',
      campusId: DEMO_CAMPUSES[0].id,
      hostelOrBlock: '',
    },
  });

  const handleDemoLogin = () => {
    loginAsDemoStudent();
    onClose();
    navigate('/dashboard');
  };

  const onSignIn = (values: SignInValues) => {
    signInWithEmail(values.email);
    onClose();
    navigate('/dashboard');
  };

  const onSignUp = (values: SignUpValues) => {
    signUpWithEmail(values);
    onClose();
    navigate('/dashboard');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'signin' ? 'Sign in to Campus Circle' : 'Join your Campus Circle'}
      subtitle="Simulated campus verification for Food for Thought 2026–27 demo."
    >
      <div className="space-y-4">
        <button
          type="button"
          onClick={handleDemoLogin}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FC8019] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#E56D0A]"
        >
          <Sparkles className="h-4 w-4" />
          Continue as Demo Student (Aarav Sharma)
        </button>

        <div className="relative flex items-center py-1">
          <div className="flex-grow border-t border-neutral-200" />
          <span className="mx-3 text-xs font-medium text-[#737373]">
            or use student email (local demo)
          </span>
          <div className="flex-grow border-t border-neutral-200" />
        </div>

        <div className="grid grid-cols-2 rounded-xl bg-[#F7F7F5] p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setMode('signin')}
            className={`rounded-lg py-2 transition ${
              mode === 'signin' ? 'bg-white text-[#171717] shadow-2xs' : 'text-[#737373]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`rounded-lg py-2 transition ${
              mode === 'signup' ? 'bg-white text-[#171717] shadow-2xs' : 'text-[#737373]'
            }`}
          >
            Create Account
          </button>
        </div>

        {mode === 'signin' ? (
          <form onSubmit={signInForm.handleSubmit(onSignIn)} className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#171717]">
                College Email
              </label>
              <input
                type="email"
                placeholder="you@college.ac.in"
                {...signInForm.register('email')}
                className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#FC8019]"
              />
              {signInForm.formState.errors.email && (
                <p className="mt-1 text-xs text-red-600">
                  {signInForm.formState.errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#171717]">Password</label>
              <input
                type="password"
                placeholder="••••••"
                {...signInForm.register('password')}
                className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#FC8019]"
              />
              {signInForm.formState.errors.password && (
                <p className="mt-1 text-xs text-red-600">
                  {signInForm.formState.errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#171717] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              Sign In
            </button>
          </form>
        ) : (
          <form onSubmit={signUpForm.handleSubmit(onSignUp)} className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#171717]">Full Name</label>
              <input
                type="text"
                placeholder="Riya Malhotra"
                {...signUpForm.register('name')}
                className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#FC8019]"
              />
              {signUpForm.formState.errors.name && (
                <p className="mt-1 text-xs text-red-600">
                  {signUpForm.formState.errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#171717]">
                Student Email (.ac.in / .edu)
              </label>
              <input
                type="email"
                placeholder="riya@iitd.ac.in"
                {...signUpForm.register('email')}
                className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#FC8019]"
              />
              {signUpForm.formState.errors.email && (
                <p className="mt-1 text-xs text-red-600">
                  {signUpForm.formState.errors.email.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#171717]">Campus</label>
                <select
                  {...signUpForm.register('campusId')}
                  className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#FC8019]"
                >
                  {DEMO_CAMPUSES.map((campus) => (
                    <option key={campus.id} value={campus.id}>
                      {campus.shortName}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#171717]">
                  Hostel / Block
                </label>
                <input
                  type="text"
                  placeholder="Hostel Block B"
                  {...signUpForm.register('hostelOrBlock')}
                  className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#FC8019]"
                />
                {signUpForm.formState.errors.hostelOrBlock && (
                  <p className="mt-1 text-xs text-red-600">
                    {signUpForm.formState.errors.hostelOrBlock.message}
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#171717] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              <GraduationCap className="h-4 w-4" />
              Create Student Profile
            </button>
          </form>
        )}
      </div>
    </Modal>
  );
}
