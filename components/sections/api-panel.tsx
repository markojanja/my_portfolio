export function ApiPanel() {
  return (
    <div>
      <div
        role="region"
        aria-label="Example API request about Marko"
        className="overflow-hidden rounded-3xl border border-panel-border bg-panel font-mono text-sm text-panel-foreground shadow-panel"
      >
        {/* Endpoint tabs. The selected look comes from aria-selected,
            so switching tabs later only means changing that attribute. */}
        <div
          role="tablist"
          aria-label="Endpoints"
          className="flex gap-1 border-b border-panel-border px-2.5 pt-2.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected="true"
            className="relative rounded-t-lg px-3.5 py-2 text-panel-muted transition-colors hover:text-panel-foreground aria-selected:bg-white/5 aria-selected:text-panel-foreground aria-selected:after:absolute aria-selected:after:inset-x-2.5 aria-selected:after:-bottom-px aria-selected:after:h-0.5 aria-selected:after:bg-syntax-key"
          >
            /me
          </button>
          <button
            type="button"
            role="tab"
            aria-selected="false"
            className="relative rounded-t-lg px-3.5 py-2 text-panel-muted transition-colors hover:text-panel-foreground aria-selected:bg-white/5 aria-selected:text-panel-foreground aria-selected:after:absolute aria-selected:after:inset-x-2.5 aria-selected:after:-bottom-px aria-selected:after:h-0.5 aria-selected:after:bg-syntax-key"
          >
            /projects
          </button>
          <button
            type="button"
            role="tab"
            aria-selected="false"
            className="relative rounded-t-lg px-3.5 py-2 text-panel-muted transition-colors hover:text-panel-foreground aria-selected:bg-white/5 aria-selected:text-panel-foreground aria-selected:after:absolute aria-selected:after:inset-x-2.5 aria-selected:after:-bottom-px aria-selected:after:h-0.5 aria-selected:after:bg-syntax-key"
          >
            /stack
          </button>
        </div>

        {/* Request bar */}
        <div className="flex items-center gap-2.5 p-3.5">
          <span className="rounded-md bg-syntax-key px-2 py-1 text-xs font-medium text-panel">
            GET
          </span>
          <div className="min-w-0 flex-1 overflow-hidden rounded-lg border border-panel-border bg-white/5 px-3 py-2.25 whitespace-nowrap">
            <span className="text-panel-muted">localhost:3000</span>
            <span>/api/me</span>
          </div>
          <button
            type="button"
            className="rounded-lg bg-panel-foreground px-4 py-2.25 font-medium text-panel transition-transform active:scale-95"
          >
            Send
          </button>
        </div>

        {/* Response meta */}
        <div
          aria-live="polite"
          className="flex min-h-[39px] gap-4.5 border-y border-panel-border px-3.5 py-2.5 text-[0.8rem] text-panel-muted"
        >
          <span className="text-syntax-key">200 OK</span>
          <span>142 ms</span>
          <span>1.2 KB</span>
        </div>

        {/* Response body: static /me response for now */}
        <div className="code-lines h-75 overflow-auto py-4 lg:h-70">
          <span className="text-panel-muted">{"{"}</span>
          <span>
            {"  "}
            <span className="text-syntax-key">{'"name"'}</span>
            <span className="text-panel-muted">: </span>
            <span className="text-syntax-string">{'"Marko Janjic"'}</span>
            <span className="text-panel-muted">,</span>
          </span>
          <span>
            {"  "}
            <span className="text-syntax-key">{'"role"'}</span>
            <span className="text-panel-muted">: </span>
            <span className="text-syntax-string">
              {'"Full-stack developer"'}
            </span>
            <span className="text-panel-muted">,</span>
          </span>
          <span>
            {"  "}
            <span className="text-syntax-key">{'"location"'}</span>
            <span className="text-panel-muted">: </span>
            <span className="text-syntax-string">{'"Belgrade, Serbia"'}</span>
            <span className="text-panel-muted">,</span>
          </span>
          <span>
            {"  "}
            <span className="text-syntax-key">{'"public_repos"'}</span>
            <span className="text-panel-muted">: </span>
            <span className="text-syntax-number">29</span>
            <span className="text-panel-muted">,</span>
          </span>
          <span>
            {"  "}
            <span className="text-syntax-key">{'"open_to_work"'}</span>
            <span className="text-panel-muted">: </span>
            <span className="text-syntax-boolean">true</span>
            <span className="text-panel-muted">,</span>
          </span>
          <span>
            {"  "}
            <span className="text-syntax-key">{'"looking_for"'}</span>
            <span className="text-panel-muted">: [</span>
            <span className="text-syntax-string">{'"full-stack role"'}</span>
            <span className="text-panel-muted">, </span>
            <span className="text-syntax-string">{'"remote or Belgrade"'}</span>
            <span className="text-panel-muted">],</span>
          </span>
          <span>
            {"  "}
            <span className="text-syntax-key">{'"github"'}</span>
            <span className="text-panel-muted">: </span>
            <span className="text-syntax-string">
              {'"github.com/markojanja"'}
            </span>
          </span>
          <span className="text-panel-muted">{"}"}</span>
        </div>
      </div>

      <p className="mt-3 text-sm text-pretty text-muted-foreground">
        Pick an endpoint and press Send. Same idea as the Postman collections I
        write for my APIs.
      </p>
    </div>
  );
}
