# Forms

`react-hook-form` + Yup 1.x, through the `useForm` wrapper. A form is a component in
`components/Forms/`. `SignInForm`, `RegisterForm` and `VerifyEmailForm` are the
existing examples.

## Rules

1. Use the project's `useForm` from `components/Forms`, never the one from `react-hook-form`.
2. The Yup schema is `FORM_VALIDATION_SCHEMA` in `FormName.constants.ts`.
3. The form data type is `T[FormName]FormData` in `FormName.types.ts`, passed as
   `useForm<TFormData>()`.
4. Validation messages are translation ids: `string().required('validation.email.required')`.
5. `defaultValues` are always provided.
6. Inputs are `Field…` components given `name`, `control` and `errors`.
7. Everything renders inside `BaseForm`, which owns the keyboard-aware scroll and the sticky submit
   button.

## Shape

```tsx
function SignInForm({ onSubmit, loading }: TSignInFormProps) {
  const {
    control,
    handleSubmit,
    setFocus,
    formState: { errors },
  } = useForm<TSignInFormData>({
    schema: FORM_VALIDATION_SCHEMA,
    defaultValues: { email: '', password: '' },
  });

  useAutoFocus({ name: 'email', setFocus });

  return (
    <BaseForm
      onSubmit={handleSubmit(onSubmit)}
      submitButtonLabelId="button.continue"
      submitButtonProps={{ loading }}>
      <FieldTextInput
        name="email"
        control={control}
        errors={errors}
        labelId="label.email"
        placeholderId="placeholder.email"
      />
    </BaseForm>
  );
}
```

- The form reports upward only through `onSubmit(values)`. The screen owns the mutation and passes
  `loading` down, plus `errorMessageId` (the backend's `errorMessage`) for the form to show in a
  `FormErrorLabel` above its `bottomContent`.
- Inside `components/Forms`, import `useForm` from `components/Forms/Forms.hooks`, not from the
  barrel, so a form does not import the index that exports it.
- A one-field form used by a single screen may keep its schema and type in the screen's own
  `.constants.ts` / `.types.ts`. Move it to `components/Forms/` when a second
  screen needs it.
- Shared rules (`REQUIRED_VALIDATION`, `EMAIL_VALIDATION`) live in `constants/validation.ts`.

## Fields

A field wraps one core input in a `Controller`, reads its error with
`getOr(undefined, name, errors)?.message`, and renders `FormErrorLabel` with that id. It takes
`marginBottom` (default `m`) so forms do not space fields by hand.

| Field | Core input | For |
| --- | --- | --- |
| `FieldTextInput` | `core/TextInput` | One line of text |
| `FieldTextAreaInput` | `core/TextAreaInput` | Several lines. Grows from three lines to eight, then scrolls inside; shows a `12 / 500` counter when `maxLength` is set. Return inserts a line |

## Checklist

- [ ] `useForm` from `components/Forms`, with the type generic
- [ ] Schema in `.constants.ts`, data type in `.types.ts`
- [ ] Messages are translation ids
- [ ] `defaultValues` provided
- [ ] `handleSubmit(onSubmit)` passed to `BaseForm`
