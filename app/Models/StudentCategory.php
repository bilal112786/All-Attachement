<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class StudentCategory extends Model
{
    protected $fillable = [
        'name',
        'leadership_role',
    ];

    protected $appends = [
        'leadership_meta',
    ];

    /**
     * @return array{title_ur: string, title_en: string, tag: string}|null
     */
    public function getLeadershipMetaAttribute(): ?array
    {
        $role = $this->leadership_role;
        if (! is_string($role) || $role === '') {
            return null;
        }

        $meta = config('ati.leadership.'.$role);

        return is_array($meta) ? $meta : null;
    }

    public function users(): HasMany
    {
        return $this->hasMany(User::class, 'student_category_id');
    }

    /**
     * User → Sadr → Nayb Sadr first, then other categories A–Z.
     */
    public static function orderedForSelect(): Builder
    {
        return static::query()->orderByRaw(
            "CASE name WHEN 'User' THEN 0 WHEN 'Sadr' THEN 1 WHEN 'Nayb Sadr' THEN 2 ELSE 3 END",
        )->orderBy('name');
    }
}
