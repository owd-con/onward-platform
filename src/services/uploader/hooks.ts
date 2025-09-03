// services/uploader/hooks.ts
import { useCallback, useRef, useState } from "react";
import { useGetPresignMutation, useUploadToUrlMutation } from "./api";

type UploadOutcome = {
  downloadUrl: string;
  expiresIn: number;
  etag?: string;
};

export const usePresignedUploader = (namespace = "uploads") => {
  const [getPresign] = useGetPresignMutation();
  const [uploadToUrl] = useUploadToUrlMutation();

  const [progress, setProgress] = useState(0);
  const [isUploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const upload = useCallback(
    async (file: File, fixedName: string): Promise<UploadOutcome> => {
      setError(null);
      setProgress(0);
      setUploading(true);
      abortRef.current = new AbortController();

      try {
        // presign now returns { upload_url, download_url, ... } directly
        const presign = await getPresign({
          namespace,
          filename: fixedName,
          mime_type: file.type || "application/octet-stream",
        }).unwrap();

        const res = await uploadToUrl({
          uploadUrl: presign.upload_url,
          file,
          contentType: file.type || "application/octet-stream",
          onProgress: setProgress,
          signal: abortRef.current.signal,
        }).unwrap();

        return {
          downloadUrl: presign.download_url,
          expiresIn: presign.expires_in,
          etag: res.etag,
        };
      } catch (e: any) {
        setError(e?.message ?? "Upload failed");
        throw e;
      } finally {
        setUploading(false);
        abortRef.current = null;
      }
    },
    [getPresign, uploadToUrl, namespace]
  );

  const cancel = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  return { upload, cancel, progress, isUploading, error };
};
