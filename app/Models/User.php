<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\Storage;

class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'profile_photo_path',
        'phone',
        'city',
        'city_id',
        'student_category_id',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $appends = [
        'profile_photo_url',
        'leadership_meta',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function getProfilePhotoUrlAttribute(): ?string
    {
        if (! $this->profile_photo_path) {
            return null;
        }

        return Storage::disk('public')->url($this->profile_photo_path);
    }

    /**
     * @return array{title_ur: string, title_en: string, tag: string}|null
     */
    public function getLeadershipMetaAttribute(): ?array
    {
        $role = $this->studentCategory?->leadership_role;
        if (! is_string($role) || $role === '') {
            return null;
        }

        $meta = config('ati.leadership.'.$role);

        return is_array($meta) ? $meta : null;
    }

    public function isStudent(): bool
    {
        return $this->role === 'user';
    }

    public function isAdmin(): bool
    {
        return $this->role === 'admin';
    }

    public function studentCity(): BelongsTo
    {
        return $this->belongsTo(City::class, 'city_id');
    }

    public function studentCategory(): BelongsTo
    {
        return $this->belongsTo(StudentCategory::class, 'student_category_id');
    }

    /**
     * Same resolved city as the UI: linked city name when city_id is set, otherwise users.city.
     * (Avoid OR-ing both columns — demo/legacy rows can have mismatched city vs city_id.)
     */
    public function scopeWhereCityNameMatches(Builder $query, string $search): Builder
    {
        $search = trim($search);
        if ($search === '') {
            return $query;
        }

        $needle = '%'.addcslashes(Str::lower($search), '%_\\').'%';

        return $query->whereRaw(
            'LOWER(TRIM(COALESCE(
                (SELECT c.name FROM cities c WHERE c.id = users.city_id),
                NULLIF(TRIM(users.city), \'\'),
                \'\'
            ))) LIKE ?',
            [$needle]
        );
    }
}
