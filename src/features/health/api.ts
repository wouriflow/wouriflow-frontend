import { apiFetch } from '../../lib/http'

export interface ActuatorHealthResponse {
  status: 'UP' | 'DOWN' | 'OUT_OF_SERVICE' | 'UNKNOWN' | string
}

export function fetchBackendHealth(): Promise<ActuatorHealthResponse> {
  return apiFetch<ActuatorHealthResponse>('/actuator/health')
}
