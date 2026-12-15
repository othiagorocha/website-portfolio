"use client";

import { useMemo, useState, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { easeOut } from "@/lib/motion";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { sendContactMessage } from "@/app/[locale]/contact/actions";
import { createContactSchema, type ContactValues } from "@/lib/contact";

export function ContactForm() {
  const t = useTranslations("contact");
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<
    "idle" | "success" | "invalid" | "unavailable" | "failed"
  >("idle");

  const schema = useMemo(
    () =>
      createContactSchema({
        name: t("errors.name"),
        email: t("errors.email"),
        company: t("errors.company"),
        message: t("errors.message"),
        messageLong: t("errors.messageLong"),
      }),
    [t],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", company: "", message: "" },
  });

  function onSubmit(values: ContactValues) {
    setStatus("idle");
    startTransition(async () => {
      const result = await sendContactMessage(values);
      if (result.ok) {
        setStatus("success");
        reset();
        return;
      }
      setStatus(result.error);
    });
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Field
        id="name"
        label={t("name")}
        error={errors.name?.message}
      >
        <Input
          id="name"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className="h-10"
          {...register("name")}
        />
      </Field>
      <Field
        id="email"
        label={t("email")}
        error={errors.email?.message}
      >
        <Input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="h-10"
          {...register("email")}
        />
      </Field>
      <Field
        id="company"
        label={t("company")}
        hint={t("companyHint")}
        error={errors.company?.message}
      >
        <Input
          id="company"
          autoComplete="organization"
          aria-invalid={Boolean(errors.company)}
          aria-describedby={errors.company ? "company-error" : undefined}
          className="h-10"
          {...register("company")}
        />
      </Field>
      <Field
        id="message"
        label={t("message")}
        error={errors.message?.message}
      >
        <Textarea
          id="message"
          rows={6}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
      </Field>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          type="submit"
          disabled={pending}
          className="h-10 bg-brand px-4 text-brand-foreground hover:bg-brand-hover"
        >
          {pending ? t("sending") : t("submit")}
        </Button>
        <p
          role="status"
          className="text-sm text-muted-foreground"
          aria-live="polite"
        >
          {status === "success" ? t("success") : null}
          {status === "unavailable" ? t("unavailable") : null}
          {status === "failed" ? t("failed") : null}
          {status === "invalid" ? t("invalid") : null}
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <Label htmlFor={id}>{label}</Label>
        {hint ? (
          <span className="font-mono text-[11px] text-muted-foreground">
            {hint}
          </span>
        ) : null}
      </div>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            id={`${id}-error`}
            className="overflow-hidden text-sm text-destructive"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: easeOut }}
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
