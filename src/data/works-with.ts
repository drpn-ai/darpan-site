// Everything Darpan reads, grouped the way a buyer thinks about their stack.
export const SYSTEM_GROUPS: ReadonlyArray<{
  kind: string
  systems: readonly string[]
}> = [
  {
    kind: 'Storefronts',
    systems: [
      'Shopify',
      'Shopify POS',
      'BigCommerce',
      'Salesforce Commerce Cloud',
      'Adobe Commerce',
      'WooCommerce',
    ],
  },
  {
    kind: 'Order management',
    systems: [
      'HotWax Commerce',
      'Manhattan Active Omni',
      'Fluent Commerce',
      'IBM Sterling',
    ],
  },
  {
    kind: 'ERPs',
    systems: [
      'NetSuite',
      'Microsoft Dynamics 365',
      'SAP S/4HANA',
      'Acumatica',
      'Sage Intacct',
    ],
  },
  {
    kind: 'Payments and returns',
    systems: ['Stripe', 'Adyen', 'PayPal', 'Loop Returns', 'Narvar'],
  },
  {
    kind: 'Warehouses and shipping',
    systems: ['ShipBob', 'ShipStation', 'Extensiv'],
  },
  {
    kind: 'Databases and files',
    systems: [
      'MySQL',
      'PostgreSQL',
      'IBM Db2',
      'Snowflake',
      'BigQuery',
      'CSV and JSON over SFTP',
    ],
  },
]

// The AI assistants that use Darpan through its CLI and MCP server, on the
// person's own computer: signed in as them, with their permissions.
export const AI_CLIENTS = ['Claude Code', 'Codex', 'Gemini CLI', 'Cursor', 'Any MCP assistant'] as const

// How each assistant adds Darpan's MCP server (`darpan mcp`, stdio) after
// `darpan login`. Claude Code's line is the one in our own docs; any other
// assistant takes the server in its MCP config.
export const AI_SETUP: Record<(typeof AI_CLIENTS)[number], { line: string; prompt: '$' | '' }> = {
  'Claude Code': { prompt: '$', line: 'claude mcp add --scope user darpan -- darpan mcp' },
  Codex: { prompt: '$', line: 'codex mcp add darpan -- darpan mcp' },
  'Gemini CLI': { prompt: '$', line: 'gemini mcp add --scope user darpan darpan mcp' },
  Cursor: {
    prompt: '$',
    line: `cursor --add-mcp '{"name":"darpan","command":"darpan","args":["mcp"]}'`,
  },
  'Any MCP assistant': {
    prompt: '',
    line: '"darpan": {"command": "darpan", "args": ["mcp"]}',
  },
}
