import { Button } from "@/components/ui/button";
import { Camera, RefreshCw, RotateCcw, Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import { useCamera } from "../camera/useCamera";

interface ImageUploadProps {
  value?: string;
  onChange: (dataUrl: string | undefined) => void;
  label?: string;
}

export function ImageUpload({
  value,
  onChange,
  label = "Attach Image",
}: ImageUploadProps) {
  const [mode, setMode] = useState<"idle" | "camera" | "preview">("idle");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const camera = useCamera({ facingMode: "environment" });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      onChange(result);
      setMode("preview");
    };
    reader.readAsDataURL(file);
  };

  const handleStartCamera = async () => {
    setMode("camera");
    await camera.startCamera();
  };

  const handleCapture = async () => {
    const file = await camera.capturePhoto();
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const result = ev.target?.result as string;
        onChange(result);
        camera.stopCamera();
        setMode("preview");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClear = () => {
    onChange(undefined);
    setMode("idle");
    camera.stopCamera();
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  if (mode === "camera") {
    return (
      <div className="relative rounded-xl overflow-hidden border border-border bg-black">
        <video
          ref={camera.videoRef}
          autoPlay
          playsInline
          muted
          className="w-full aspect-video object-cover"
        />
        <canvas ref={camera.canvasRef} className="hidden" />
        {camera.error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/90 gap-3">
            <p className="text-destructive text-sm">{camera.error.message}</p>
            <Button size="sm" variant="outline" onClick={camera.retry}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry
            </Button>
          </div>
        )}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3">
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              camera.stopCamera();
              setMode("idle");
            }}
            className="bg-background/80 backdrop-blur"
          >
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={handleCapture}
            disabled={!camera.isActive || camera.isLoading}
            className="bg-primary text-primary-foreground"
          >
            <Camera className="h-4 w-4 mr-2" />
            Capture
          </Button>
          {camera.isSupported && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => camera.switchCamera()}
              className="bg-background/80 backdrop-blur"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    );
  }

  if (value && mode === "preview") {
    return (
      <div className="relative rounded-xl overflow-hidden border border-border">
        <img
          src={value}
          alt="Attached"
          className="w-full max-h-48 object-contain bg-black"
        />
        <Button
          size="icon"
          variant="destructive"
          className="absolute top-2 right-2 h-7 w-7"
          onClick={handleClear}
        >
          <X className="h-3 w-3" />
        </Button>
      </div>
    );
  }

  return (
    <div className="flex gap-2 items-center">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => fileInputRef.current?.click()}
        className="flex-1 border-border/60 text-muted-foreground hover:text-foreground"
      >
        <Upload className="h-4 w-4 mr-2" />
        {label}
      </Button>
      {camera.isSupported !== false && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleStartCamera}
          className="border-border/60 text-muted-foreground hover:text-foreground"
        >
          <Camera className="h-4 w-4 mr-2" />
          Scan
        </Button>
      )}
    </div>
  );
}
