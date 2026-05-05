interface PipelineItem {
  status: PipelineStatus;
  endpointURL: string;
}

export type Pipeline = Record<string, PipelineItem>;

export type PipelineStatus = 'idle' | 'pending' | 'success' | 'failed';
