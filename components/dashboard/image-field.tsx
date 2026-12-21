"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";

type ImageFieldProps = {
  savedUrl?: string | null;
  error?: string;
};

export function ImageField({ savedUrl, error }: ImageFieldProps) {
  const [preview, setPreview] = useState(savedUrl ?? "");
  const inputRef = useRef<HTMLInputElement>(null);

  function showPreview(next: string) {
    if (preview.startsWith("blob:")) URL.revokeObjectURL(preview);
    setPreview(next);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    showPreview(file ? URL.createObjectURL(file) : (savedUrl ?? ""));
  }

  function handleRemove() {
    if (inputRef.current) inputRef.current.value = "";
    showPreview("");
  }

  return (
    <Field className="gap-1.5">
      <FieldLabel htmlFor="image" className="text-[0.95rem]">
        Screenshot (optional)
      </FieldLabel>
      {preview ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={preview}
          alt="Screenshot preview"
          className="mb-1.5 aspect-16/10.5 max-w-md rounded-3xl border border-border bg-card object-cover object-top"
        />
      ) : null}
      <input
        ref={inputRef}
        id="image"
        name="image"
        type="file"
        accept="image/*"
        onChange={handleChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "image-error" : undefined}
        className="cursor-pointer rounded-lg border border-input bg-card p-2 text-sm text-muted-foreground transition-colors outline-none file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1.5 file:font-medium file:text-secondary-foreground hover:border-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-secondary aria-invalid:border-destructive"
      />
      <input
        type="hidden"
        name="imageUrl"
        value={preview.startsWith("blob:") ? "" : preview}
      />
      {preview ? (
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={handleRemove}
          className="mt-1 w-fit!"
        >
          Remove screenshot
        </Button>
      ) : null}
      <FieldError id="image-error">{error}</FieldError>
    </Field>
  );
}
