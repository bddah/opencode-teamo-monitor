import { Rpc } from "@opencode/plugin/rpc"

// Wire format of a model row sent to the GUI.
export interface ModelWire {
  modelID: string
  name: string
  provider: string
  quality: number
  input: number | null
  output: number | null
  cacheIn: number | null
  cacheOut: number | null
  blended: number | null
  value: number | null
  discount: number | null
  context: string
  unit: string
  llm: boolean
  outputModalities: string[]
  tiered: boolean
  tiers: Array<{ thresholdTokens: number | null; inputMultiplier: number; outputMultiplier: number }>
}

export interface QualitySource {
  name: string
  url: string
}

const qualitySourceSchema = {
  type: "object",
  properties: { name: { type: "string" }, url: { type: "string" } },
  required: ["name", "url"],
  additionalProperties: false,
} as const

const snapshotOutput = {
  type: "object",
  properties: { at: { type: "number" }, prices: { type: "array" }, qualitySource: qualitySourceSchema, version: { type: "string" } },
  required: ["at", "prices"],
  additionalProperties: false,
} as const

const checkUpdateOutput = {
  type: "object",
  properties: {
    current: { type: "string" },
    latest: { type: "string" },
    updateAvailable: { type: "boolean" },
    url: { type: "string" },
    checkedAt: { type: "number" },
    error: { type: "string" },
  },
  required: ["current", "latest", "updateAvailable", "url", "checkedAt", "error"],
  additionalProperties: false,
} as const

export const TeamoRpc = Rpc.define({
  id: "teamo-monitor",
  methods: {
    // Return the most recent pricing snapshot without hitting the network.
    snapshot: {
      input: { type: "object", additionalProperties: false },
      output: snapshotOutput,
    },
    // Force a fresh fetch from teamorouter.com and store it as a new snapshot.
    refresh: {
      input: { type: "object", additionalProperties: false },
      output: snapshotOutput,
    },
    // Re-fetch the model list, add any new models to the quality map and store a snapshot.
    updateModels: {
      input: { type: "object", additionalProperties: false },
      output: {
        type: "object",
        properties: {
          added: { type: "number" },
          total: { type: "number" },
          at: { type: "number" },
        },
        required: ["added", "total", "at"],
        additionalProperties: false,
      },
    },
    // Models with context-tiered pricing (threshold + input/output multipliers).
    tieredPricing: {
      input: { type: "object", additionalProperties: false },
      output: snapshotOutput,
    },
    // Compare the installed plugin version with the version published in the GitHub repository.
    checkUpdate: {
      input: { type: "object", additionalProperties: false },
      output: checkUpdateOutput,
    },
  },
  events: {},
})
