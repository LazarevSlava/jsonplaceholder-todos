import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { TodoPanel } from "./Todo";
import { useUserSelectionStore } from "../../store/userSelection";
import { fetchTodosByUser } from "../../api/todos";

jest.mock("../../store/userSelection", () => ({
  useUserSelectionStore: jest.fn(),
}));

jest.mock("../../api/todos", () => ({
  fetchTodosByUser: jest.fn(),
}));

const mockedUseUserSelectionStore =
  useUserSelectionStore as unknown as jest.MockedFunction<
    typeof useUserSelectionStore
  >;
const mockedFetchTodosByUser =
  fetchTodosByUser as unknown as jest.MockedFunction<typeof fetchTodosByUser>;

describe("TodoPanel", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    sessionStorage.clear();
  });

  test("renders message when no user selected", () => {
    mockedUseUserSelectionStore.mockReturnValue(null);

    render(<TodoPanel />);

    expect(
      screen.getByText(/Select a user to view their TODOs/i),
    ).toBeInTheDocument();
  });

  test('shows "No TODOs" when list is empty', async () => {
    mockedUseUserSelectionStore.mockReturnValue(1);

    mockedFetchTodosByUser.mockResolvedValue([]);

    render(<TodoPanel />);

    await waitFor(() => {
      expect(
        screen.getByText(/No TODOs found for this user/i),
      ).toBeInTheDocument();
    });
  });

  test("hideCompleted filters out completed tasks", async () => {
    mockedUseUserSelectionStore.mockReturnValue(1);

    mockedFetchTodosByUser.mockResolvedValue([
      { id: 1, userId: 1, title: "Active task", completed: false },
      { id: 2, userId: 1, title: "Completed task", completed: true },
    ]);

    render(<TodoPanel />);

    await waitFor(() => {
      expect(screen.getByText("Active task")).toBeInTheDocument();
      expect(screen.getByText("Completed task")).toBeInTheDocument();
    });

    const checkbox = screen.getByRole("checkbox", {
      name: /hide completed/i,
    });
    fireEvent.click(checkbox);

    await waitFor(() => {
      expect(screen.getByText("Active task")).toBeInTheDocument();
      expect(screen.queryByText("Completed task")).toBeNull();
    });
  });
});
