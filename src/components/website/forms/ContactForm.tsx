"use client";
import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

enum ServiceEnum {
  me = "para mim (adulto)",
  child = "para meu filho (criança)",
  other = "outro familiar",
}

const ServiceForEnum = z.enum(ServiceEnum);

const formSchema = z.object({
  fullName: z.string(),
  whatsappNumber: z.string(),
  serviceFor: ServiceForEnum,
  message: z.string(),
});

export default function ContactForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      whatsappNumber: "",
      serviceFor: ServiceEnum.me,
      message: "",
    },
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(data: z.infer<typeof formSchema>) {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    toast("You submitted the following values:", {
      description: (
        <pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground">
          <code>{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
      position: "bottom-right",
      classNames: {
        content: "flex flex-col gap-2",
      },
      style: {
        "--border-radius": "calc(var(--radius)  + 4px)",
      } as React.CSSProperties,
    });
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="bg-background text-foreground p-8 md:p-10 rounded-3xl shadow-2xl shadow-primary/20 space-y-6"
    >
      <FieldGroup>
        {/* Full Name Field */}
        <Controller
          name="fullName"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel
                htmlFor={`contact-form-${field.name}-field`}
                className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
              >
                Nome completo *
              </FieldLabel>
              <Input
                {...field}
                id={`contact-form-${field.name}-field`}
                aria-invalid={fieldState.invalid}
                placeholder="Digite seu nome completo"
                autoComplete="off"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <div className="grid sm:grid-cols-2 gap-5">
          {/* Whatsapp Field */}
          <Controller
            name="whatsappNumber"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor={`contact-form-${field.name}-field`}
                  className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
                >
                  Whatsapp *
                </FieldLabel>
                <Input
                  {...field}
                  id={`contact-form-${field.name}-field`}
                  aria-invalid={fieldState.invalid}
                  placeholder="(00) 00000-0000"
                  autoComplete="off"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          {/* Service Field */}
          <Controller
            name="serviceFor"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel
                  htmlFor={`contact-form-${field.name}-field`}
                  className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
                >
                  Para quem?
                </FieldLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <SelectTrigger
                    className="w-full"
                    id={`contact-form-${field.name}-field`}
                  >
                    <SelectValue placeholder="Para quem é o serviço?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {Object.entries(ServiceEnum).map(([key, value]) => (
                        <SelectItem
                          key={key}
                          value={value}
                          className="first-letter:uppercase"
                        >
                          {value.charAt(0).toUpperCase() + value.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>

        {/* Message Field */}
        <Controller
          name="message"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel
                htmlFor={`contact-form-${field.name}-field`}
                className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
              >
                Conte um pouco (opcional)
              </FieldLabel>
              <Textarea
                {...field}
                id={`contact-form-${field.name}-field`}
                aria-invalid={fieldState.invalid}
                placeholder="O que te trouxe até aqui?"
                autoComplete="off"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {isSubmitting ? "Enviando..." : "Quero ser avaliado(a)"}
      </button>
      <p className="text-xs text-muted-foreground text-center">
        Seus dados são confidenciais e usados apenas para contato.
      </p>
    </form>
  );
}
