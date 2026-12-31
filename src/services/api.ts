import type {
  AnalysisMeta,
  AnalysisResult,
  ApiErrorInfo,
  BriefMeta,
  HealthStatus,
  ProjectBrief,
} from '../types/briefready';

export class BriefReadyApiError extends Error {
  code: ApiErrorInfo['code'];
  status: number;

  constructor(code: ApiErrorInfo['code'], message: string, status = 500) {
    super(message);
    this.name = 'BriefReadyApiError';
    this.code = code;
    this.status = status;
  }
}

async function parseJsonSafe<T>(response: Response): Promise<T | null> {
  try {
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

export async function checkApiHealth(): Promise<HealthStatus | null> {
  try {
    const res = await fetch('/api/health', {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    return await parseJsonSafe<HealthStatus>(res);
  } catch {
    return null;
  }
}

export async function analyzeRequestApi(
  requestText: string
): Promise<{ analysis: AnalysisResult; meta: AnalysisMeta }> {
  let res: Response;
  try {
    res = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requestText }),
    });
  } catch {
    throw new BriefReadyApiError(
      'NETWORK_ERROR',
      'Unable to reach the BriefReady backend server. Make sure the server is running and check your network connection.',
      0
    );
  }

  const data = await parseJsonSafe<{
    analysis?: AnalysisResult;
    meta?: AnalysisMeta;
    error?: ApiErrorInfo;
  }>(res);

  if (!res.ok || !data?.analysis || !data?.meta) {
    const code = data?.error?.code || 'API_ERROR';
    const message =
      data?.error?.message ||
      'The server returned an unexpected response while analysing your request. Please try again.';
    throw new BriefReadyApiError(code, message, res.status);
  }

  return { analysis: data.analysis, meta: data.meta };
}

export async function generateBriefApi(
  originalRequest: string,
  analysis: AnalysisResult
): Promise<{ brief: ProjectBrief; meta: BriefMeta }> {
  let res: Response;
  try {
    res = await fetch('/api/brief', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ originalRequest, analysis }),
    });
  } catch {
    throw new BriefReadyApiError(
      'NETWORK_ERROR',
      'Unable to reach the BriefReady backend server. Please check your connection and try again.',
      0
    );
  }

  const data = await parseJsonSafe<{
    brief?: ProjectBrief;
    meta?: BriefMeta;
    error?: ApiErrorInfo;
  }>(res);

  if (!res.ok || !data?.brief || !data?.meta) {
    const code = data?.error?.code || 'API_ERROR';
    const message =
      data?.error?.message ||
      'The server returned an unexpected response while generating the project brief. Please try again.';
    throw new BriefReadyApiError(code, message, res.status);
  }

  return { brief: data.brief, meta: data.meta };
}
