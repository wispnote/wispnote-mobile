# API patterns

How the app talks to the WispNote backend: `src/api`, `src/configs`, `src/helpers`,
`src/types/common.ts`.

## Pieces

| File | Role |
| --- | --- |
| `src/configs/requestConfig.ts` | The axios instance `ApiClient` and its interceptors |
| `src/configs/queryClient.ts` | `createQueryClient()`: caches, defaults, global error handling |
| `src/helpers/api/api.ts` | `Api.get/post/put/patch/delete`, a thin typed wrapper over `ApiClient` |
| `src/constants/apiEndpoint.ts` | Every path, as `API_ENDPOINT.NAME`, with `{param}` placeholders |
| `src/helpers/replaceUrlParams` | Fills `{param}` placeholders; throws if one is left unfilled |
| `src/helpers/mutateAsyncPromise` | Turns known API errors from `mutateAsync` into returned data |
| `src/hooks/usePaginationInfiniteQuery` | Infinite list over the paginated response shape |
| `src/types/common.ts` | `TCommonResponse`, `TPaginatedResponse`, `TQueryHookParams`, `TMutationHook`, `TMutationHookParams`, `TRequestError` |
| `src/api/[domain]/` | One folder per backend domain |

`App.tsx` creates the client once with `useMemo(() => createQueryClient(), [])` and puts
`QueryClientProvider` just inside `GestureHandlerRootView`, outside every other provider.

## A domain module

```
src/api/notes/
├── notes.requests.ts   raw async functions
├── notes.queries.ts    query key factory
├── notes.hooks.ts      useQuery / useMutation hooks
├── notes.types.ts      request and response types
└── index.ts            exports hooks only
```

**Requests** call `Api`, take the endpoint from `API_ENDPOINT`, and return `response.data` whole
(the `{ result }` envelope, not the unwrapped result):

```ts
export async function requestNoteDetail(noteId: string) {
  const response = await Api.get<TCommonResponse<TNote>>(
    replaceUrlParams(API_ENDPOINT.NOTE_DETAIL, { noteId })
  );
  return response.data;
}

export async function requestNotes({
  pageParam,
  size = 20,
  ...filterParams
}: TPaginationRequestParams<TNotesFilterParams>): Promise<TPaginatedResponse<TNote>> {
  const response = await Api.get<TPaginatedResponse<TNote>>(API_ENDPOINT.NOTES, {
    params: { page: pageParam, size, ...filterParams },
  });
  return response.data;
}
```

**Query keys** are a factory with a default export:

```ts
const noteKeys = {
  all: ['notes'] as const,
  list: () => [...noteKeys.all, 'list'] as const,
  filters: (filterParams: string) => [...noteKeys.list(), 'filters', { filterParams }] as const,
  details: () => [...noteKeys.all, 'detail'] as const,
  detail: (id: string) => [...noteKeys.details(), id] as const,
};
```

A filtered-list key takes the filters as one `query-string`-stringified value, and falls back to
`list()` when no filter is set.

**Query hooks** take `TQueryHookParams<TOptions>`, spread `...queryParams` last, and return unwrapped
data with a default:

```ts
export function useNoteDetail({ queryParams, options }: TQueryHookParams<{ noteId: string }>) {
  const { data, isLoading, isError, refetch } = useQuery<TCommonResponse<TNote>>({
    queryKey: noteKeys.detail(options.noteId),
    queryFn: () => requestNoteDetail(options.noteId),
    ...queryParams,
  });

  async function getNoteDetail() {
    const query = await refetch();
    return query.data?.result;
  }

  return { data: data?.result, isLoading, isError, getNoteDetail };
}
```

- `options` is required when the generic is given and optional when it is not; the type enforces it.
- `queryParams` is a narrow allow-list: `enabled`, `refetchInterval`, `retry`.
- An imperative getter built on `refetch()` is exposed when a screen needs to fetch on demand.

**Paginated lists** go through `usePaginationInfiniteQuery<T>`. It sets
`getNextPageParam: (last, all) => (!last.result.isLastPage ? all.length : undefined)`, sets `retry: 1`,
and replaces `data` with the flattened `result.content` of every page. Callers pass `queryKey`,
`queryFn` and `initialPageParam: 0`.

**Mutation hooks**, default form: `mutate`, renamed, with callbacks passed in.

```ts
export function useDeleteNote({ onSuccess, onError }: TMutationHook<unknown, TRequestError>) {
  const { mutate: deleteNote, isPending } = useMutation({
    mutationFn: requestDeleteNote,
    onSuccess,
    onError,
  });
  return { deleteNote, isPending };
}
```

- When the response has a body, unwrap it in the hook: `onSuccess: (response) => onSuccess?.(response.result)`.
- `TMutationHook<TSuccess, TError>` for callbacks that need only the result;
  `TMutationHookParams<TSuccess, TError, TParams>` when they also need the request params.
- `mutateAsync` is the exception, for sequential mutations where one needs the previous result. It is
  never returned raw: wrap it as `mutateAsyncPromise(mutateAsync)`. The wrapper catches errors that
  carry `errorCode` and `errorMessage` and returns them as a `TCommonResponse`, so the caller checks
  `response.errorCode` instead of using try/catch. Anything else (5xx, network) still throws.

**Barrel**: `index.ts` exports hooks only. Requests, keys and types stay internal to the module.

**Invalidation** is done by the caller (screen or component handler) with `useQueryClient()`, not
inside hook files, for example `queryClient.invalidateQueries({ queryKey: noteKeys.list() })` after a
save. When one item changed, invalidate both `detail(id)` and `list()`.

## The axios client

`ApiClient = axios.create({ baseURL: Config.BASE_API_URL, timeout: 25_000 })`, JSON content type.

Request interceptor (async): reads the access token and locale, then sets `Authorization: Bearer …`,
`X-Time-Zone`, `Accept-Language`, `X-B3-TraceId` (16 bytes), `X-B3-SpanId` (8 bytes).

Response interceptor: **rejects with `error.response`, not the axios error.** Everything downstream
depends on this: `error.status` and `error.data.errorCode` are read directly in `queryClient.ts`,
`mutateAsyncPromise` and `TRequestError` (`AxiosResponse<TCommonResponse<unknown>> | undefined`).
A network failure has no response, so the raw error is rejected and `status` is undefined.

On 401, `configs/requestConfig.ts` refreshes once: a single shared promise every 401 awaits, then
the request is replayed. Only requests sent with the session's access token are refreshed, so a
wrong password or an expired verification token is passed through. If the refresh fails, the tokens
are cleared and the app goes to sign-in. The share extension will need a backend grace window once
it refreshes too.

## The query client

- `queries`: `retry: false`, `refetchOnWindowFocus: false`.
- `mutations`: `retry: false`, and a default `onError` that shows `alertModal.error({ titleId: error.data.errorMessage })`
  for any non-401 error with an `errorMessage`. So a mutation hook with no `onError` still surfaces
  the backend message. `errorMessage` is typed `TI18nId` and passed as `titleId`. See the next section.
- `QueryCache.onError` / `MutationCache.onError`: when `status` is missing or ≥ 500, capture to Sentry
  with the query hash (digits replaced by `0` for the fingerprint) or the mutation id and variables.

## Error messages and localisation

- `TI18nId = keyof typeof en`, where `en` is `src/translations/en/common.json`. Every piece of UI
  text is passed as an id: `textId`, `labelId`, `titleId`, `descriptionId`, `placeholderId`. Yup
  messages are ids too. Components do not take raw strings.
- `TCommonResponse.errorMessage` is typed `TI18nId`. The backend's `errorMessage` goes straight into
  `alertModal.error({ titleId: error.data.errorMessage })`, or into a screen's own `onError`.
- `Text` renders an id with `<Trans i18nKey={textId} />`. When the id is not in `common.json`,
  i18next returns the key itself, so **whatever message the backend sends is shown as is**. A backend
  message can be given a translation later by adding it as a key; nothing else changes.
- `alertModal.error()` with no `titleId` falls back to `errors.unexpectedError`.
- Keys are flat, dotted strings in one file (`"errors.unexpectedError": "…"`), added at the bottom.
  `configs/i18n.ts` uses `compatibilityJSON: 'v4'`, `fallbackLng: 'en'`, `escapeValue: false`.

One thing to check when `configs/i18n.ts` is written: i18next treats `:` as a namespace separator by
default, so a backend sentence containing a colon may lose the part before it. Setting
`nsSeparator: false` should avoid it. Not tested.

## Other choices

| Topic | Rule |
| --- | --- |
| Token storage | Keychain via `helpers/secureStorage`. The response interceptor saves the pair returned by the endpoints in `TOKEN_PAIR_ENDPOINTS`. The shared access group for the iOS extension is not set up yet |
| Error type | One `TCommonResponse` with `errorCode`, `errorMessage` and `result` together, so `mutateAsyncPromise` works on it directly. The desktop splits them; mobile does not |
| URL helper | `replaceUrlParams(endpoint, params)` + axios `params` |
| Page param | `pageParam` in the request function, sent as `page` |
| Offline writes | Not built yet. Today a chat message calls `useCreateNote` directly and is marked failed, with tap to retry, when the request fails. The planned outbox (JSON file shared with a share extension, drained on start and reconnect) would replace that |
| Concurrent mutations | `useCreateNote` returns `mutateAsyncPromise(mutateAsync)`: several chat messages can be in flight and each needs its own result, which hook-level or per-call `mutate` callbacks cannot give |
