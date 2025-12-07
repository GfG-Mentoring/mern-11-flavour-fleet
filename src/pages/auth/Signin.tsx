import AuthLayout from '@/layouts/auth';
import { useForm, Controller } from 'react-hook-form';

import { z } from 'zod';
import { Card, CardBody, CardHeader } from '@heroui/card';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@heroui/input';
import { Button } from '@heroui/button';

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1, { message: 'Password is required' }),
});

const Signin = () => {
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  function login(data: z.infer<typeof loginSchema>) {
    console.log(data);
  }

  return (
    <AuthLayout>
      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold">Sign in</h1>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit(login)} className="flex flex-col gap-4">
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
            <Button type="submit" variant="solid" color="primary">
              Sign in
            </Button>
          </form>
        </CardBody>
      </Card>
    </AuthLayout>
  );
};

export default Signin;
