export type SystemMode = 'CALM' | 'ALERT' | 'INCIDENT' | 'EVIDENCE';

export type ConfidenceLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export type EscalationSource = 'MANUAL' | 'AUTO' | null;

export interface IncidentLog {
  startTime: string;
  confidence: ConfidenceLevel;
  trigger: string; // "Manual" or "Automatic"
  safetyConfirmationUsed: boolean;
  policeNotifiedTime: string;
  duration: string;
}
