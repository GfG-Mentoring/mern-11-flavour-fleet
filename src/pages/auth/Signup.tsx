import AuthLayout from '@/layouts/auth';
import { useForm, Controller } from 'react-hook-form';

import { z } from 'zod';
import { Card, CardBody, CardHeader } from '@heroui/card';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@heroui/input';
import { Button } from '@heroui/button';

const signupSchema = z
  .object({
    name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
    email: z.string().email({ message: 'Invalid email address' }),
    password: z
      .string()
      .min(8, { message: 'Password must be at least 8 characters' }),
    confirmPassword: z
      .string()
      .min(1, { message: 'Please confirm your password' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

const Signup = () => {
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  function signup(data: z.infer<typeof signupSchema>) {
    console.log(data);
  }

  return (
    <AuthLayout>
      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold">Sign up</h1>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit(signup)} className="flex flex-col gap-4">
            <Controller
              control={control}
              name="name"
              render={({ field, fieldState }) => (
                <Input
                  ref={field.ref}
                  isRequired
                  errorMessage={fieldState.error?.message}
                  isInvalid={fieldState.invalid}
                  label="Name"
                  // Let React Hook Form handle validation instead of the browser.
                  validationBehavior="aria"
                  value={field.value}
                  onBlur={field.onBlur}
                  onChange={field.onChange}
                />
              )}
            />
            <Controller
              control={control}
              name="email"
              render={({ field, fieldState }) => (
                <Input
                  ref={field.ref}
                  isRequired
                  errorMessage={fieldState.error?.message}
                  isInvalid={fieldState.invalid}
                  label="Email"
                  type="email"
                  // Let React Hook Form handle validation instead of the browser.
                  validationBehavior="aria"
                  value={field.value}
                  onBlur={field.onBlur}
                  onChange={field.onChange}
                />
              )}
            />
            <Controller
              control={control}
              name="password"
              render={({ field, fieldState }) => (
                <Input
                  ref={field.ref}
                  isRequired
                  errorMessage={fieldState.error?.message}
                  isInvalid={fieldState.invalid}
                  label="Password"
                  type="password"
                  // Let React Hook Form handle validation instead of the browser.
                  validationBehavior="aria"
                  value={field.value}
                  onBlur={field.onBlur}
                  onChange={field.onChange}
                />
              )}
            />
            <Controller
              control={control}
              name="confirmPassword"
              render={({ field, fieldState }) => (
                <Input
                  ref={field.ref}
                  isRequired
                  errorMessage={fieldState.error?.message}
                  isInvalid={fieldState.invalid}
                  label="Confirm Password"
                  type="password"
                  // Let React Hook Form handle validation instead of the browser.
                  validationBehavior="aria"
                  value={field.value}
                  onBlur={field.onBlur}
                  onChange={field.onChange}
                />
              )}
            />
            <Button type="submit" variant="solid" color="primary">
              Sign up
            </Button>
          </form>
        </CardBody>
      </Card>
    </AuthLayout>
  );
};

export default Signup;
