import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Camera, Upload, X, CheckCircle } from 'lucide-react';
import { ImageData } from '../types';

interface ImageUploadProps {
  onImageUpload: (imageData: ImageData) => void;
  isProcessing: boolean;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageUpload, isProcessing }) => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      handleImageSelect(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    multiple: false,
    disabled: isProcessing
  });

  const handleImageSelect = (file: File) => {
    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file');
      return;
    }

    setError(null);
    setSelectedImage(file);
    
    // Create preview URL
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const handleCameraCapture = () => {
    // TODO: Implement camera capture
    alert('Camera capture coming soon!');
  };

  const handleUpload = async () => {
    if (!selectedImage) return;

    try {
      setUploadProgress(0);
      
      // Simulate upload progress
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(interval);
            return 90;
          }
          return prev + 10;
        });
      }, 100);

      // Create FormData
      const formData = new FormData();
      formData.append('file', selectedImage);
      formData.append('description', 'Uploaded via BrainMap AI');

      // Upload to backend
      const response = await fetch('/api/v1/images/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const result = await response.json();
      
      // Complete progress
      setUploadProgress(100);
      
      // Create ImageData object
      const imageData: ImageData = {
        id: result.image_id,
        filename: result.filename,
        url: result.preview_url || previewUrl!,
        content_type: result.content_type,
        size: result.size,
        uploaded_at: result.uploaded_at,
        description: 'Uploaded via BrainMap AI'
      };

      // Call parent callback
      onImageUpload(imageData);
      
      // Reset state
      setTimeout(() => {
        setSelectedImage(null);
        setPreviewUrl(null);
        setUploadProgress(0);
      }, 1000);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
      setUploadProgress(0);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    setError(null);
    setUploadProgress(0);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
  };

  return (
    <div className="card">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Upload Your Study Material
        </h2>
        <p className="text-gray-600">
          Take a photo or upload an image of your notes, textbook, or diagram
        </p>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
          <div className="flex items-center">
            <X className="h-5 w-5 text-red-500 mr-2" />
            <span className="text-red-700">{error}</span>
          </div>
        </div>
      )}

      {/* Image Preview */}
      {previewUrl && (
        <div className="mb-4">
          <div className="relative">
            <img
              src={previewUrl}
              alt="Preview"
              className="w-full h-48 object-cover rounded-xl border-2 border-gray-200 shadow-lg"
            />
            <button
              onClick={removeImage}
              className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1.5 transition-colors"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
          
          {/* Upload Progress */}
          {uploadProgress > 0 && (
            <div className="mt-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  {uploadProgress === 100 ? 'Upload Complete!' : 'Uploading...'}
                </span>
                <span className="text-sm text-gray-500">{uploadProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Upload Button */}
          <div className="mt-3 flex gap-2">
            <button
              onClick={handleUpload}
              disabled={isProcessing || uploadProgress > 0}
              className="btn-primary flex-1 flex items-center justify-center py-2"
            >
              {uploadProgress === 100 ? (
                <>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Success!
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4 mr-2" />
                  {isProcessing ? 'Processing...' : 'Upload & Analyze'}
                </>
              )}
            </button>
            
            <button
              onClick={removeImage}
              className="btn-outline px-4 py-2"
            >
              Remove
            </button>
          </div>
        </div>
      )}

      {/* Upload Area */}
      {!previewUrl && (
        <div className="space-y-3">
          {/* Drag & Drop Zone */}
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors cursor-pointer ${
              isDragActive
                ? 'border-blue-400 bg-blue-50'
                : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
            } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <input {...getInputProps()} />
            <Upload className="h-10 w-10 text-gray-400 mx-auto mb-3" />
            <p className="text-base font-medium text-gray-700 mb-1">
              {isDragActive ? 'Drop your image here' : 'Drag & drop an image here'}
            </p>
            <p className="text-gray-500 mb-2">
              or click to browse files
            </p>
            <p className="text-xs text-gray-400">
              Supports JPEG, PNG, WebP • Max 10MB
            </p>
          </div>

          {/* Camera Capture Button */}
          <button
            onClick={handleCameraCapture}
            disabled={isProcessing}
            className="w-full btn-secondary flex items-center justify-center py-2"
          >
            <Camera className="h-4 w-4 mr-2" />
            Take Photo with Camera
          </button>

          {/* Supported Formats */}
          <div className="text-center">
            <p className="text-xs text-gray-500">
              Perfect for: handwritten notes, textbook pages, diagrams, equations
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;

