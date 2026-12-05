'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Camera, RefreshCw, Check, X, AlertCircle, FlipHorizontal } from 'lucide-react';
import { captureVideoFrame } from '@/lib/imageOptimizer';

interface CameraCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCapture: (dataUrl: string) => void;
}

export default function CameraCaptureModal({
  isOpen,
  onClose,
  onCapture,
}: CameraCaptureModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isLoadingCamera, setIsLoadingCamera] = useState(false);

  // Stop active stream helper
  const stopStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  // Start camera stream
  const startCamera = async (mode: 'environment' | 'user') => {
    stopStream();
    setCameraError(null);
    setIsLoadingCamera(true);

    try {
      // First try with specific facing mode
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: mode },
            width: { ideal: 1920 },
            height: { ideal: 1080 },
          },
          audio: false,
        });
      } catch (err) {
        // Fallback to any available video device
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });
      }

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err: any) {
      console.error('Camera access error:', err);
      setCameraError(
        'Unable to access camera. Please allow camera permissions in your browser, or use the "Upload Photo" / "Mobile Camera Snap" button.'
      );
    } finally {
      setIsLoadingCamera(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      setCapturedPhoto(null);
      startCamera(facingMode);
    } else {
      stopStream();
    }

    return () => {
      stopStream();
    };
  }, [isOpen, facingMode]);

  const handleTakeSnapshot = () => {
    if (!videoRef.current) return;
    const photoDataUrl = captureVideoFrame(videoRef.current, 1200, 0.85);
    if (photoDataUrl) {
      setCapturedPhoto(photoDataUrl);
      stopStream();
    }
  };

  const handleRetake = () => {
    setCapturedPhoto(null);
    startCamera(facingMode);
  };

  const handleAcceptPhoto = () => {
    if (capturedPhoto) {
      onCapture(capturedPhoto);
      onClose();
    }
  };

  const handleFlipCamera = () => {
    const nextMode = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(nextMode);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-200 flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-50 text-[#c8102e] flex items-center justify-center">
              <Camera className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-gray-900 leading-tight">
                Product Camera Capture
              </h3>
              <p className="text-[11px] text-gray-500">
                Snap photos of chappals &amp; accessories directly
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Viewfinder Viewport */}
        <div className="relative bg-black flex-1 min-h-[320px] sm:min-h-[380px] flex items-center justify-center overflow-hidden">
          {cameraError ? (
            <div className="p-6 text-center text-white space-y-3 max-w-sm">
              <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
              <p className="text-xs leading-relaxed text-gray-300">{cameraError}</p>
              <button
                type="button"
                onClick={() => startCamera(facingMode)}
                className="py-2 px-4 bg-[#c8102e] text-white text-xs font-bold rounded-xl"
              >
                Retry Camera
              </button>
            </div>
          ) : capturedPhoto ? (
            // Preview Frozen Photo
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={capturedPhoto}
                alt="Captured product"
                className="max-h-[380px] w-full object-contain"
              />
              <div className="absolute top-3 left-3 bg-emerald-600/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-xs flex items-center gap-1">
                <Check className="w-3 h-3" />
                <span>Photo Captured</span>
              </div>
            </div>
          ) : (
            // Live Video Feed
            <div className="relative w-full h-full flex items-center justify-center">
              {isLoadingCamera && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/60 z-10 text-white text-xs gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-[#c8102e]" />
                  <span>Starting camera...</span>
                </div>
              )}
              <video
                ref={videoRef}
                playsInline
                autoPlay
                muted
                className="w-full h-full object-cover max-h-[380px]"
              />

              {/* Viewfinder grid lines */}
              <div className="absolute inset-8 border border-white/25 rounded-2xl pointer-events-none" />

              {/* Flip camera button (top right of video) */}
              <button
                type="button"
                onClick={handleFlipCamera}
                title="Switch Front/Rear Camera"
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-xs border border-white/20 transition-colors shadow-md"
              >
                <FlipHorizontal className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Controls Footer */}
        <div className="p-4 sm:p-5 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-3">
          {capturedPhoto ? (
            <>
              <button
                type="button"
                onClick={handleRetake}
                className="flex-1 py-3 px-4 bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Retake</span>
              </button>

              <button
                type="button"
                onClick={handleAcceptPhoto}
                className="flex-1 py-3 px-4 bg-[#c8102e] hover:bg-[#9e0c22] text-white text-xs font-extrabold rounded-xl transition-colors shadow-md flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>USE THIS PHOTO</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={onClose}
                className="py-2.5 px-4 text-xs font-semibold text-gray-600 hover:text-gray-900"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={Boolean(cameraError) || isLoadingCamera}
                onClick={handleTakeSnapshot}
                className="py-3 px-6 bg-[#c8102e] hover:bg-[#9e0c22] text-white text-sm font-extrabold rounded-2xl shadow-lg transition-all active:scale-95 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Camera className="w-5 h-5" />
                <span>CAPTURE PHOTO</span>
              </button>

              <button
                type="button"
                onClick={handleFlipCamera}
                className="text-xs font-semibold text-gray-600 hover:text-gray-900 sm:hidden"
              >
                Flip
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
