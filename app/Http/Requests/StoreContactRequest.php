<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreContactRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name'         => ['required', 'string', 'max:255'],
            'email'        => ['required', 'email:rfc', 'max:255'],
            'phone'        => ['nullable', 'string', 'max:20'],
            'company'      => ['nullable', 'string', 'max:255'],
            'project_type' => ['required', 'string', 'in:branding,video,web,strategy,other'],
            'message'      => ['required', 'string', 'min:10', 'max:5000'],
            'newsletter'   => ['nullable', 'boolean'],
            'consent'      => ['accepted'], // case RGPD obligatoire
            // Honeypot : champ caché qui doit rester vide (piège à bots)
            'website'      => ['nullable', 'prohibited'],
        ];
    }

    public function messages(): array
    {
        return [
            'consent.accepted'  => 'Vous devez accepter le traitement de vos données pour nous contacter.',
            'website.prohibited' => 'Une erreur est survenue. Veuillez réessayer.',
        ];
    }

    public function attributes(): array
    {
        return [
            'name'         => 'nom',
            'email'        => 'email',
            'phone'        => 'téléphone',
            'company'      => 'entreprise',
            'project_type' => 'service',
            'message'      => 'message',
        ];
    }
}
