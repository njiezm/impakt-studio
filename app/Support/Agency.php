<?php

namespace App\Support;

use Carbon\Carbon;
use Illuminate\Support\Str;

/**
 * Petites aides autour de config/agency.php et config/prestations.php,
 * pour éviter de dupliquer la logique dans les vues.
 */
class Agency
{
    /**
     * Chiffres clés prêts à afficher (accueil + page L'Agence).
     * Les valeurs nulles sont calculées, les valeurs vides sont masquées.
     *
     * @return array<string, array{value:int, suffix:string, label:string, icon:string}>
     */
    public static function stats(): array
    {
        $stats = [];

        foreach (config('agency.stats', []) as $key => $stat) {
            $value = $stat['value'] ?? null;

            if ($value === null) {
                $value = match ($key) {
                    'years'    => self::yearsOfExperience(),
                    'services' => count(self::prestations()),
                    default    => null,
                };
            }

            if ($value === null || $value === '' || ! is_numeric($value)) {
                continue; // chiffre masqué
            }

            $value = (int) $value;
            $label = $stat['label'];
            if ($value > 1 && ! empty($stat['label_plural'])) {
                $label = $stat['label_plural'];
            }

            $stats[$key] = [
                'value'  => $value,
                'suffix' => (string) ($stat['suffix'] ?? ''),
                'label'  => $label,
                'icon'   => $stat['icon'] ?? 'bi-star-fill',
            ];
        }

        return $stats;
    }

    /** Années pleines depuis la création de l'agence (au minimum 1). */
    public static function yearsOfExperience(): int
    {
        $founded = config('agency.founded_at');

        return $founded ? max(1, (int) Carbon::parse($founded)->diffInYears(now())) : 1;
    }

    /** Toutes les prestations (clé = slug). */
    public static function prestations(): array
    {
        return config('prestations', []);
    }

    /** Prestations disposant d'une page dédiée /services/{slug}. */
    public static function prestationPages(): array
    {
        return array_filter(self::prestations(), fn ($p) => empty($p['external_url']));
    }

    /** URL de la carte d'une prestation : page dédiée ou site partenaire. */
    public static function prestationUrl(string $slug, array $prestation): string
    {
        return $prestation['external_url'] ?? route('services.show', $slug);
    }

    /** Lien WhatsApp avec message pré-rempli, ou null si aucun numéro n'est configuré. */
    public static function whatsappUrl(?string $message = null): ?string
    {
        $number = preg_replace('/\D+/', '', (string) config('agency.whatsapp'));

        if ($number === '') {
            return null;
        }

        $text = $message ?? config('agency.whatsapp_message');

        return 'https://wa.me/'.$number.($text ? '?text='.rawurlencode($text) : '');
    }

    /** Date de mise à jour des pages légales, en toutes lettres (ex. « 11 décembre 2026 »). */
    public static function legalUpdatedAt(): string
    {
        return Carbon::parse(config('agency.legal.updated_at'))->locale('fr')->translatedFormat('j F Y');
    }

    /** Initiales d'un nom (« Jie'n Zamon » → « JZ », « Steve » → « S »). */
    public static function initials(string $name): string
    {
        return collect(preg_split('/[\s\-]+/u', trim($name)))
            ->filter()
            ->take(2)
            ->map(fn ($part) => Str::upper(Str::substr($part, 0, 1)))
            ->implode('');
    }
}
