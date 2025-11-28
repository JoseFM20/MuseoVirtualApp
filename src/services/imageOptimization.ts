/**
 * Image Optimization Service
 * Handles image compression and URL optimization
 */

interface ImageDimensions {
  width: number;
  height: number;
}

export class ImageOptimizer {
  /**
   * Calculate optimal dimensions for device
   */
  static calculateOptimalDimensions(
    originalWidth: number,
    originalHeight: number,
    maxWidth: number = 400,
    maxHeight: number = 600
  ): ImageDimensions {
    let width = originalWidth;
    let height = originalHeight;

    if (width > maxWidth) {
      height = Math.round((height * maxWidth) / width);
      width = maxWidth;
    }

    if (height > maxHeight) {
      width = Math.round((width * maxHeight) / height);
      height = maxHeight;
    }

    return { width, height };
  }

  /**
   * Get thumbnail dimensions (even smaller for list views)
   */
  static getThumbnailDimensions(
    originalWidth: number,
    originalHeight: number
  ): ImageDimensions {
    return this.calculateOptimalDimensions(
      originalWidth,
      originalHeight,
      150,
      200
    );
  }

  /**
   * Estimate memory usage of image
   */
  static estimateMemoryUsage(width: number, height: number): number {
    // 4 bytes per pixel (RGBA)
    return width * height * 4;
  }

  /**
   * Optimize image - convert blob to base64 for caching
   * React Native compatible version
   */
  async optimizeImage(blob: Blob): Promise<string> {
    try {
      // For React Native, we'll use a simpler approach
      // Convert blob to base64 using native method
      if (blob.size === 0) {
        throw new Error('Empty blob');
      }

      // Use expo-file-system for better compatibility
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          resolve(reader.result as string);
        };
        reader.onerror = () => {
          reject(new Error('Failed to read blob'));
        };
        reader.readAsDataURL(blob);
      });
    } catch (error) {
      console.error('Image optimization error:', error);
      throw error;
    }
  }
}

export const imageOptimization = new ImageOptimizer();
export default ImageOptimizer;
