<?php

namespace App\Http\Requests;

use App\Models\User;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class ProfileUpdateRequest extends FormRequest
{
    protected function prepareForValidation(): void
    {
        $phone = $this->input('phone');
        if ($phone === null || $phone === '') {
            $this->merge(['phone' => null]);
        } else {
            $this->merge(['phone' => Str::of((string) $phone)->squish()->toString()]);
        }

        if ($this->has('city') && is_string($this->input('city'))) {
            $this->merge(['city' => Str::squish($this->input('city'))]);
        }
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'string',
                'lowercase',
                'email',
                'max:255',
                Rule::unique(User::class)->ignore($this->user()->id),
            ],
            'phone' => [
                Rule::requiredIf(fn () => $this->user()->isStudent()),
                'nullable',
                'string',
                'max:32',
                Rule::unique('users', 'phone')->ignore($this->user()->id),
            ],
            'city' => [
                Rule::requiredIf(fn () => $this->user()->isStudent()),
                'nullable',
                'string',
                'max:255',
            ],
        ];
    }
}
