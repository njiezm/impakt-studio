<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ImageService
{
    /**
     * Convertit un upload en WebP recadré au format carré et le stocke sur le disque "public".
     * Retourne le chemin relatif (ex: "projects/xxxx.webp").
     */
    public function storeSquareWebp(UploadedFile $file, string $dir, int $size = 800, int $quality = 82): string
    {
        $src = $this->createImage($file->getRealPath());
        $w = imagesx($src);
        $h = imagesy($src);
        $side = min($w, $h);
        $srcX = (int) (($w - $side) / 2);
        $srcY = (int) (($h - $side) / 2);

        $dst = $this->blankCanvas($size, $size);
        imagecopyresampled($dst, $src, 0, 0, $srcX, $srcY, $size, $size, $side, $side);

        $path = $this->save($dst, $dir, $quality);
        imagedestroy($src);
        imagedestroy($dst);

        return $path;
    }

    /**
     * Convertit un upload en WebP en conservant le ratio (largeur max), pour les galeries.
     */
    public function storeWebp(UploadedFile $file, string $dir, int $maxWidth = 1600, int $quality = 82): string
    {
        $src = $this->createImage($file->getRealPath());
        $w = imagesx($src);
        $h = imagesy($src);

        if ($w > $maxWidth) {
            $newW = $maxWidth;
            $newH = (int) round($h * ($maxWidth / $w));
            $dst = $this->blankCanvas($newW, $newH);
            imagecopyresampled($dst, $src, 0, 0, 0, 0, $newW, $newH, $w, $h);
            imagedestroy($src);
        } else {
            $dst = $src;
        }

        $path = $this->save($dst, $dir, $quality);
        imagedestroy($dst);

        return $path;
    }

    /** Convertit un fichier image existant (chemin absolu) en WebP carré et l'enregistre à destination (chemin absolu). */
    public static function fileToSquareWebp(string $sourcePath, string $destPath, int $size = 800, int $quality = 80): bool
    {
        $service = new self();
        $data = file_get_contents($sourcePath);
        $src = imagecreatefromstring($data);
        if (! $src) {
            return false;
        }
        $w = imagesx($src);
        $h = imagesy($src);
        $side = min($w, $h);
        $srcX = (int) (($w - $side) / 2);
        $srcY = (int) (($h - $side) / 2);

        $dst = $service->blankCanvas($size, $size);
        imagecopyresampled($dst, $src, 0, 0, $srcX, $srcY, $size, $size, $side, $side);
        $ok = imagewebp($dst, $destPath, $quality);
        imagedestroy($src);
        imagedestroy($dst);

        return $ok;
    }

    private function createImage(string $path)
    {
        $img = imagecreatefromstring(file_get_contents($path));
        if (! $img) {
            throw new \RuntimeException('Image illisible.');
        }

        return $img;
    }

    private function blankCanvas(int $w, int $h)
    {
        $canvas = imagecreatetruecolor($w, $h);
        // Préserver la transparence (PNG/WebP à canal alpha)
        imagealphablending($canvas, false);
        imagesavealpha($canvas, true);
        $transparent = imagecolorallocatealpha($canvas, 0, 0, 0, 127);
        imagefilledrectangle($canvas, 0, 0, $w, $h, $transparent);

        return $canvas;
    }

    private function save($image, string $dir, int $quality): string
    {
        $relative = trim($dir, '/').'/'.Str::uuid()->toString().'.webp';
        Storage::disk('public')->makeDirectory($dir);
        $absolute = Storage::disk('public')->path($relative);
        imagewebp($image, $absolute, $quality);

        return $relative;
    }
}
