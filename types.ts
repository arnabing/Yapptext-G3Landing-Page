export interface TranscriptResult {
  transcript: string;
  summary: string;
  actionItems: string[];
}

export interface AudioState {
  isRecording: boolean;
  audioBlob: Blob | null;
  duration: number;
}
