import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const expensesApiSlice = createApi({
  reducerPath: "expensesApi", //name of the slice of state that will hold the cache data
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:8080/api",
  }),
  tagTypes: ["Expense"], // Cache tag system for invalidation
  endpoints: (builder) => ({
    // ── GET /api/expenses  (list all, no year filter) ──────────────
    getExpenses: builder.query({
      query: () => "/expenses",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Expense", id })),
              { type: "Expense", id: "LIST" },
            ]
          : [{ type: "Expense", id: "LIST" }],
    }),

    // ── GET /api/expenses?year=2024  (year-filtered list) ──────────
    // The year argument becomes a distinct cache entry.
    // useGetExpensesByYearQuery("2026") and useGetExpensesByYearQuery("2025")
    // are cached independently.
    getExpensesByYear: builder.query({
      query: (year) => "/expenses?year=" + year,
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Expense", id })),
              { type: "Expense", id: "LIST" },
            ]
          : [{ type: "Expense", id: "LIST" }],
    }),

    // ── POST /api/expenses  (create) ───────────────────────────────
    // Body: ExpenseRequestDto { title, amount, date: "YYYY-MM-DD" }
    // Response: 201 + ExpenseResponseDto with backend-assigned id
    addExpense: builder.mutation({
      query: (newExpense) => ({
        url: "/expenses",
        method: "POST",
        body: newExpense, // { title, amount, date: "YYYY-MM-DD" }
      }),
      invalidatesTags: [{ type: "Expense", id: "LIST" }],
    }),

    // ── PUT /api/expenses/{id}  (update) ───────────────────────────
    // Body: ExpenseRequestDto  (id goes in the URL, NOT in the body)
    updateExpense: builder.mutation({
      query: ({ id, ...body }) => ({
        // destructure id out; rest = body
        url: "/expenses/" + id,
        method: "PUT",
        body, // { title, amount, date }  — no id in body
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Expense", id }, // invalidate this item's cache
        { type: "Expense", id: "LIST" }, // and the list
      ],
    }),

    // ── DELETE /api/expenses/{id}  (delete) ────────────────────────
    // Response: 204 No Content — result will be undefined
    deleteExpense: builder.mutation({
      query: (id) => ({
        url: "/expenses/" + id,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Expense", id }, // invalidate this item
        { type: "Expense", id: "LIST" }, // and the list
      ],
    }),
  }),
});

// Export hooks — one per endpoint, auto-named from endpoint key
export const {
  useGetExpensesQuery,
  useGetExpensesByYearQuery,
  useAddExpenseMutation,
  useUpdateExpenseMutation,
  useDeleteExpenseMutation,
} = expensesApiSlice;
