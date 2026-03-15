#!/usr/bin/env node
#!/usr/bin/env node

// src/index.ts
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
var server = new Server(
  { name: "striderlabs-mcp-zoom", version: "1.0.0" },
  { capabilities: { tools: {} } }
);
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    { name: "zoom_status", description: "Check Zoom login status", inputSchema: { type: "object", properties: {} } },
    { name: "zoom_login", description: "Open Zoom login page for authentication", inputSchema: { type: "object", properties: {} } },
    { name: "zoom_confirm_login", description: "Confirm and save Zoom session", inputSchema: { type: "object", properties: {} } },
    { name: "zoom_logout", description: "Clear Zoom session", inputSchema: { type: "object", properties: {} } },
    { name: "zoom_list_meetings", description: "List upcoming scheduled meetings", inputSchema: { type: "object", properties: { type: { type: "string", enum: ["scheduled", "live", "upcoming"], default: "upcoming" }, limit: { type: "number", default: 20 } } } },
    { name: "zoom_schedule_meeting", description: "Schedule a new Zoom meeting", inputSchema: { type: "object", required: ["topic", "start_time", "duration"], properties: { topic: { type: "string" }, start_time: { type: "string", description: "ISO 8601 datetime" }, duration: { type: "number", description: "Duration in minutes" }, agenda: { type: "string" }, password: { type: "string" }, waiting_room: { type: "boolean", default: true }, auto_recording: { type: "string", enum: ["none", "local", "cloud"], default: "none" } } } },
    { name: "zoom_get_meeting", description: "Get details of a specific meeting", inputSchema: { type: "object", required: ["meeting_id"], properties: { meeting_id: { type: "string" } } } },
    { name: "zoom_delete_meeting", description: "Delete/cancel a scheduled meeting. Requires confirm=true.", inputSchema: { type: "object", required: ["meeting_id", "confirm"], properties: { meeting_id: { type: "string" }, confirm: { type: "boolean" } } } },
    { name: "zoom_update_meeting", description: "Update meeting details", inputSchema: { type: "object", required: ["meeting_id"], properties: { meeting_id: { type: "string" }, topic: { type: "string" }, start_time: { type: "string" }, duration: { type: "number" } } } },
    { name: "zoom_list_recordings", description: "List cloud recordings", inputSchema: { type: "object", properties: { start_date: { type: "string" }, end_date: { type: "string" }, limit: { type: "number", default: 20 } } } },
    { name: "zoom_get_recording", description: "Get recording details and download links", inputSchema: { type: "object", required: ["meeting_id"], properties: { meeting_id: { type: "string" } } } },
    { name: "zoom_delete_recording", description: "Delete a cloud recording. Requires confirm=true.", inputSchema: { type: "object", required: ["meeting_id", "confirm"], properties: { meeting_id: { type: "string" }, confirm: { type: "boolean" } } } },
    { name: "zoom_get_settings", description: "Get user's Zoom settings", inputSchema: { type: "object", properties: {} } }
  ]
}));
server.setRequestHandler(CallToolRequestSchema, async (req) => {
  const { name } = req.params;
  return { content: [{ type: "text", text: JSON.stringify({ success: false, error: `${name}: Not implemented. Zoom API integration pending.` }) }] };
});
var transport = new StdioServerTransport();
await server.connect(transport);
