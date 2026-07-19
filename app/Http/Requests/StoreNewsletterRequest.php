<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreNewsletterRequest extends FormRequest
{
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
