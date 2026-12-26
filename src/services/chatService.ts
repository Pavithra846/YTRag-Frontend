import type {
  AskRequest,
  CreateChatResponse,
  UploadDocumentsResponse
} from "../types/api";
import { API_BASE_URL } from "../config";

export async function createChat(): Promise<CreateChatResponse> {
  const response = await fetch(`${API_BASE_URL}/chats`, {
    method: "POST"
  });

  if (!response.ok) {
    throw new Error("Failed to create chat");
  }

  return response.json();
}

export async function uploadDocuments(
  chatId: string,
  files: File[]
): Promise<UploadDocumentsResponse> {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append("files", file);
  });

  const response = await fetch(
    `${API_BASE_URL}/chats/${chatId}/documents`,
    {
      method: "POST",
      body: formData
    }
  );

  if (!response.ok) {
    throw new Error("Failed to upload documents");
  }

  return response.json();
}

export async function askQuestion(
  chatId: string,
  request: AskRequest
) {
  const response = await fetch(
    `${API_BASE_URL}/chats/${chatId}/ask`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(request)
    }
  );

  if (!response.ok) {
    throw new Error("Failed to get answer");
  }

  return response.json();
}