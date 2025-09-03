import { Button, FileInput } from "@/components";
import { usePresignedUploader } from "@/services/uploader/hooks";
import { useMemo, useState } from "react";

type UploaderSingleProps = {
  label: string;
  namespace: string; // e.g. "avatar", "logo", "docs"
  hint?: string;
  accept?: string; // default: "image/*"
  initialUrl?: string | null; // preload existing value
  onChange?: (url: string | null) => void; // notify parent
  buildFilename?: () => string; // optional: custom filename generator
  hidden?: boolean; // default true: show avatar circle at left
};

export function UploaderSingle({
  label,
  namespace,
  hint,
  accept = "image/*",
  initialUrl = null,
  onChange,
  buildFilename,
  hidden = false,
}: UploaderSingleProps) {
  const { upload, progress, isUploading, error } =
    usePresignedUploader(namespace);
  const [item, setItem] = useState<{
    url: string;
    name: string;
    size?: number;
  } | null>(
    initialUrl ? { url: initialUrl, name: fileNameFromUrl(initialUrl) } : null
  );

  const hints = useMemo(
    () => (isUploading ? `Uploading… ${progress}%` : hint),
    [isUploading, progress]
  );

  function fileNameFromUrl(u: string) {
    try {
      const p = new URL(u).pathname;
      return decodeURIComponent(p.substring(p.lastIndexOf("/") + 1));
    } catch {
      return u.split("/").pop() || "";
    }
  }

  function handleFilename(file: File) {
    if (buildFilename) {
      const ext = file.name.split(".").pop() || "";
      return `${buildFilename()}.${ext}`;
    }

    return file.name;
  }

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const customName = handleFilename(file);
      const { downloadUrl } = await upload(file, customName); // hook supports custom filename

      // its just for the lists
      const next = { url: downloadUrl, name: file.name, size: file.size };
      setItem(next);
      onChange?.(downloadUrl);
    } catch {
      // error surfaced below
    } finally {
      // reset the input so the same file can be re-selected if needed
      e.currentTarget.value = "";
    }
  };

  const handleRemove = () => {
    setItem(null);
    onChange?.(null);
  };

  if (hidden) return null;

  return (
    <div className='space-y-3'>
      <FileInput
        label={label}
        accept={accept}
        hint={hints}
        onChange={handleChange}
        size='md'
        // If you want to prevent picking while a file exists, add: disabled={!!item && !isUploading}
      />

      {/* Progress bar */}
      {isUploading && (
        <div className='w-full bg-base-200 rounded'>
          <div
            className='bg-primary h-2 rounded'
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Error */}
      {error && <div className='text-error text-sm'>{error}</div>}

      {/* Single-file list with remove */}
      {item && (
        <div className='border border-base-300 rounded-lg p-3 text-xs flex items-center justify-between gap-3'>
          <div className='min-w-0'>
            <a
              className='link break-all truncate'
              href={item.url}
              target='_blank'
              rel='noreferrer'
              title={item.name}
            >
              {item.name}
            </a>
            {typeof item.size === "number" && (
              <div className='text-xs text-base-content/60'>
                {(item.size / 1024).toFixed(1)} KB
              </div>
            )}
          </div>
          <Button
            size='xs'
            variant='error'
            styleType='outline'
            shape='circle'
            onClick={handleRemove}
          >
            x
          </Button>
        </div>
      )}
    </div>
  );
}
