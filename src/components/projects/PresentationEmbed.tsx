import { Download, ExternalLink } from "lucide-react";

interface PresentationEmbedProps {
  title: string;
  fileUrl: string;
  downloadName: string;
  previewUrl: string;
}

export const PresentationEmbed = ({ title, fileUrl, previewUrl, downloadName }: PresentationEmbedProps) => {
  return (
    <div className="overflow-hidden border border-border/60 bg-card/40">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 px-4 py-3">
        <h3 className="font-display text-sm font-semibold text-foreground">{title}</h3>
        <div className="flex items-center gap-4 text-xs">
          <a href={fileUrl} download={downloadName} className="inline-flex items-center gap-1.5 text-primary hover:underline">
            <Download className="h-3.5 w-3.5" /> Download
          </a>
          <a href={previewUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground">
            <ExternalLink className="h-3.5 w-3.5" /> Open viewer
          </a>
        </div>
      </div>
      <div className="aspect-video bg-black">
        <iframe
          src={`${previewUrl}#toolbar=1&navpanes=0&view=FitH`}
          title={`${title} presentation preview`}
          className="h-full w-full"
          loading="lazy"
          allowFullScreen
        />
      </div>
    </div>
  );
};
