export type Actor = "github" | "human" | "agent" | "system";
export type EventType =
  | "deploy"
  | "config"
  | "metrics"
  | "alerts"
  | "agent_actions"
  | "recovery";
export type Severity = "info" | "success" | "warning" | "error";
export type ConfidenceLevel = "low" | "medium" | "medium-high" | "high";
export type RiskLevel = "low" | "medium" | "high";
export type ReversibilityLevel = "high" | "medium" | "low";

export interface TimelineEvent {
  id: string;
  timestamp: string;
  actor: Actor;
  actorLabel?: string;
  service: string;
  title: string;
  description: string;
  type: EventType;
  severity: Severity;
  causal: boolean;
  metadata?: Record<string, string>;
}

export interface AgentObservation {
  id: string;
  text: string;
  evidenceType: string;
}

export interface AgentDiagnosis {
  observations: AgentObservation[];
  inference: string;
  confidence: ConfidenceLevel;
  confidenceNote: string;
  evidenceUsed: string[];
  limitations: string[];
  recommendedAction: string;
  riskLevel: RiskLevel;
  reversibility: ReversibilityLevel;
}

export interface AgentProposal {
  id: string;
  title: string;
  cliCommand: string;
  whatWillChange: string[];
  whatWontChange: string[];
  servicesAffected: string[];
  expectedOutcome: string;
  riskLevel: RiskLevel;
  reversibility: ReversibilityLevel;
  requiresApproval: boolean;
}

export interface CausalStep {
  id: string;
  label: string;
  kind: "cause" | "symptom" | "diagnosis" | "action" | "outcome";
  eventId: string;
}

export interface IncidentCluster {
  id: string;
  title: string;
  startTime: string;
  duration: string;
  affectedService: string;
  environment: string;
  suspectedCause: string;
  confidence: string;
  impact: string[];
  recovery: string;
  currentState: "active" | "recovered" | "investigating";
  causalSteps: CausalStep[];
}
