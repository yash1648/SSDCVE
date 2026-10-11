import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth, getRoleDashboardPath } from '../hooks/useAuth';
import { toast } from 'sonner';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { LogIn, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Return-to preserved by guards as ?next=<pathname><search>; only relative paths.
  const next = searchParams.get('next');
  const safeNext = next && next.startsWith('/') && !next.startsWith('//') ? next : null;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginFailed, setLoginFailed] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onBlur',
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsSubmitting(true);
    setLoginFailed(false);

    try {
      const response = await login(data);
      toast.success(`Welcome back, ${response.fullName}!`);
      navigate(safeNext ?? getRoleDashboardPath(response.role), { replace: true });
    } catch {
      setLoginFailed(true);
      toast.error('The email or password you entered is incorrect.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md py-14 px-4 sm:px-6">
      <Card className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/95 shadow-[0_1px_3px_rgba(0,0,0,0.04),0_12px_32px_rgba(0,0,0,0.06)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.4),0_12px_32px_rgba(0,0,0,0.3)] backdrop-blur-xl">
        {/* Luminous top highlight line */}
        <div
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
          aria-hidden="true"
        />

        <CardHeader className="pt-8 pb-4 text-center sm:text-left">
          <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20 shadow-xs">
            <LogIn className="h-5 w-5" aria-hidden="true" />
          </div>
          <CardTitle className="font-display text-2xl tracking-tight text-foreground">Sign in</CardTitle>
          <CardDescription className="text-xs sm:text-sm text-muted-foreground mt-1">
            Access your dashboard to manage or verify certificates.
          </CardDescription>
        </CardHeader>
        <CardContent className="pb-8">
          {loginFailed && (
            <Alert variant="destructive" className="mb-5">
              <AlertTitle>Incorrect email or password</AlertTitle>
              <AlertDescription>Please check your details and try again.</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs font-semibold text-foreground">
                Email address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.edu"
                autoComplete="email"
                aria-describedby={errors.email ? 'email-error' : undefined}
                aria-invalid={!!errors.email}
                className="h-10 text-sm"
                {...register('email')}
              />
              {errors.email && (
                <p id="email-error" role="alert" className="text-xs text-destructive font-medium">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-xs font-semibold text-foreground">
                  Password
                </Label>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                autoComplete="current-password"
                aria-describedby={errors.password ? 'password-error' : undefined}
                aria-invalid={!!errors.password}
                className="h-10 text-sm"
                {...register('password')}
              />
              {errors.password && (
                <p id="password-error" role="alert" className="text-xs text-destructive font-medium">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full font-semibold h-10 min-h-[40px] text-sm gap-2 mt-2"
              disabled={isSubmitting}
            >
              {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              Sign in
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Need an account?{' '}
            <Link
              to="/register"
              className="font-semibold text-primary underline-offset-4 hover:underline transition-colors"
            >
              Create one
            </Link>
          </p>
        </CardContent>
      </Card>

      {/* Cryptographic Trust Footer */}
      <div className="mt-8 flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <span className="w-1.5 h-1.5 rounded-full bg-status-verified" aria-hidden="true" />
        <span>Ed25519 & ECDSA cryptographic authentication</span>
      </div>
    </div>
  );
};
