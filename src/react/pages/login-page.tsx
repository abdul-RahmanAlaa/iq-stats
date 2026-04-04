import { useAppDispatch } from "@/hooks";
import { login } from "@/store/slices/auth.slice";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const loginSchema = z.object({
  username: z
    .string()
    .min(1, "Username is required")
    .max(64, "Username is too long"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  const onSubmit = (values: LoginFormValues) => {
    dispatch(
      login({
        id: crypto.randomUUID(),
        name: values.username,
        password: values.password,
      }),
    );

    navigate("/tagging");
  };

  return (
    <div className="flex h-screen items-center justify-center p-4">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <h1 className="mb-6 text-center text-2xl font-bold">{t("signIn")}</h1>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <Field>
            <FieldLabel htmlFor="username">{t("username")}</FieldLabel>
            <FieldContent>
              <Input
                id="username"
                {...register("username")}
                placeholder={t("enterUsername")}
                autoComplete="username"
                aria-invalid={errors.username ? "true" : "false"}
              />
              <FieldError
                errors={
                  errors.username ? [{ message: errors.username.message }] : []
                }
              />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel htmlFor="password">{t("password")}</FieldLabel>
            <FieldContent>
              <Input
                id="password"
                type="password"
                {...register("password")}
                placeholder={t("enterPassword")}
                autoComplete="current-password"
                aria-invalid={errors.password ? "true" : "false"}
              />
              <FieldError
                errors={
                  errors.password ? [{ message: errors.password.message }] : []
                }
              />
            </FieldContent>
          </Field>

          <Button className="w-full" type="submit" disabled={isSubmitting}>
            {t("login")}
          </Button>
        </form>
      </div>
    </div>
  );
}
