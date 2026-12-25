import { TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ENDPOINTS,
  formatSize,
  getApiResponses,
  toLines,
  type Token,
} from "@/lib/api-panel";
import {
  ApiPanelTabs,
  MethodBadge,
  ResponseLine,
  ResponseStatus,
  TypedPath,
} from "./api-panel-motion";

const TOKEN_CLASS: Record<Token["kind"], string> = {
  key: "text-syntax-key",
  string: "text-syntax-string",
  number: "text-syntax-number",
  boolean: "text-syntax-boolean",
  punct: "text-panel-muted",
};

export async function ApiPanel() {
  const responses = await getApiResponses();

  return (
    <div>
      <div
        role="region"
        aria-label="Example API request about Marko"
        className="overflow-hidden rounded-3xl border border-panel-border bg-panel font-mono text-sm text-panel-foreground shadow-panel scheme-dark"
      >
        <ApiPanelTabs defaultValue="/me">
          <TabsList
            variant="line"
            aria-label="Endpoints"
            className="w-full justify-start border-b border-panel-border px-2.5 pt-2.5 pb-0 group-data-horizontal/tabs:h-auto"
          >
            {ENDPOINTS.map((endpoint) => (
              <TabsTrigger
                key={endpoint}
                value={endpoint}
                className="h-auto flex-none rounded-t-lg rounded-b-none px-3.5 py-2 font-normal text-panel-muted hover:text-panel-foreground data-active:text-panel-foreground dark:text-panel-muted dark:hover:text-panel-foreground dark:data-active:text-panel-foreground group-data-[variant=line]/tabs-list:data-active:bg-white/5 dark:group-data-[variant=line]/tabs-list:data-active:bg-white/5 after:bg-syntax-key group-data-horizontal/tabs:after:inset-x-2.5 group-data-horizontal/tabs:after:-bottom-px"
              >
                {endpoint}
              </TabsTrigger>
            ))}
          </TabsList>

          {ENDPOINTS.map((endpoint) => (
            <TabsContent
              key={endpoint}
              value={endpoint}
              className="outline-none"
            >
              <div className="flex items-center gap-2.5 p-3.5">
                <MethodBadge>GET</MethodBadge>
                <div className="min-w-0 flex-1 overflow-hidden rounded-lg border border-panel-border bg-white/5 px-3 py-2.25 whitespace-nowrap">
                  <span className="text-panel-muted">localhost:3000</span>
                  <TypedPath path={`/api${endpoint}`} />
                </div>
              </div>

              <div className="min-h-9.75 border-y border-panel-border px-3.5 py-2.5 text-[0.8rem] text-panel-muted">
                <ResponseStatus>
                  <span className="text-syntax-key">200 OK</span>
                  <span>{formatSize(responses[endpoint])}</span>
                </ResponseStatus>
              </div>

              <div className="code-lines h-75 overflow-auto py-4 lg:h-70">
                {toLines(responses[endpoint]).map((line, i) => (
                  <ResponseLine key={i} index={i}>
                    {line.map((token, j) => (
                      <span key={j} className={TOKEN_CLASS[token.kind]}>
                        {token.text}
                      </span>
                    ))}
                  </ResponseLine>
                ))}
              </div>
            </TabsContent>
          ))}
        </ApiPanelTabs>
      </div>

      <p className="mt-3 text-sm text-pretty text-muted-foreground">
        Switch endpoints to see each response. Same idea as the Postman
        collections I write for my APIs.
      </p>
    </div>
  );
}
