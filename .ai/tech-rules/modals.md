# Modals

Pick the first that fits. `PopconfirmModal`, `Toaster` and the first custom modal
(`modals/NoteGroupSelectModal`) are built; `AlertModal` is not, so build it with the first feature
that needs it.

| Need | Use | How |
| --- | --- | --- |
| Tell the user something (success, error) | **AlertModal** | `alertModal.success / error / natural({ titleId, descriptionId, icon, buttons, onDismiss })` from `helpers/alertModal` |
| Ask the user to confirm | **PopconfirmModal** | `popconfirmRef.current?.show({ type, titleId, descriptionId, confirmButtonId, onConfirm, showCancel, cancelButtonId })`, with `popconfirmRef` imported from `App`. `type: 'danger'` gives the confirm button the error look. `GroupDetail.hooks.ts` is the example |
| Custom content, a form, a picker | **Custom modal** | A component in `src/modals/[Name]Modal/` |
| A brief, non-blocking notice | **Toaster** | `toaster.success / error / warning / natural({ titleId, descriptionId?, icon? })` from `helpers/toaster`. Slides down from the top, leaves after three seconds or on a swipe up. A failed mutation with no better place for its message shows `toaster.error({ titleId: error?.data?.errorMessage ?? 'errors.unexpectedError' })` |

## How the global ones work

Sheets are `@gorhom/bottom-sheet`: `core/BottomSheetModalBase` wraps `BottomSheetModal`, and
`core/DetachModal` is the floating card every modal uses. `BottomSheetModalProvider` sits in `App.tsx`.

`AlertModal`, `PopconfirmModal` and `Toaster` are mounted once in `App.tsx`, each with a ref created
there (`export const alertModalRef = createRef<TAlertModalRef>()`). Code talks to them through
`helpers/alertModal` and `helpers/toaster`, or the ref for `hide()`. Screens never render them.

`alertModal.error()` with no `titleId` shows `errors.unexpectedError`. The query client's default
mutation `onError` calls it with the backend's `errorMessage`, so a mutation hook with no `onError`
still reports failures.

## Custom modals

```tsx
function NoteGroupSelectModal({ ref }: TNoteGroupSelectModalProps) {
  const { detachModalRef, state, hideModal, clearState } =
    useDetachModalRef<TNoteGroupSelectModalState>({ ref });

  return (
    <DetachModal ref={detachModalRef} onDismiss={clearState}>
      {state && (
        <>
          <Text textId="modals.noteGroupSelect.title" variant="titleSection" />
          {/* content */}
        </>
      )}
    </DetachModal>
  );
}

export default NoteGroupSelectModal;
```

`hooks/useDetachModalRef` gives the modal its `show(state)` / `hide()` handle and keeps the state it
was opened with. The screen holds a ref, renders the modal once, and opens it with data and
callbacks: `modalRef.current?.show({ noteGroups, onSelect })`. The state type is
`T[Name]ModalState` and the ref type `T[Name]ModalRef`, both in `NameModal.types.ts`. A modal does
not fetch; the screen passes the data in.

## Do not

- Use AlertModal to ask for confirmation, or PopconfirmModal to show information.
- Build a custom modal for something the two global ones cover.
- Use React Native's `Alert.alert` or `Modal`.
