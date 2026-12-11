<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Contact extends Model
{
    protected $fillable = [
        'name',
        'email',
        'phone',
        'company',
        'project_type',
        'budget',
        'deadline',
        'message',
        'newsletter',
        'ip_address',
        'read_at',
    ];

    protected $casts = [
        'newsletter' => 'boolean',
        'read_at'    => 'datetime',
    ];

    /**
     * Libellés lisibles pour les types de projet.
     * Couvre toutes les prestations proposées sur le site (pages /services).
     * Les clés historiques (branding, video, web, strategy, other) sont conservées
     * pour ne pas casser les demandes déjà enregistrées.
     */
    public const PROJECT_TYPES = [
        'branding'      => 'Branding & Identité',
        'video'         => 'Production Vidéo',
        'photo'         => 'Photographie',
        'motion'        => 'Motion Design',
        'web'           => 'Web Design',
        'strategy'      => 'Stratégie Digitale',
        'communication' => 'Communication',
        'social'        => 'Social Media',
        'print'         => 'Print & supports imprimés',
        'other'         => 'Autre',
    ];

    /** Fourchettes de budget proposées (champ facultatif). */
    public const BUDGETS = [
        'moins-1000'  => 'Moins de 1 000 €',
        '1000-3000'   => 'De 1 000 à 3 000 €',
        '3000-5000'   => 'De 3 000 à 5 000 €',
        '5000-10000'  => 'De 5 000 à 10 000 €',
        'plus-10000'  => 'Plus de 10 000 €',
        'a-definir'   => 'Je ne sais pas encore',
    ];

    /** Délais souhaités (champ facultatif). */
    public const DEADLINES = [
        'urgent'      => 'Dès que possible',
        'moins-1-mois' => 'Dans le mois',
        '1-3-mois'    => 'D\'ici 1 à 3 mois',
        'plus-3-mois' => 'Dans plus de 3 mois',
        'flexible'    => 'Pas de date précise',
    ];

    public function getProjectTypeLabelAttribute(): string
    {
        return self::PROJECT_TYPES[$this->project_type] ?? ucfirst($this->project_type);
    }

    public function getBudgetLabelAttribute(): ?string
    {
        return $this->budget ? (self::BUDGETS[$this->budget] ?? $this->budget) : null;
    }

    public function getDeadlineLabelAttribute(): ?string
    {
        return $this->deadline ? (self::DEADLINES[$this->deadline] ?? $this->deadline) : null;
    }

    public function scopeUnread($query)
    {
        return $query->whereNull('read_at');
    }
}
