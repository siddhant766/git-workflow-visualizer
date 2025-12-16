export const initialState = {
  initialized: false,
  working: [],
  staging: [],
  local: [],
  remote: [],
  logs: [],
  activeStage: null,
};

export function processCommand(command, state) {
  const cmd = command.trim();

  // clear
  if (cmd === "clear") {
    return { ...initialState, logs: [] };
  }

  const newState = JSON.parse(JSON.stringify(state));
  if (!cmd) return newState;

  newState.logs.push(`$ ${cmd}`);
  newState.activeStage = null;

  if (!newState.initialized && cmd !== "git init") {
    newState.logs.push("fatal: not a git repository (run 'git init')");
    return newState;
  }

  // git init
  if (cmd === "git init") {
    if (newState.initialized) {
      newState.logs.push("Repository already initialized");
      return newState;
    }
    newState.initialized = true;
    newState.logs.push("Initialized empty Git repository");
    newState.activeStage = "working";
    return newState;
  }

  // touch <file>
  if (cmd.startsWith("touch ")) {
    const file = cmd.replace("touch ", "").trim();
    if (!file) {
      newState.logs.push("touch: missing file operand");
      return newState;
    }
    if (newState.working.includes(file)) {
      newState.logs.push(`touch: '${file}' already exists`);
      return newState;
    }
    newState.working.push(file);
    newState.logs.push(`Created file '${file}'`);
    newState.activeStage = "working";
    return newState;
  }

  // rm <file>
  if (cmd.startsWith("rm ")) {
    const file = cmd.replace("rm ", "").trim();

    if (newState.staging.includes(file)) {
      newState.logs.push(
        `rm: cannot remove '${file}': file is staged`
      );
      return newState;
    }

    if (!newState.working.includes(file)) {
      newState.logs.push(
        `rm: cannot remove '${file}': No such file`
      );
      return newState;
    }

    newState.working = newState.working.filter((f) => f !== file);
    newState.logs.push(`Removed file '${file}'`);
    newState.activeStage = "working";
    return newState;
  }

  // git status
  if (cmd === "git status") {
    newState.logs.push(
      `Working: ${newState.working.length}, Staging: ${newState.staging.length}, Local: ${newState.local.length}`
    );
    return newState;
  }

  // git add .
  if (cmd === "git add .") {
    if (newState.working.length === 0) {
      newState.logs.push("Nothing to add");
      return newState;
    }
    newState.staging.push(...newState.working);
    newState.working = [];
    newState.logs.push("All files staged");
    newState.activeStage = "staging";
    return newState;
  }

  // git add <file>
  if (cmd.startsWith("git add ")) {
    const file = cmd.replace("git add ", "").trim();

    if (!newState.working.includes(file)) {
      newState.logs.push(
        `fatal: pathspec '${file}' did not match any files`
      );
      return newState;
    }

    newState.working = newState.working.filter((f) => f !== file);
    newState.staging.push(file);
    newState.logs.push(`Added '${file}' to staging area`);
    newState.activeStage = "staging";
    return newState;
  }

  // git commit
  if (cmd.startsWith("git commit")) {
    if (newState.staging.length === 0) {
      newState.logs.push("Nothing to commit");
      return newState;
    }
    newState.local.push(...newState.staging);
    newState.staging = [];
    newState.logs.push("Commit created");
    newState.activeStage = "local";
    return newState;
  }

  // git push
  if (cmd === "git push") {
    if (newState.local.length === 0) {
      newState.logs.push("Everything up-to-date");
      return newState;
    }
    newState.remote.push(...newState.local);
    newState.local = [];
    newState.logs.push("Pushed to remote repository");
    newState.activeStage = "remote";
    return newState;
  }

  newState.logs.push("Unknown or unsupported command");
  return newState;
}
