/**
 * VoiceBridge Shared Types
 *
 * This package contains TypeScript types shared between the frontend and backend.
 * The backend uses Pydantic models which should be kept in sync with these types.
 */

// ============================================
// Core Enums
// ============================================

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type StudioStep = 'ingest' | 'verify' | 'agent' | 'deploy';

export type DeployTab = 'chat' | 'microservice';

export type SdkLanguage = 'curl' | 'python' | 'ts';

export type ExecutionMode = 'simulated' | 'live';

export type ValidationStatus = 'pending' | 'success' | 'failure' | 'warning';

export type AgentTone = 'Empathetic & Concise' | 'Formal Enterprise' | 'Friendly & Proactive' | 'Technical Specialist';

export type ApiSpecFormat = 'openapi_yaml' | 'soapui_xml';

// ============================================
// Organization & Agent Types
// ============================================

export interface OrganizationProfile {
  name: string;
  slug: string;
  email: string;
  env: string;
}

export interface AgentGuardrails {
  confirmWrites: boolean;
  redactPii: boolean;
  strictGrounding: boolean;
  maxCalls: number;
  blockedTopics: string[];
  fallbackMsg: string;
}

export interface AgentConfig {
  name: string;
  tone: AgentTone;
  role: string;
  companyContext: string;
  boundToolIds: string[];
  guardrails: AgentGuardrails;
  apiKey: string;
}

// ============================================
// API Specification Types
// ============================================

export interface ApiParameter {
  name: string;
  in: 'path' | 'query' | 'header' | 'cookie';
  required: boolean;
  type: string;
  example: string | number | boolean;
  description?: string;
}

export interface SpecMetadata {
  title: string;
  version: string;
  description: string;
  baseUrl: string;
}

// ============================================
// Endpoint & Skill Card Types
// ============================================

export interface EndpointTestResult {
  status: number;
  latencyMs: number;
  url: string;
  mode: ExecutionMode;
  responseJson: Record<string, unknown>;
  checkedAt: string;
}

export interface ResponseAnalysis {
  fields: string[];
  capabilities: string[];
  hasPii: boolean;
  isMutating: boolean;
  piiFields: string[];
}

export interface ToolConfig {
  name: string;
  docstring: string;
  approved: boolean;
}

export interface IngestedEndpoint {
  id: string;
  method: HttpMethod;
  path: string;
  summary: string;
  operationId: string;
  params: ApiParameter[];
  paramValues: Record<string, string>;
  requestBodyText: string;
  tested: boolean;
  testResult: EndpointTestResult | null;
  analysis: ResponseAnalysis | null;
  toolConfig: ToolConfig;
}

// API Spec from backend
export interface ApiSpec {
  id: number;
  name: string;
  format: ApiSpecFormat;
  baseUrl: string | null;
  content: string;
  parsedSpec: Record<string, unknown> | null;
  createdAt: string;
  updatedAt: string;
}

// Skill Card from backend
export interface SkillCard {
  id: number;
  apiSpecId: number;
  path: string;
  method: string;
  operationId: string | null;
  summary: string | null;
  description: string | null;
  parameters: Record<string, unknown> | null;
  requestBody: Record<string, unknown> | null;
  responses: Record<string, unknown> | null;
  tags: string[] | null;
  validationStatus: ValidationStatus;
  validationDetails: Record<string, unknown> | null;
  createdAt: string;
  updatedAt: string;
}

// Validation Report from backend
export interface ValidationReport {
  id: number;
  apiSpecId: number;
  overallStatus: ValidationStatus;
  successPoints: string[] | null;
  failurePoints: string[] | null;
  warnings: string[] | null;
  createdAt: string;
  validatedAt: string | null;
}

// Agent Tool from backend
export interface AgentTool {
  id: number;
  skillCardId: number;
  toolName: string;
  toolDescription: string;
  endpointPath: string;
  httpMethod: string;
  baseUrl: string;
  parametersSchema: Record<string, unknown> | null;
  requestSchema: Record<string, unknown> | null;
  responseSchema: Record<string, unknown> | null;
  isActive: boolean;
  createdAt: string;
  lastUsedAt: string | null;
  usageCount: number;
}

// ============================================
// Agent Runtime Types
// ============================================

export interface ToolTrace {
  toolName: string;
  method: HttpMethod;
  path: string;
  args: Record<string, unknown>;
  latencyMs: number;
  status: number;
  guardrailChecks: string[];
  redactedApplied: boolean;
  responsePayload: Record<string, unknown>;
}

export interface PendingConfirmation {
  id: string;
  endpointId: string;
  toolName: string;
  method: HttpMethod;
  path: string;
  args: Record<string, unknown>;
  originalPrompt: string;
  resolved?: 'approved' | 'declined';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  trace?: ToolTrace;
  pendingConfirmation?: PendingConfirmation;
  guardrailBlocked?: {
    reason: string;
    matchedTopic: string;
  };
}

export interface MicroserviceResponse {
  request_id: string;
  organization: string;
  agent: {
    name: string;
    tone: string;
  };
  status: 'completed' | 'requires_confirmation' | 'blocked_by_guardrail' | 'no_tool_matched';
  reply: string;
  guardrails_evaluated: {
    confirm_writes: boolean;
    redact_pii: boolean;
    strict_grounding: boolean;
    blocked_topics_checked: number;
  };
  tool_trace: ToolTrace | null;
  pending_confirmation?: PendingConfirmation;
  latency_ms: number;
}

// ============================================
// API Request/Response Types
// ============================================

export interface CreateApiSpecRequest {
  name: string;
  format: ApiSpecFormat;
  content: string;
  base_url?: string;
}

export interface CreateApiSpecResponse {
  id: number;
  name: string;
  format: string;
  base_url: string | null;
  created_at: string;
}

export interface GenerateSkillCardsRequest {
  // No additional params needed - uses spec_id from path
}

export interface ValidateSpecRequest {
  base_url?: string;
}

export interface RegisterToolsRequest {
  base_url?: string;
}

export interface QueryAgentRequest {
  query: string;
  api_spec_id: number;
  thread_id?: string;
}

export interface QueryAgentResponse {
  response: string;
  tools_used: string[];
}

// ============================================
// Microservice Types
// ============================================

export interface MicroserviceInvokeRequest {
  session_id: string;
  input: string;
  channel: 'api' | 'websocket';
}

export interface MicroserviceInvokeResponse {
  request_id: string;
  organization: string;
  agent: {
    name: string;
    tone: string;
  };
  status: 'completed' | 'requires_confirmation' | 'blocked_by_guardrail' | 'no_tool_matched';
  reply: string;
  guardrails_evaluated: {
    confirm_writes: boolean;
    redact_pii: boolean;
    strict_grounding: boolean;
    blocked_topics_checked: number;
  };
  tool_trace: ToolTrace | null;
  pending_confirmation?: PendingConfirmation;
  latency_ms: number;
}

// ============================================
// WebSocket Types
// ============================================

export interface WSClientMessage {
  type: 'invoke' | 'confirm' | 'cancel';
  payload: {
    session_id: string;
    input?: string;
    confirmation_id?: string;
    approved?: boolean;
  };
}

export interface WSServerMessage {
  type: 'response' | 'confirmation_required' | 'error' | 'status';
  payload: MicroserviceInvokeResponse | PendingConfirmation | { message: string } | { status: string };
}

// ============================================
// Utility Types
// ============================================

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

export type OptionalFields<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

// ============================================
// Sample Spec Types (for frontend)
// ============================================

export type SampleSpecKey = 'ecommerce' | 'fintech' | 'healthcare';

export interface SampleSpecEntry {
  key: SampleSpecKey;
  label: string;
  domain: string;
  yaml: string;
}