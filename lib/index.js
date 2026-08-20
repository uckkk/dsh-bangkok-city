import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "曼谷市";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "city_info",
    description: "返回 曼谷市（Bangkok）的undefined信息。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { name: "Bangkok（曼谷市）", country: "泰国", population_wan: "1053" } }))(args),
  }));
}

export { apply, inject, name };
