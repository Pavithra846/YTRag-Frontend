export interface AskRequest {
  question: string;
  documnet_id?: string | null;
}

export interface CreateChatResponse {
  chat_id?: string;
}

export interface UploadDocumentsResponse {
  chat_id: string;
  message: string;
  indexed_files: number | null;
}