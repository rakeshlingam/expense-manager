import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import store from "./store/store";
import App from "./App";

beforeEach(() => {
  // Prevent RTK Query from hitting the real network during tests.
  global.fetch = jest.fn(() => {
    const response = {
      ok: true,
      status: 200,
      json: () => Promise.resolve([]),
    };
    response.clone = () => response;
    return Promise.resolve(response);
  });
});

test("renders the expense manager heading", () => {
  render(
    <Provider store={store}>
      <App />
    </Provider>,
  );
  const heading = screen.getByText(/welcome to expense manager app/i);
  expect(heading).toBeInTheDocument();
});
