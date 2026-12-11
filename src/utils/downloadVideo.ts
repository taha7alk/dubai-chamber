/**
 * AcreFlow AI - Client-side MP4 Video Downloader
 * 
 * Fetches the master 1080p demo video file directly as a Blob and triggers an
 * in-browser download via window.URL.createObjectURL. This ensures:
 * 1. Zero external redirect notices or Google warnings
 * 2. Instant save directly to the user's computer/phone
 * 3. Graceful fallback to the backend attachment stream if Blob is blocked
 */

export async function downloadVideoFile(): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch('/acreflow_demo_video.mp4');
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}: ${response.statusText}`);
    }
    const blob = await response.blob();
    const blobUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = 'AcreFlow_AI_Autonomous_Agribusiness_Walkthrough.mp4';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      if (document.body.contains(link)) {
        document.body.removeChild(link);
      }
      window.URL.revokeObjectURL(blobUrl);
    }, 2500);
    return { success: true };
  } catch (err: any) {
    console.warn('In-memory Blob download error, falling back to direct stream:', err);
    const link = document.createElement('a');
    link.href = '/api/video/download';
    link.download = 'AcreFlow_AI_Autonomous_Agribusiness_Walkthrough.mp4';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      if (document.body.contains(link)) {
        document.body.removeChild(link);
      }
    }, 1500);
    return { success: false, error: err?.message || 'Fallback executed' };
  }
}
