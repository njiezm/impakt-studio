<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreNewsletterRequest extends FormRequest
{
    /**
     * Sac d'erreurs dédié (équivalent de validateWithBag) : les erreurs de la
     * newsletter du pied de page ne se mélangent pas avec celles du formulaire
     * de devis, qui a lui aussi un champ « email ».
     */
    protected $errorBag = 'newsletter';

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'email'   => ['required', 'email:rfc', 'max:255'],
            // Honeypot anti-bot
            'website' => ['nullable', 'prohibited'],
        ];
    }

    public function attributes(): array
    {
        return ['email' => 'email'];
    }
}
