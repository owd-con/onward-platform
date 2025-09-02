// services/uploader/api.ts
import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export type PresignResponse = {
  upload_url: string;
  download_url: string;
  expires_in: number;
};

export type PresignRequest = {
  filename: string;
  mime_type: string;
  namespace: string;
};

type WrappedResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

// PUT args
type UploadArgs = {
  uploadUrl: string;
  file: File | Blob;
  contentType?: string; // must match presign
  onProgress?: (pct: number) => void;
  signal?: AbortSignal;
};

export const uploaderApi = createApi({
  reducerPath: "uploaderApi",
  baseQuery,
  endpoints: (builder) => ({
    getPresign: builder.mutation<PresignResponse, PresignRequest>({
      query: (body) => ({
        url: `/uploader/presign`,
        method: "POST",
        body,
      }),
      // 👇 unwrap the backend envelope { success, message, data }
      transformResponse: (resp: WrappedResponse<PresignResponse>) => resp.data,
    }),

    uploadToUrl: builder.mutation<{ ok: true; etag?: string }, UploadArgs>({
      async queryFn(args) {
        const { uploadUrl, file, contentType, onProgress, signal } = args;

        try {
          // Guard: ensure absolute URL
          if (!/^https?:\/\//i.test(uploadUrl)) {
            throw new Error(`Invalid uploadUrl: ${uploadUrl}`);
          }

          const result = await new Promise<{ ok: true; etag?: string }>(
            (resolve, reject) => {
              const xhr = new XMLHttpRequest();
              xhr.open("PUT", uploadUrl, true);

              // MUST match Content-Type used when presigning
              xhr.setRequestHeader(
                "Content-Type",
                contentType || "application/octet-stream"
              );

              // Do NOT send x-amz-acl (backend no longer signs ACL)
              // xhr.setRequestHeader("x-amz-acl", "public-read");

              xhr.upload.onprogress = (e) => {
                if (onProgress && e.lengthComputable) {
                  onProgress(Math.round((e.loaded / e.total) * 100));
                }
              };

              xhr.onload = () => {
                if (xhr.status === 200 || xhr.status === 204) {
                  const etag = xhr.getResponseHeader("ETag") || undefined;
                  resolve({ ok: true, etag });
                } else {
                  reject(
                    new Error(
                      `Upload failed ${xhr.status}: ${xhr.responseText}`
                    )
                  );
                }
              };

              xhr.onerror = () =>
                reject(new Error("Network error during upload"));
              xhr.onabort = () => reject(new Error("Upload aborted"));

              if (signal) {
                if (signal.aborted) xhr.abort();
                else
                  signal.addEventListener("abort", () => xhr.abort(), {
                    once: true,
                  });
              }

              xhr.send(file);
            }
          );

          return { data: result };
        } catch (error: any) {
          return {
            error: {
              status: "CUSTOM_ERROR",
              error: error?.message || "Upload failed",
            },
          };
        }
      },
    }),
  }),
});

export const { useGetPresignMutation, useUploadToUrlMutation } = uploaderApi;
