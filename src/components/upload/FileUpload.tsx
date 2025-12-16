import { useState, useCallback } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Upload, FileSpreadsheet, X, CheckCircle, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface FileUploadProps {
  onUpload: (file: File) => Promise<void>;
  acceptedTypes?: string[];
}

export function FileUpload({ 
  onUpload, 
  acceptedTypes = ['.csv', '.xlsx', '.xls'] 
}: FileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const { toast } = useToast();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const validateFile = (file: File): boolean => {
    const extension = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!acceptedTypes.includes(extension)) {
      toast({
        title: 'Invalid file type',
        description: `Please upload a ${acceptedTypes.join(' or ')} file.`,
        variant: 'destructive',
      });
      return false;
    }
    return true;
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && validateFile(droppedFile)) {
      setFile(droppedFile);
      setUploadStatus('idle');
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && validateFile(selectedFile)) {
      setFile(selectedFile);
      setUploadStatus('idle');
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => Math.min(prev + 10, 90));
    }, 200);

    try {
      await onUpload(file);
      clearInterval(progressInterval);
      setUploadProgress(100);
      setUploadStatus('success');
      toast({
        title: 'Upload successful',
        description: 'Your inventory data has been uploaded and is being processed.',
      });
    } catch (error) {
      clearInterval(progressInterval);
      setUploadStatus('error');
      toast({
        title: 'Upload failed',
        description: 'There was an error uploading your file. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    setUploadStatus('idle');
    setUploadProgress(0);
  };

  return (
    <div className="space-y-4">
      <Card
        className={cn(
          "border-2 border-dashed transition-colors",
          isDragOver && "border-primary bg-primary/5",
          !file && "cursor-pointer"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <CardContent className="flex flex-col items-center justify-center py-12">
          {!file ? (
            <>
              <div className="p-4 rounded-full bg-muted mb-4">
                <Upload className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-lg font-medium mb-1">Drop your file here</p>
              <p className="text-sm text-muted-foreground mb-4">
                or click to browse
              </p>
              <input
                type="file"
                accept={acceptedTypes.join(',')}
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload">
                <Button variant="outline" asChild>
                  <span>Select File</span>
                </Button>
              </label>
              <p className="text-xs text-muted-foreground mt-4">
                Supported formats: CSV, Excel (.xlsx, .xls)
              </p>
            </>
          ) : (
            <div className="w-full max-w-md space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                <FileSpreadsheet className="h-10 w-10 text-primary shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{file.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                </div>
                {uploadStatus === 'success' && (
                  <CheckCircle className="h-5 w-5 text-success shrink-0" />
                )}
                {uploadStatus === 'error' && (
                  <AlertCircle className="h-5 w-5 text-destructive shrink-0" />
                )}
                {uploadStatus === 'idle' && !isUploading && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="shrink-0"
                    onClick={handleRemoveFile}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>

              {isUploading && (
                <div className="space-y-2">
                  <Progress value={uploadProgress} className="h-2" />
                  <p className="text-sm text-center text-muted-foreground">
                    Uploading... {uploadProgress}%
                  </p>
                </div>
              )}

              {uploadStatus === 'idle' && !isUploading && (
                <Button 
                  className="w-full" 
                  onClick={handleUpload}
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Upload & Process
                </Button>
              )}

              {uploadStatus === 'success' && (
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={handleRemoveFile}
                >
                  Upload Another File
                </Button>
              )}

              {uploadStatus === 'error' && (
                <Button 
                  className="w-full"
                  onClick={handleUpload}
                >
                  Retry Upload
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
