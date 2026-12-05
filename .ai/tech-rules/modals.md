# Modals

Three kinds. Pick the first that fits. None are built yet; build each with the first feature
that needs it.

| Need | Use | How |
| --- | --- | --- |
| Tell the user something (success, error) | **AlertModal** | `alertModal.success / error / natural({ titleId, descriptionId, icon, buttons, onDismiss })` from `helpers/alertModal` |
| Ask the user to confirm | **PopconfirmModal** | `popconfirmRef.current?.show({ type, titleId, confirmButtonId, onConfirm, showCancel, cancelButtonId })` |
| Custom content, a form, a picker | **Custom modal** | A component in `src/modals/[Name]Modal/` |
| A brief, non-blocking notice | **Toaster** | `toaster.success / error / warning / natural(…)` from `helpers/toaster` |

## How the global ones work

`AlertModal`, `PopconfirmModal` and `Toaster` are mounted once in `App.tsx`, each with a ref created
there (`export const alertModalRef = createRef<TAlertModalRef>()`). Code talks to them through
`helpers/alertModal` and `helpers/toaster`, or the ref for `hide()`. Screens never render them.

`alertModal.error()` with no `titleId` shows `errors.unexpectedError`. The query client's default
mutation `onError` calls it with the backend's `errorMessage`, so a mutation hook with no `onError`
still reports failures.

## Custom modals

```tsx
function NoteGroupSelectModal(
  _: unknown,
  ref: TUseDetachModalRefParams<TNoteGroupSelectModalState>['ref']
) {
  const { detachModalRef, state, hideModal } = useDetachModalRef({ ref });

  return (
    <DetachModal ref={detachModalRef}>
      <ModalLayout titleId="modals.noteGroupSelect.title" onCancel={hideModal}>
        {/* content */}
      </ModalLayout>
    </DetachModal>
  );
}

export default forwardRef(NoteGroupSelectModal);
```

The screen holds a ref, renders the modal once, and opens it with data and callbacks:
`modalRef.current?.show({ selectedId, onSelect })`. The state type is
`T[Name]ModalState` in `NameModal.types.ts`.

## Do not

- Use AlertModal to ask for confirmation, or PopconfirmModal to show information.
- Build a custom modal for something the two global ones cover.
- Use React Native's `Alert.alert` or `Modal`.
