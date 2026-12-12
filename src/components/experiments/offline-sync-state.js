export const initialState = {
  connection: "online",
  stage: null,
  replay: false,
  pending: [],
  saved: [],
  lastRequest: null,
  nextId: 1,
  message: "Turn off the connection on the phone to try saving offline.",
};

export function syncReducer(state, action) {
  switch (typeof action === "string" ? action : action.type) {
    case "disconnect":
      if (state.connection !== "online") return state;
      return { ...state, connection: "offline", message: "Offline. Add an expense to the device queue." };
    case "add": {
      if (state.connection === "syncing") return state;
      const label = action.label?.trim();
      const { cents } = action;

      if (!label || label.length > 48 || !Number.isSafeInteger(cents) || cents < 1 || cents > 999_999_999) {
        return { ...state, message: "Enter an expense name and a positive amount with up to two decimal places." };
      }

      const expense = { label, cents, id: state.nextId };
      const online = state.connection === "online";
      return {
        ...state,
        nextId: state.nextId + 1,
        pending: [...state.pending, expense],
        connection: online ? "syncing" : "offline",
        stage: online ? "sending" : null,
        message: online ? `Sending ${expense.label} to the server.` : `${expense.label} queued on the device.`,
      };
    }
    case "reconnect":
      if (state.connection !== "offline") return state;
      return state.pending.length
        ? { ...state, connection: "syncing", stage: "sending", message: "Connected. Sending pending expenses." }
        : { ...state, connection: "online", message: "Connected. The queue is empty." };
    case "advance": {
      if (state.connection !== "syncing") return state;
      if (state.stage === "sending") return { ...state, stage: "checking" };
      if (state.stage === "checking") return { ...state, stage: "writing" };
      const [first, ...remaining] = state.pending;
      const expense = state.replay ? state.lastRequest : first;
      if (state.stage === "writing") {
        const exists = state.saved.some(({ id }) => id === expense.id);
        return {
          ...state,
          stage: "databaseReply",
          saved: exists ? state.saved : [...state.saved, expense],
          message: exists ? "The database found the existing expense." : "Database write complete. Waiting for confirmation on the phone.",
        };
      }
      if (state.stage === "databaseReply") return { ...state, stage: "serverReply" };

      const pending = state.replay ? state.pending : remaining;
      return {
        ...state,
        lastRequest: expense,
        message: state.replay ? "Already saved · No duplicate created" : `${expense.label} synced. The phone received confirmation.`,
        pending,
        replay: false,
        stage: pending.length ? "sending" : null,
        connection: pending.length ? "syncing" : "online",
      };
    }
    case "retry":
      if (state.connection !== "online" || !state.lastRequest) return state;
      return {
        ...state,
        connection: "syncing",
        stage: "sending",
        replay: true,
        message: "Resending the last request with the same key.",
      };
    case "reset":
      return initialState;
    default:
      return state;
  }
}
